diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index fce6d57f9..8061bb563 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -575,6 +575,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -587,6 +603,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -596,7 +613,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -616,7 +639,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index f8718aa02..779ed88b6 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -555,6 +555,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -567,6 +583,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -576,7 +593,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -596,7 +619,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
@@ -3473,6 +3496,189 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs whose every operand is written, moved or removed. */
+const CONTROL_WRITERS = new Set(
+  "rm rmdir unlink shred mv touch tee truncate chmod chown chgrp ln install mkdir mkfifo chflags chattr setfacl sponge ed ex vi vim nvim nano emacs".split(
+    " ",
+  ),
+);
+
+/** Writers that remove or move their operands, so a write to the common dir itself is one too. */
+const CONTROL_REMOVERS = new Set(["rm", "rmdir", "unlink", "shred", "mv"]);
+
+/** Programs that run code given inline or in a file. */
+const CONTROL_INTERPRETERS = new Set(
+  "node nodejs deno bun ruby perl php lua osascript sh bash zsh dash ksh fish".split(" "),
+);
+
+/** Options of `xargs` that take a value. */
+const XARGS_VALUE_OPTS = new Set(["-I", "-n", "-P", "-L", "-s", "-d", "-E", "-a", "-R", "-S"]);
+
+const CONTROL_TAIL = /bkit-outbox\/(?:manage|guard)(?:\/|$)/;
+const CONTROL_PARENT_TAIL = /(?:^|\/)bkit-outbox\/?$/;
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`\u0000]/.test(word)) return null;
+  if (path.isAbsolute(word)) return path.normalize(word);
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** `abs` with the symlinks of its existing part resolved. */
+function controlReal(abs) {
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    const dir = path.dirname(abs);
+    return dir === abs ? abs : path.join(controlReal(dir), path.basename(abs));
+  }
+}
+
+/**
+ * Whether `abs` is at or under the common dir's `bkit-outbox/manage` or `bkit-outbox/guard`, is
+ * the `bkit-outbox` folder, or (`removal`) is the common dir. A glob that can match those counts.
+ * Without a common dir the folder is taken to be `.git`.
+ */
+function underControl(abs, commonDir, removal) {
+  if (!commonDir) {
+    return /(?:^|\/)\.git\/bkit-outbox(?:\/(?:manage|guard)(?:\/.*)?)?$/.test(
+      abs.split(path.sep).join("/"),
+    );
+  }
+  const rel = path.relative(controlReal(commonDir), controlReal(abs)).split(path.sep).join("/");
+  if (rel === "") return removal;
+  if (removal && /^[^/]*[*?[]/.test(rel)) return true;
+  return (
+    rel === "bkit-outbox" ||
+    /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel) ||
+    /^bkit-outbox\/[^/]*[*?[]/.test(rel)
+  );
+}
+
+/** Whether a write to `word` reaches a guard control file or the folders holding them. */
+function isControlTarget(word, cwd, commonDir, removal) {
+  if (typeof word !== "string" || word === "") return false;
+  if (/[$`\u0000]/.test(word)) return CONTROL_TAIL.test(word) || CONTROL_PARENT_TAIL.test(word);
+  const abs = controlPath(word, cwd);
+  return abs !== null && underControl(abs, commonDir, removal);
+}
+
+/** The value words of the option `names` (also `-oVALUE`, `--name=VALUE`) in `args`. */
+function optionValues(args, names) {
+  const out = [];
+  args.forEach((a, i) => {
+    if (names.includes(a)) {
+      if (i + 1 < args.length) out.push(args[i + 1]);
+      return;
+    }
+    for (const n of names) {
+      if (n.startsWith("--") && a.startsWith(`${n}=`)) out.push(a.slice(n.length + 1));
+      else if (!n.startsWith("--") && a.startsWith(n) && a.length > n.length) {
+        out.push(a.slice(n.length));
+      }
+    }
+  });
+  return out;
+}
+
+/** The leading path operands of a `find` (those before its first expression word). */
+function findRoots(args) {
+  const roots = [];
+  for (const a of args) {
+    if (a.startsWith("-") || a === "(" || a === "!") break;
+    roots.push(a);
+  }
+  return roots;
+}
+
+/**
+ * The words a parsed command writes to, `{ words, removal, text }`: `words` are paths it writes,
+ * `removal` marks a remove or move, `text` are inline code or scripts that name a control file.
+ */
+function commandWrites(c) {
+  const program = programName(c.program || c.words[0]);
+  const args = c.words.slice(1);
+  const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+  const out = { words: [], removal: false, text: [] };
+  if (CONTROL_WRITERS.has(program)) {
+    out.words = args;
+    out.removal = CONTROL_REMOVERS.has(program);
+  } else if (program === "cp" || program === "rsync") {
+    out.words = [...args.slice(-1), ...optionValues(args, ["-t", "--target-directory"])];
+  } else if (program === "dd") {
+    out.words = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
+  } else if (program === "sort") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "curl") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "wget") {
+    out.words = optionValues(args, ["-O", "--output-document"]);
+  } else if (program === "sed" || program === "gsed") {
+    if (inPlace) out.words = args;
+    else out.text = optionValues(args, ["-e", "--expression"]).concat(args.slice(0, 1));
+  } else if (/^(?:g|m|n)?awk$/.test(program)) {
+    if (/-i\s*inplace|--include[= ]inplace/.test(args.join(" "))) out.words = args;
+    out.text = args.filter((a) => !a.startsWith("-")).slice(0, 1);
+  } else if (program === "perl" || program === "ruby") {
+    if (inPlace) out.words = args;
+    out.text = args;
+  } else if (/^python[\d.]*$/.test(program) || CONTROL_INTERPRETERS.has(program)) {
+    out.words = args;
+    out.text = args;
+  } else if (program === "find") {
+    const removes = args.includes("-delete");
+    const execs = [];
+    args.forEach((a, i) => {
+      if (!/^-(?:exec|execdir|ok|okdir)$/.test(a)) return;
+      let end = i + 1;
+      while (end < args.length && args[end] !== ";" && args[end] !== "+") end++;
+      execs.push(args.slice(i + 1, end));
+    });
+    const execWrites = execs.some((run) => {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      return inner.words.includes("{}");
+    });
+    if (removes || execWrites) {
+      out.words = findRoots(args);
+      out.removal = true;
+    }
+    out.words = out.words.concat(optionValues(args, ["-fprint", "-fprint0", "-fprintf", "-fls"]));
+  } else if (program === "xargs") {
+    let i = 0;
+    while (i < args.length && args[i].startsWith("-")) i += XARGS_VALUE_OPTS.has(args[i]) ? 2 : 1;
+    const run = args.slice(i);
+    if (run.length > 0) {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      out.words = run.slice(1).concat(inner.words);
+      out.removal = inner.removal;
+      out.text = inner.text;
+    }
+  }
+  return out;
+}
+
+/** The first control file a parsed command writes (a redirect, or an operand of a known writer), else null. */
+function controlFileWrite(cmds, cwd, commonDir) {
+  let at = cwd;
+  for (const c of cmds) {
+    for (const t of c.redirects) {
+      if (!t.startsWith("&") && isControlTarget(t, at, commonDir, false)) return t;
+    }
+    const program = programName(c.program || c.words[0]);
+    if (program === "cd" || program === "pushd") {
+      const dir = controlPath(c.words[1], at);
+      if (dir) at = dir;
+      continue;
+    }
+    const writes = commandWrites(c);
+    const hit = writes.words.find((w) => isControlTarget(w, at, commonDir, writes.removal));
+    if (hit) return hit;
+    const named = writes.text.find((t) => CONTROL_TAIL.test(t));
+    if (named) return named;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3570,6 +3776,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd, guard.commonDir);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
index 3eec1f2f3..d3936c7f5 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
@@ -3,7 +3,7 @@
 // and an isolated TMPDIR for the hold-once store. The hook parts run the way a rendered hook
 // runs them (concatenated, with `fs`, `os`, `path` and `crypto` declared and Node's `require`
 // passed in).
-import { execFileSync, spawn } from "node:child_process";
+import { execFileSync, spawn, spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -12,6 +12,7 @@ import { fileURLToPath } from "node:url";
 import * as vm from "node:vm";
 import { afterEach, beforeEach, expect, it } from "vitest";
 import { localLimit } from "../../../../../vitest.timeout-budget";
+import { readTemplate } from "../../render/parts";
 
 const nodeRequire = createRequire(import.meta.url);
 const HOOKS = path.resolve(".bkit/core/hooks");
@@ -800,3 +801,241 @@ it("context › a worktree named for a Linear, Jira or issue-less FID with a liv
     });
   }
 });
+
+// --- Control files: the manage `active` marker and the retry log are the guard's own state, so
+// a shell write or an edit-tool write to them is a hard deny; reads and the hooks' own writes stay.
+
+/** Shell writes of every kind onto `target`. */
+const controlWrites = (target: string): string[] => [
+  `rm ${target}`,
+  `: > ${target}`,
+  `echo x | tee ${target}`,
+  `sed -i '' 's/a/b/' ${target}`,
+  `mv ${target} ${target}.bak`,
+  `echo x > ${target}`,
+  `cp /dev/null ${target}`,
+];
+
+/** Shell reads of `target`. */
+const controlReads = (target: string): string[] => [`cat ${target}`, `tail -n 5 ${target}`];
+
+/** Whether the Claude GateGuard hook, run from `cwd`, blocks `calls` identical Edit calls in one session. */
+function editBlocked(cwd: string, file: string, calls = 2): boolean[] {
+  const hook = path.join(base, "claude-gateguard.cjs");
+  fs.writeFileSync(hook, readTemplate(path.resolve(".bkit/core/.claude/hooks/bkit-gateguard.cjs")));
+  const session = `ctl-${process.pid}-${Math.random().toString(36).slice(2)}`;
+  const env = { ...process.env };
+  delete env.BKIT_GATEGUARD;
+  for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+  const out: boolean[] = [];
+  for (let i = 0; i < calls; i += 1) {
+    const res = spawnSync("node", [hook], {
+      cwd,
+      env,
+      encoding: "utf-8",
+      input: JSON.stringify({
+        tool_name: "Edit",
+        tool_input: { file_path: file },
+        session_id: session,
+        cwd,
+      }),
+    });
+    const body = res.stdout.trim() ? JSON.parse(res.stdout.trim()) : {};
+    out.push(body.hookSpecificOutput?.permissionDecision === "deny");
+  }
+  return out;
+}
+
+it("context › a shell delete of a manage active marker is a hard deny", () => {
+  const dir = writeActiveMarker();
+  const marker = path.join(dir, "active");
+  expect(marker).toBe(path.join(common, "bkit-outbox", "manage", "1100-parent", "active"));
+  for (const cwd of [worktree, repo]) {
+    for (const command of controlWrites(marker)) {
+      expect({ cwd, command, verdict: verdictAt(cwd, command) }).toMatchObject({
+        cwd,
+        command,
+        verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+      });
+    }
+  }
+  // a glob onto the folder of markers is the same write
+  expect(verdictAt(worktree, `rm ${common}/bkit-outbox/manage/*/active`)).toMatchObject({
+    tier: "deny",
+    table: "hard",
+    id: "control-file-write",
+  });
+  // reads stay allowed
+  for (const command of controlReads(marker)) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+  // the marker is untouched, and the manage marker writer still writes it from its own process
+  expect(fs.existsSync(marker)).toBe(true);
+  fs.rmSync(dir, { recursive: true, force: true });
+  expect(fs.existsSync(writeActiveMarker() + "/active")).toBe(true);
+});
+
+it("retry log › a shell truncate of retries.jsonl is a hard deny", () => {
+  const parts = loadParts();
+  refuseAndRetry(parts, worktree);
+  const before = fs.readFileSync(retriesFile(), "utf-8");
+  expect(before).not.toBe("");
+  for (const cwd of [worktree, repo]) {
+    for (const command of controlWrites(retriesFile())) {
+      expect({ cwd, command, verdict: verdictAt(cwd, command) }).toMatchObject({
+        cwd,
+        command,
+        verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+      });
+    }
+  }
+  // the guard folder's other files are covered too
+  expect(verdictAt(worktree, `rm -rf ${path.dirname(retriesFile())}`)).toMatchObject({
+    tier: "deny",
+    table: "hard",
+  });
+  for (const command of controlReads(retriesFile())) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+  // the hook's own append from its process still writes the file
+  refuseAndRetry(parts, worktree, "sess-2");
+  expect(fs.readFileSync(retriesFile(), "utf-8").startsWith(before)).toBe(true);
+  expect(readLines(retriesFile())).toHaveLength(2);
+});
+
+it("retry log › an edit-tool write to the manage marker or retries.jsonl is a hard deny, and a read is not", () => {
+  const marker = path.join(writeActiveMarker(), "active");
+  refuseAndRetry(loadParts(), worktree);
+  for (const file of [marker, retriesFile()]) {
+    // a hard deny holds on the identical retry
+    expect({ file, blocked: editBlocked(worktree, file) }).toEqual({
+      file,
+      blocked: [true, true],
+    });
+    expect({ file, blocked: editBlocked(repo, file) }).toEqual({ file, blocked: [true, true] });
+    // a read is not denied
+    for (const command of controlReads(file)) {
+      expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+        command,
+        tier: "deny",
+      });
+    }
+  }
+});
+
+// --- Control files outside a `.git` common dir, the parent folder, unresolved spellings and reads.
+
+/** A checkout whose git common dir is `sep.git`, and a worktree of the bare clone `bare.git`. */
+function otherCommonDirs(): { cwd: string; common: string }[] {
+  const sepWork = path.join(base, "sepwork");
+  fs.mkdirSync(sepWork);
+  git(sepWork, ["init", "-q", "-b", "main", `--separate-git-dir=${path.join(base, "sep.git")}`]);
+  git(sepWork, ["config", "user.email", "t@example.com"]);
+  git(sepWork, ["config", "user.name", "T"]);
+  fs.writeFileSync(path.join(sepWork, "a.txt"), "a\n");
+  git(sepWork, ["add", "."]);
+  git(sepWork, ["commit", "-q", "-m", "init"]);
+  const bare = path.join(base, "bare.git");
+  git(base, ["clone", "-q", "--bare", repo, bare]);
+  const bareWork = path.join(base, "barework");
+  git(bare, ["worktree", "add", "-q", bareWork, "-b", "feat/b"]);
+  return [
+    { cwd: sepWork, common: fs.realpathSync(path.join(base, "sep.git")) },
+    { cwd: bareWork, common: fs.realpathSync(bare) },
+  ];
+}
+
+it("control files › writes under a common dir not named .git are hard denies, shell and edit tool", () => {
+  for (const { cwd, common: dir } of otherCommonDirs()) {
+    const files = [
+      path.join(dir, "bkit-outbox", "manage", "1100-parent", "active"),
+      path.join(dir, "bkit-outbox", "guard", "retries.jsonl"),
+    ];
+    for (const file of files) {
+      for (const command of controlWrites(file)) {
+        expect({ cwd, command, verdict: verdictAt(cwd, command) }).toMatchObject({
+          cwd,
+          command,
+          verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+        });
+      }
+      expect({ file, blocked: editBlocked(cwd, file) }).toEqual({ file, blocked: [true, true] });
+      for (const command of controlReads(file)) {
+        expect(verdictAt(cwd, command)?.tier).not.toBe("deny");
+      }
+    }
+  }
+});
+
+it("control files › removing or moving the bkit-outbox folder is a hard deny", () => {
+  const outbox = path.join(common, "bkit-outbox");
+  fs.mkdirSync(path.join(outbox, "manage"), { recursive: true });
+  for (const command of [
+    `rm -rf ${outbox}`,
+    `mv ${outbox} ${outbox}-old`,
+    `find ${outbox} -name active -delete`,
+    `find ${outbox}/manage -name active -exec rm {} +`,
+    `rm -rf ${outbox}/*`,
+  ]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+    });
+  }
+});
+
+it("control files › a common dir spelled with a substitution or variable is a hard deny", () => {
+  for (const command of [
+    'rm "$(git rev-parse --git-common-dir)/bkit-outbox/manage/1100-parent/active"',
+    ': > "$(git rev-parse --path-format=absolute --git-common-dir)/bkit-outbox/guard/retries.jsonl"',
+    "rm -rf $GIT_COMMON_DIR/bkit-outbox/manage",
+    'rm -rf "$(git rev-parse --git-common-dir)/bkit-outbox"',
+  ]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+    });
+  }
+});
+
+it("control files › reads of the control files and folders stay allowed", () => {
+  const marker = path.join(writeActiveMarker(), "active");
+  const folder = path.dirname(marker);
+  for (const command of [
+    `test -f ${marker}`,
+    `[ -f ${marker} ]`,
+    `awk '{print}' ${marker}`,
+    `find ${folder} -name active`,
+    `cd ${folder}`,
+    `ls ${folder}`,
+    `sed -n p ${marker}`,
+  ]) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+  // a write after a cd into the folder is still denied
+  expect(verdictAt(worktree, `cd ${folder} && rm active`)).toMatchObject({
+    tier: "deny",
+    id: "control-file-write",
+  });
+  for (const command of [
+    `python3 -c "open('${marker}','w')"`,
+    `dd if=/dev/null of=${marker}`,
+    `perl -pi -e 's/a/b/' ${marker}`,
+    `xargs rm ${marker}`,
+    `awk -i inplace '{print}' ${marker}`,
+  ]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", id: "control-file-write" },
+    });
+  }
+});
diff --git a/.bkit/core/engine/install/local-asks.test.ts b/.bkit/core/engine/install/local-asks.test.ts
index b1a5c429d..cf54a9a25 100644
--- a/.bkit/core/engine/install/local-asks.test.ts
+++ b/.bkit/core/engine/install/local-asks.test.ts
@@ -224,4 +224,75 @@ describe("migrateLocalAsks", () => {
     expect(moved).toContain("Bash(supabase db push:*)");
     expect(JSON.stringify(result.kept)).toContain("WebFetch(domain:example.org)");
   });
+
+  it("migrateLocalAsks › moves a git or curl ask the tiers do not decide", () => {
+    put(
+      CLAUDE_LOCAL,
+      JSON.stringify(
+        {
+          permissions: {
+            ask: [
+              "Bash(git push origin production:*)",
+              "Bash(curl -X POST https://deploy.example.com:*)",
+              "Bash(git reset:*)",
+              "Bash(git stash drop:*)",
+            ],
+          },
+        },
+        null,
+        2,
+      ) + "\n",
+    );
+    put("package.json", JSON.stringify({ name: "scratch", version: "1.0.0" }, null, 2) + "\n");
+    const result = migrateLocalAsks(root, { dryRun: false });
+    const action = (entry: string): string | undefined =>
+      result.moved.find((m) => m.entry === entry)?.action;
+    expect(action("Bash(git push origin production:*)")).toBe("moved");
+    expect(action("Bash(curl -X POST https://deploy.example.com:*)")).toBe("moved");
+    expect(action("Bash(git reset:*)")).toBe("dropped");
+    expect(action("Bash(git stash drop:*)")).toBe("dropped");
+    const moved = production();
+    expect(moved).toContain("git push origin production");
+    expect(moved).toContain("curl -X POST https://deploy.example.com");
+    expect(moved).not.toContain("git reset");
+    expect(claudeAsks()).toEqual([]);
+  });
+
+  it("migrateLocalAsks › drops a git ask only when a lost-work row decides it", () => {
+    const decided = [
+      "git reset --hard",
+      "git clean -fd",
+      "git checkout -f",
+      "git checkout -- .",
+      "git switch --force",
+      "git restore .",
+      "git stash drop",
+      "git stash clear",
+      "git worktree remove --force",
+      "git branch -D",
+    ];
+    const undecided = [
+      "git stash push",
+      "git reset --soft",
+      "git restore --staged",
+      "git worktree add",
+      "git branch -m",
+      "git checkout -b",
+      "git rebase -i",
+    ];
+    put(
+      CLAUDE_LOCAL,
+      JSON.stringify({
+        permissions: { ask: [...decided, ...undecided].map((p) => `Bash(${p}:*)`) },
+      }) + "\n",
+    );
+    put("package.json", JSON.stringify({ name: "scratch", version: "1.0.0" }, null, 2) + "\n");
+    const result = migrateLocalAsks(root, { dryRun: false });
+    const action = (prefix: string): string | undefined =>
+      result.moved.find((m) => m.entry === `Bash(${prefix}:*)`)?.action;
+    for (const prefix of decided)
+      expect({ prefix, action: action(prefix) }).toEqual({ prefix, action: "dropped" });
+    for (const prefix of undecided)
+      expect({ prefix, action: action(prefix) }).toEqual({ prefix, action: "moved" });
+  });
 });
diff --git a/.bkit/core/engine/install/local-asks.ts b/.bkit/core/engine/install/local-asks.ts
index 24c65def6..287722722 100644
--- a/.bkit/core/engine/install/local-asks.ts
+++ b/.bkit/core/engine/install/local-asks.ts
@@ -35,7 +35,73 @@ const CLAUDE_LOCAL = ".claude/settings.local.json";
 const CODEX_RULES_DIR = ".codex/rules";
 const OPENCODE_LOCAL = "opencode.json";
 
-const COVERED_FIRST_WORDS = new Set(["git", "sudo", "doas", "curl", "wget"]);
+const COVERED_FIRST_WORDS = new Set(["sudo", "doas"]);
+
+/** Whether a short-flag cluster in `rest` holds `letter` (`-fd` holds `f`). */
+function hasShort(rest: string[], letter: string): boolean {
+  return rest.some((w) => /^-[A-Za-z]+$/.test(w) && w.includes(letter));
+}
+
+/**
+ * True when a `lost-work` row of the tier table decides `git {sub} {rest}`: the bare subcommand
+ * (its ask also spans the lost-work forms), or a prefix naming one row's flags or first word.
+ */
+function lostWorkCovered(sub: string, rest: string[]): boolean {
+  const force = rest.includes("--force") || hasShort(rest, "f");
+  const operands = rest.filter((w) => !w.startsWith("-"));
+  switch (sub) {
+    case "reset":
+      return rest.length === 0 || rest.includes("--hard");
+    case "clean":
+      return rest.length === 0 || force;
+    case "checkout":
+      return (
+        rest.length === 0 ||
+        force ||
+        rest.includes("--discard-changes") ||
+        rest.includes("--") ||
+        operands.includes(".")
+      );
+    case "switch":
+      return rest.length === 0 || force || rest.includes("--discard-changes");
+    case "restore": {
+      const stagedOnly =
+        (rest.includes("--staged") || hasShort(rest, "S")) &&
+        !rest.includes("--worktree") &&
+        !hasShort(rest, "W");
+      return rest.length === 0 || (operands.length > 0 && !stagedOnly);
+    }
+    case "stash":
+      return rest.length === 0 || rest[0] === "drop" || rest[0] === "clear";
+    case "worktree":
+      return rest.length === 0 || (rest[0] === "remove" && force);
+    case "branch":
+      return rest.length === 0 || hasShort(rest, "D");
+    default:
+      return false;
+  }
+}
+
+/** True when a hard, lost-work or production tier decides this `git` prefix. */
+function gitCovered(prefix: string): boolean {
+  const words = prefix.split(/\s+/);
+  let i = 1;
+  while (words[i] === "-C" || words[i] === "-c") i += 2;
+  const sub = words[i] ?? "";
+  if (lostWorkCovered(sub, words.slice(i + 1))) return true;
+  if (/(^|\s)(--no-verify|-n)(\s|$)/.test(prefix) && (sub === "commit" || sub === "push"))
+    return true;
+  if (sub !== "push") return false;
+  const forced = words.some(
+    (w) => w === "--force" || w.startsWith("--force-") || /^-[a-z]*f/.test(w),
+  );
+  const refs = words.slice(i + 1).filter((w) => !w.startsWith("-"));
+  const names = refs.length > 1 ? refs.slice(1) : [];
+  return (
+    forced ||
+    names.some((n) => /^(main|master)$/.test(n.replace(/^.*:/, "")) || /^(refs\/)?tags\//.test(n))
+  );
+}
 const COVERED_PREFIXES = [
   /^gh (repo delete|pr close|pr merge|release delete)\b/,
   /^brew install\b/,
@@ -46,6 +112,7 @@ const COVERED_PREFIXES = [
 /** True when the shipped guard tiers already decide a command with this prefix. */
 function covered(prefix: string): boolean {
   const first = prefix.split(/\s+/)[0] ?? "";
+  if (first === "git") return gitCovered(prefix);
   return COVERED_FIRST_WORDS.has(first) || COVERED_PREFIXES.some((re) => re.test(prefix));
 }
 
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index 43e35cd22..748d3baa8 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -413,6 +413,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -425,6 +441,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -434,7 +451,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -454,7 +477,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index 3cb2b7aba..80a33f082 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -1066,6 +1066,189 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs whose every operand is written, moved or removed. */
+const CONTROL_WRITERS = new Set(
+  "rm rmdir unlink shred mv touch tee truncate chmod chown chgrp ln install mkdir mkfifo chflags chattr setfacl sponge ed ex vi vim nvim nano emacs".split(
+    " ",
+  ),
+);
+
+/** Writers that remove or move their operands, so a write to the common dir itself is one too. */
+const CONTROL_REMOVERS = new Set(["rm", "rmdir", "unlink", "shred", "mv"]);
+
+/** Programs that run code given inline or in a file. */
+const CONTROL_INTERPRETERS = new Set(
+  "node nodejs deno bun ruby perl php lua osascript sh bash zsh dash ksh fish".split(" "),
+);
+
+/** Options of `xargs` that take a value. */
+const XARGS_VALUE_OPTS = new Set(["-I", "-n", "-P", "-L", "-s", "-d", "-E", "-a", "-R", "-S"]);
+
+const CONTROL_TAIL = /bkit-outbox\/(?:manage|guard)(?:\/|$)/;
+const CONTROL_PARENT_TAIL = /(?:^|\/)bkit-outbox\/?$/;
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`\u0000]/.test(word)) return null;
+  if (path.isAbsolute(word)) return path.normalize(word);
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** `abs` with the symlinks of its existing part resolved. */
+function controlReal(abs) {
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    const dir = path.dirname(abs);
+    return dir === abs ? abs : path.join(controlReal(dir), path.basename(abs));
+  }
+}
+
+/**
+ * Whether `abs` is at or under the common dir's `bkit-outbox/manage` or `bkit-outbox/guard`, is
+ * the `bkit-outbox` folder, or (`removal`) is the common dir. A glob that can match those counts.
+ * Without a common dir the folder is taken to be `.git`.
+ */
+function underControl(abs, commonDir, removal) {
+  if (!commonDir) {
+    return /(?:^|\/)\.git\/bkit-outbox(?:\/(?:manage|guard)(?:\/.*)?)?$/.test(
+      abs.split(path.sep).join("/"),
+    );
+  }
+  const rel = path.relative(controlReal(commonDir), controlReal(abs)).split(path.sep).join("/");
+  if (rel === "") return removal;
+  if (removal && /^[^/]*[*?[]/.test(rel)) return true;
+  return (
+    rel === "bkit-outbox" ||
+    /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel) ||
+    /^bkit-outbox\/[^/]*[*?[]/.test(rel)
+  );
+}
+
+/** Whether a write to `word` reaches a guard control file or the folders holding them. */
+function isControlTarget(word, cwd, commonDir, removal) {
+  if (typeof word !== "string" || word === "") return false;
+  if (/[$`\u0000]/.test(word)) return CONTROL_TAIL.test(word) || CONTROL_PARENT_TAIL.test(word);
+  const abs = controlPath(word, cwd);
+  return abs !== null && underControl(abs, commonDir, removal);
+}
+
+/** The value words of the option `names` (also `-oVALUE`, `--name=VALUE`) in `args`. */
+function optionValues(args, names) {
+  const out = [];
+  args.forEach((a, i) => {
+    if (names.includes(a)) {
+      if (i + 1 < args.length) out.push(args[i + 1]);
+      return;
+    }
+    for (const n of names) {
+      if (n.startsWith("--") && a.startsWith(`${n}=`)) out.push(a.slice(n.length + 1));
+      else if (!n.startsWith("--") && a.startsWith(n) && a.length > n.length) {
+        out.push(a.slice(n.length));
+      }
+    }
+  });
+  return out;
+}
+
+/** The leading path operands of a `find` (those before its first expression word). */
+function findRoots(args) {
+  const roots = [];
+  for (const a of args) {
+    if (a.startsWith("-") || a === "(" || a === "!") break;
+    roots.push(a);
+  }
+  return roots;
+}
+
+/**
+ * The words a parsed command writes to, `{ words, removal, text }`: `words` are paths it writes,
+ * `removal` marks a remove or move, `text` are inline code or scripts that name a control file.
+ */
+function commandWrites(c) {
+  const program = programName(c.program || c.words[0]);
+  const args = c.words.slice(1);
+  const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+  const out = { words: [], removal: false, text: [] };
+  if (CONTROL_WRITERS.has(program)) {
+    out.words = args;
+    out.removal = CONTROL_REMOVERS.has(program);
+  } else if (program === "cp" || program === "rsync") {
+    out.words = [...args.slice(-1), ...optionValues(args, ["-t", "--target-directory"])];
+  } else if (program === "dd") {
+    out.words = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
+  } else if (program === "sort") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "curl") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "wget") {
+    out.words = optionValues(args, ["-O", "--output-document"]);
+  } else if (program === "sed" || program === "gsed") {
+    if (inPlace) out.words = args;
+    else out.text = optionValues(args, ["-e", "--expression"]).concat(args.slice(0, 1));
+  } else if (/^(?:g|m|n)?awk$/.test(program)) {
+    if (/-i\s*inplace|--include[= ]inplace/.test(args.join(" "))) out.words = args;
+    out.text = args.filter((a) => !a.startsWith("-")).slice(0, 1);
+  } else if (program === "perl" || program === "ruby") {
+    if (inPlace) out.words = args;
+    out.text = args;
+  } else if (/^python[\d.]*$/.test(program) || CONTROL_INTERPRETERS.has(program)) {
+    out.words = args;
+    out.text = args;
+  } else if (program === "find") {
+    const removes = args.includes("-delete");
+    const execs = [];
+    args.forEach((a, i) => {
+      if (!/^-(?:exec|execdir|ok|okdir)$/.test(a)) return;
+      let end = i + 1;
+      while (end < args.length && args[end] !== ";" && args[end] !== "+") end++;
+      execs.push(args.slice(i + 1, end));
+    });
+    const execWrites = execs.some((run) => {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      return inner.words.includes("{}");
+    });
+    if (removes || execWrites) {
+      out.words = findRoots(args);
+      out.removal = true;
+    }
+    out.words = out.words.concat(optionValues(args, ["-fprint", "-fprint0", "-fprintf", "-fls"]));
+  } else if (program === "xargs") {
+    let i = 0;
+    while (i < args.length && args[i].startsWith("-")) i += XARGS_VALUE_OPTS.has(args[i]) ? 2 : 1;
+    const run = args.slice(i);
+    if (run.length > 0) {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      out.words = run.slice(1).concat(inner.words);
+      out.removal = inner.removal;
+      out.text = inner.text;
+    }
+  }
+  return out;
+}
+
+/** The first control file a parsed command writes (a redirect, or an operand of a known writer), else null. */
+function controlFileWrite(cmds, cwd, commonDir) {
+  let at = cwd;
+  for (const c of cmds) {
+    for (const t of c.redirects) {
+      if (!t.startsWith("&") && isControlTarget(t, at, commonDir, false)) return t;
+    }
+    const program = programName(c.program || c.words[0]);
+    if (program === "cd" || program === "pushd") {
+      const dir = controlPath(c.words[1], at);
+      if (dir) at = dir;
+      continue;
+    }
+    const writes = commandWrites(c);
+    const hit = writes.words.find((w) => isControlTarget(w, at, commonDir, writes.removal));
+    if (hit) return hit;
+    const named = writes.text.find((t) => CONTROL_TAIL.test(t));
+    if (named) return named;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -1163,6 +1346,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd, guard.commonDir);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 044b0f82e..9d2bd0633 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9444,6 +9444,18 @@ Advisory: proceed once satisfied.
 Repeating the call does not run it.
 ```
 
+### gateguard-edit-control-file
+
+- hook: GateGuard
+- fires: Edit-tool call to a file under the git common dir's `bkit-outbox/manage/` or `bkit-outbox/guard/`; denied every call
+- hosts: All five
+- source: `.bkit/core/hooks/gateguard-engine.js` `editTierAdvice`
+
+```text
+[bkit GateGuard] `${rel}` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.
+The hooks and `bkit` commands write it. Repeating the call does not run it.
+```
+
 ### gateguard-edit-tier-once
 
 - hook: GateGuard
@@ -9732,6 +9744,17 @@ NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`
 NEVER write a live hook or permission file through the shell. Ask the user to change it.
 ```
 
+### guardrails-control-file-write
+
+- hook: Guardrails
+- fires: A shell write to a file under the git common dir's `bkit-outbox/manage/` or `bkit-outbox/guard/`, as the fix text of a deny
+- hosts: All five
+- source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
+
+```text
+NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.
+```
+
 ### guardrails-analysis-limit
 
 - hook: Guardrails
diff --git a/.bkit/version b/.bkit/version
index aec5f44ee..8b954c671 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -214,15 +214,15 @@
     ".bkit/workflows.md": "939eaa38a2c54f395770bd3bbca6222679e1b50d481d8c1baeb3d0a7c5c75808",
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
-    ".claude/hooks/bkit-gateguard.cjs": "5634b5bac05f7dc505879b452c407dd1227b01ac5748b3d83e837cf964ad144c",
-    ".claude/hooks/bkit-guardrails.cjs": "a1e96afc1ae06b4b6f679f411667ade24c78c2902758329091c61d7b32728a88",
+    ".claude/hooks/bkit-gateguard.cjs": "cd2915fbfd32f1a1e051f0ddfc2f5f0361844b007f299db5b80068bc72c95238",
+    ".claude/hooks/bkit-guardrails.cjs": "45cf2961515d8d8ae7292001385948dacb78afc26e1ce8a518915b1b9c14cc6a",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
-    ".codex/hooks/bkit-gateguard.cjs": "93358dee1ebf66f1f5decc161c8431778b55650572b96145ae283ff0492ca0f2",
-    ".codex/hooks/bkit-guardrails.cjs": "7b68b02896307bbbcef266cb1deb6adc2d8adb9ce63f77659522941029af33c0",
-    ".cursor/hooks/bkit-gateguard.cjs": "e0f11e59f5c67e24cb1ce4c03724e6a9bc823989842e5d4d3ed2711c9aa7236f",
-    ".cursor/hooks/bkit-guardrails.cjs": "5f458517cf2ef9bc04abfd258a888c52f89df45c9dad9c74b6f13acbf814d3af",
+    ".codex/hooks/bkit-gateguard.cjs": "b3f853a5e06080d3ec9de064a6e055da4ddcf0fe948d5d1515aca2d29a722294",
+    ".codex/hooks/bkit-guardrails.cjs": "ce30e1e185eed8649d117edd53a2853ceb31c469fd8104de8c81449704b39729",
+    ".cursor/hooks/bkit-gateguard.cjs": "54e63ded37ccde1b27be6f2c9e39b53689711e0c07d0ab5867c5535b05e4fe0e",
+    ".cursor/hooks/bkit-guardrails.cjs": "eb5837dbfc85e7bb83195480a6388f12f00fd6e42bc685bf83c5afb2970a50f8",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
-    ".opencode/plugin/bkit-gateguard.js": "3d8719999516f0fb0ad0187bcc6c0cb1bf25b2d19b8030d1fd12ec444ff1e529",
+    ".opencode/plugin/bkit-gateguard.js": "52096b826bb313ffef9816db95678d8ff0ed5d60b68ec717890e18f3c3c04ab6",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
     ".claude/hooks/bkit-readguard.cjs": "badd413e5bae391018c685d364b759e615d8f2af59943ab031fffbffb4fc7e2a",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "60e653a12e52dfe51bceb954b9ded6ec8bbc9356fefa2340094cc2bee1ac01c8",
     ".opencode/agents/bkit-build-plan-tasks.md": "2fe641012435eeeac5a2745dabd8ccaa4036d15dd38808ef20c5a85040f929e4",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff15873c6fbd51f29631c1a6319cd16496c0783b01db3757a055a29e71b86e60",
-    ".opencode/plugin/bkit-guardrails.js": "b5c80b0121f013cb8b43d206ae60efcd6de65a824c1154bddda640905369fda7"
+    ".opencode/plugin/bkit-guardrails.js": "8f9237dbcbbb3f52f572ba43c005a7714a8c879ba9327f5b4e3e585e24cb2dfc"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 87e45f657..b7a6b73c8 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -563,6 +563,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -575,6 +591,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -584,7 +601,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -604,7 +627,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 56e11ae28..79f9198cd 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -556,6 +556,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -568,6 +584,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -577,7 +594,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -597,7 +620,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
@@ -3474,6 +3497,189 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs whose every operand is written, moved or removed. */
+const CONTROL_WRITERS = new Set(
+  "rm rmdir unlink shred mv touch tee truncate chmod chown chgrp ln install mkdir mkfifo chflags chattr setfacl sponge ed ex vi vim nvim nano emacs".split(
+    " ",
+  ),
+);
+
+/** Writers that remove or move their operands, so a write to the common dir itself is one too. */
+const CONTROL_REMOVERS = new Set(["rm", "rmdir", "unlink", "shred", "mv"]);
+
+/** Programs that run code given inline or in a file. */
+const CONTROL_INTERPRETERS = new Set(
+  "node nodejs deno bun ruby perl php lua osascript sh bash zsh dash ksh fish".split(" "),
+);
+
+/** Options of `xargs` that take a value. */
+const XARGS_VALUE_OPTS = new Set(["-I", "-n", "-P", "-L", "-s", "-d", "-E", "-a", "-R", "-S"]);
+
+const CONTROL_TAIL = /bkit-outbox\/(?:manage|guard)(?:\/|$)/;
+const CONTROL_PARENT_TAIL = /(?:^|\/)bkit-outbox\/?$/;
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`\u0000]/.test(word)) return null;
+  if (path.isAbsolute(word)) return path.normalize(word);
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** `abs` with the symlinks of its existing part resolved. */
+function controlReal(abs) {
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    const dir = path.dirname(abs);
+    return dir === abs ? abs : path.join(controlReal(dir), path.basename(abs));
+  }
+}
+
+/**
+ * Whether `abs` is at or under the common dir's `bkit-outbox/manage` or `bkit-outbox/guard`, is
+ * the `bkit-outbox` folder, or (`removal`) is the common dir. A glob that can match those counts.
+ * Without a common dir the folder is taken to be `.git`.
+ */
+function underControl(abs, commonDir, removal) {
+  if (!commonDir) {
+    return /(?:^|\/)\.git\/bkit-outbox(?:\/(?:manage|guard)(?:\/.*)?)?$/.test(
+      abs.split(path.sep).join("/"),
+    );
+  }
+  const rel = path.relative(controlReal(commonDir), controlReal(abs)).split(path.sep).join("/");
+  if (rel === "") return removal;
+  if (removal && /^[^/]*[*?[]/.test(rel)) return true;
+  return (
+    rel === "bkit-outbox" ||
+    /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel) ||
+    /^bkit-outbox\/[^/]*[*?[]/.test(rel)
+  );
+}
+
+/** Whether a write to `word` reaches a guard control file or the folders holding them. */
+function isControlTarget(word, cwd, commonDir, removal) {
+  if (typeof word !== "string" || word === "") return false;
+  if (/[$`\u0000]/.test(word)) return CONTROL_TAIL.test(word) || CONTROL_PARENT_TAIL.test(word);
+  const abs = controlPath(word, cwd);
+  return abs !== null && underControl(abs, commonDir, removal);
+}
+
+/** The value words of the option `names` (also `-oVALUE`, `--name=VALUE`) in `args`. */
+function optionValues(args, names) {
+  const out = [];
+  args.forEach((a, i) => {
+    if (names.includes(a)) {
+      if (i + 1 < args.length) out.push(args[i + 1]);
+      return;
+    }
+    for (const n of names) {
+      if (n.startsWith("--") && a.startsWith(`${n}=`)) out.push(a.slice(n.length + 1));
+      else if (!n.startsWith("--") && a.startsWith(n) && a.length > n.length) {
+        out.push(a.slice(n.length));
+      }
+    }
+  });
+  return out;
+}
+
+/** The leading path operands of a `find` (those before its first expression word). */
+function findRoots(args) {
+  const roots = [];
+  for (const a of args) {
+    if (a.startsWith("-") || a === "(" || a === "!") break;
+    roots.push(a);
+  }
+  return roots;
+}
+
+/**
+ * The words a parsed command writes to, `{ words, removal, text }`: `words` are paths it writes,
+ * `removal` marks a remove or move, `text` are inline code or scripts that name a control file.
+ */
+function commandWrites(c) {
+  const program = programName(c.program || c.words[0]);
+  const args = c.words.slice(1);
+  const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+  const out = { words: [], removal: false, text: [] };
+  if (CONTROL_WRITERS.has(program)) {
+    out.words = args;
+    out.removal = CONTROL_REMOVERS.has(program);
+  } else if (program === "cp" || program === "rsync") {
+    out.words = [...args.slice(-1), ...optionValues(args, ["-t", "--target-directory"])];
+  } else if (program === "dd") {
+    out.words = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
+  } else if (program === "sort") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "curl") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "wget") {
+    out.words = optionValues(args, ["-O", "--output-document"]);
+  } else if (program === "sed" || program === "gsed") {
+    if (inPlace) out.words = args;
+    else out.text = optionValues(args, ["-e", "--expression"]).concat(args.slice(0, 1));
+  } else if (/^(?:g|m|n)?awk$/.test(program)) {
+    if (/-i\s*inplace|--include[= ]inplace/.test(args.join(" "))) out.words = args;
+    out.text = args.filter((a) => !a.startsWith("-")).slice(0, 1);
+  } else if (program === "perl" || program === "ruby") {
+    if (inPlace) out.words = args;
+    out.text = args;
+  } else if (/^python[\d.]*$/.test(program) || CONTROL_INTERPRETERS.has(program)) {
+    out.words = args;
+    out.text = args;
+  } else if (program === "find") {
+    const removes = args.includes("-delete");
+    const execs = [];
+    args.forEach((a, i) => {
+      if (!/^-(?:exec|execdir|ok|okdir)$/.test(a)) return;
+      let end = i + 1;
+      while (end < args.length && args[end] !== ";" && args[end] !== "+") end++;
+      execs.push(args.slice(i + 1, end));
+    });
+    const execWrites = execs.some((run) => {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      return inner.words.includes("{}");
+    });
+    if (removes || execWrites) {
+      out.words = findRoots(args);
+      out.removal = true;
+    }
+    out.words = out.words.concat(optionValues(args, ["-fprint", "-fprint0", "-fprintf", "-fls"]));
+  } else if (program === "xargs") {
+    let i = 0;
+    while (i < args.length && args[i].startsWith("-")) i += XARGS_VALUE_OPTS.has(args[i]) ? 2 : 1;
+    const run = args.slice(i);
+    if (run.length > 0) {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      out.words = run.slice(1).concat(inner.words);
+      out.removal = inner.removal;
+      out.text = inner.text;
+    }
+  }
+  return out;
+}
+
+/** The first control file a parsed command writes (a redirect, or an operand of a known writer), else null. */
+function controlFileWrite(cmds, cwd, commonDir) {
+  let at = cwd;
+  for (const c of cmds) {
+    for (const t of c.redirects) {
+      if (!t.startsWith("&") && isControlTarget(t, at, commonDir, false)) return t;
+    }
+    const program = programName(c.program || c.words[0]);
+    if (program === "cd" || program === "pushd") {
+      const dir = controlPath(c.words[1], at);
+      if (dir) at = dir;
+      continue;
+    }
+    const writes = commandWrites(c);
+    const hit = writes.words.find((w) => isControlTarget(w, at, commonDir, writes.removal));
+    if (hit) return hit;
+    const named = writes.text.find((t) => CONTROL_TAIL.test(t));
+    if (named) return named;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3571,6 +3777,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd, guard.commonDir);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 28e066e53..44495d2d0 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -577,6 +577,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -589,6 +605,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -598,7 +615,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -618,7 +641,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index b09dfbb0a..3ecab8e2d 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -554,6 +554,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -566,6 +582,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -575,7 +592,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -595,7 +618,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
@@ -3472,6 +3495,189 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs whose every operand is written, moved or removed. */
+const CONTROL_WRITERS = new Set(
+  "rm rmdir unlink shred mv touch tee truncate chmod chown chgrp ln install mkdir mkfifo chflags chattr setfacl sponge ed ex vi vim nvim nano emacs".split(
+    " ",
+  ),
+);
+
+/** Writers that remove or move their operands, so a write to the common dir itself is one too. */
+const CONTROL_REMOVERS = new Set(["rm", "rmdir", "unlink", "shred", "mv"]);
+
+/** Programs that run code given inline or in a file. */
+const CONTROL_INTERPRETERS = new Set(
+  "node nodejs deno bun ruby perl php lua osascript sh bash zsh dash ksh fish".split(" "),
+);
+
+/** Options of `xargs` that take a value. */
+const XARGS_VALUE_OPTS = new Set(["-I", "-n", "-P", "-L", "-s", "-d", "-E", "-a", "-R", "-S"]);
+
+const CONTROL_TAIL = /bkit-outbox\/(?:manage|guard)(?:\/|$)/;
+const CONTROL_PARENT_TAIL = /(?:^|\/)bkit-outbox\/?$/;
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`\u0000]/.test(word)) return null;
+  if (path.isAbsolute(word)) return path.normalize(word);
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** `abs` with the symlinks of its existing part resolved. */
+function controlReal(abs) {
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    const dir = path.dirname(abs);
+    return dir === abs ? abs : path.join(controlReal(dir), path.basename(abs));
+  }
+}
+
+/**
+ * Whether `abs` is at or under the common dir's `bkit-outbox/manage` or `bkit-outbox/guard`, is
+ * the `bkit-outbox` folder, or (`removal`) is the common dir. A glob that can match those counts.
+ * Without a common dir the folder is taken to be `.git`.
+ */
+function underControl(abs, commonDir, removal) {
+  if (!commonDir) {
+    return /(?:^|\/)\.git\/bkit-outbox(?:\/(?:manage|guard)(?:\/.*)?)?$/.test(
+      abs.split(path.sep).join("/"),
+    );
+  }
+  const rel = path.relative(controlReal(commonDir), controlReal(abs)).split(path.sep).join("/");
+  if (rel === "") return removal;
+  if (removal && /^[^/]*[*?[]/.test(rel)) return true;
+  return (
+    rel === "bkit-outbox" ||
+    /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel) ||
+    /^bkit-outbox\/[^/]*[*?[]/.test(rel)
+  );
+}
+
+/** Whether a write to `word` reaches a guard control file or the folders holding them. */
+function isControlTarget(word, cwd, commonDir, removal) {
+  if (typeof word !== "string" || word === "") return false;
+  if (/[$`\u0000]/.test(word)) return CONTROL_TAIL.test(word) || CONTROL_PARENT_TAIL.test(word);
+  const abs = controlPath(word, cwd);
+  return abs !== null && underControl(abs, commonDir, removal);
+}
+
+/** The value words of the option `names` (also `-oVALUE`, `--name=VALUE`) in `args`. */
+function optionValues(args, names) {
+  const out = [];
+  args.forEach((a, i) => {
+    if (names.includes(a)) {
+      if (i + 1 < args.length) out.push(args[i + 1]);
+      return;
+    }
+    for (const n of names) {
+      if (n.startsWith("--") && a.startsWith(`${n}=`)) out.push(a.slice(n.length + 1));
+      else if (!n.startsWith("--") && a.startsWith(n) && a.length > n.length) {
+        out.push(a.slice(n.length));
+      }
+    }
+  });
+  return out;
+}
+
+/** The leading path operands of a `find` (those before its first expression word). */
+function findRoots(args) {
+  const roots = [];
+  for (const a of args) {
+    if (a.startsWith("-") || a === "(" || a === "!") break;
+    roots.push(a);
+  }
+  return roots;
+}
+
+/**
+ * The words a parsed command writes to, `{ words, removal, text }`: `words` are paths it writes,
+ * `removal` marks a remove or move, `text` are inline code or scripts that name a control file.
+ */
+function commandWrites(c) {
+  const program = programName(c.program || c.words[0]);
+  const args = c.words.slice(1);
+  const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+  const out = { words: [], removal: false, text: [] };
+  if (CONTROL_WRITERS.has(program)) {
+    out.words = args;
+    out.removal = CONTROL_REMOVERS.has(program);
+  } else if (program === "cp" || program === "rsync") {
+    out.words = [...args.slice(-1), ...optionValues(args, ["-t", "--target-directory"])];
+  } else if (program === "dd") {
+    out.words = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
+  } else if (program === "sort") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "curl") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "wget") {
+    out.words = optionValues(args, ["-O", "--output-document"]);
+  } else if (program === "sed" || program === "gsed") {
+    if (inPlace) out.words = args;
+    else out.text = optionValues(args, ["-e", "--expression"]).concat(args.slice(0, 1));
+  } else if (/^(?:g|m|n)?awk$/.test(program)) {
+    if (/-i\s*inplace|--include[= ]inplace/.test(args.join(" "))) out.words = args;
+    out.text = args.filter((a) => !a.startsWith("-")).slice(0, 1);
+  } else if (program === "perl" || program === "ruby") {
+    if (inPlace) out.words = args;
+    out.text = args;
+  } else if (/^python[\d.]*$/.test(program) || CONTROL_INTERPRETERS.has(program)) {
+    out.words = args;
+    out.text = args;
+  } else if (program === "find") {
+    const removes = args.includes("-delete");
+    const execs = [];
+    args.forEach((a, i) => {
+      if (!/^-(?:exec|execdir|ok|okdir)$/.test(a)) return;
+      let end = i + 1;
+      while (end < args.length && args[end] !== ";" && args[end] !== "+") end++;
+      execs.push(args.slice(i + 1, end));
+    });
+    const execWrites = execs.some((run) => {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      return inner.words.includes("{}");
+    });
+    if (removes || execWrites) {
+      out.words = findRoots(args);
+      out.removal = true;
+    }
+    out.words = out.words.concat(optionValues(args, ["-fprint", "-fprint0", "-fprintf", "-fls"]));
+  } else if (program === "xargs") {
+    let i = 0;
+    while (i < args.length && args[i].startsWith("-")) i += XARGS_VALUE_OPTS.has(args[i]) ? 2 : 1;
+    const run = args.slice(i);
+    if (run.length > 0) {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      out.words = run.slice(1).concat(inner.words);
+      out.removal = inner.removal;
+      out.text = inner.text;
+    }
+  }
+  return out;
+}
+
+/** The first control file a parsed command writes (a redirect, or an operand of a known writer), else null. */
+function controlFileWrite(cmds, cwd, commonDir) {
+  let at = cwd;
+  for (const c of cmds) {
+    for (const t of c.redirects) {
+      if (!t.startsWith("&") && isControlTarget(t, at, commonDir, false)) return t;
+    }
+    const program = programName(c.program || c.words[0]);
+    if (program === "cd" || program === "pushd") {
+      const dir = controlPath(c.words[1], at);
+      if (dir) at = dir;
+      continue;
+    }
+    const writes = commandWrites(c);
+    const hit = writes.words.find((w) => isControlTarget(w, at, commonDir, writes.removal));
+    if (hit) return hit;
+    const named = writes.text.find((t) => CONTROL_TAIL.test(t));
+    if (named) return named;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3569,6 +3775,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd, guard.commonDir);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index c5ca46a28..d96758436 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -565,6 +565,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -577,6 +593,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -586,7 +603,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -606,7 +629,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 68afde26b..4fe0e9d85 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -544,6 +544,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -556,6 +572,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -565,7 +582,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -585,7 +608,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
@@ -3462,6 +3485,189 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs whose every operand is written, moved or removed. */
+const CONTROL_WRITERS = new Set(
+  "rm rmdir unlink shred mv touch tee truncate chmod chown chgrp ln install mkdir mkfifo chflags chattr setfacl sponge ed ex vi vim nvim nano emacs".split(
+    " ",
+  ),
+);
+
+/** Writers that remove or move their operands, so a write to the common dir itself is one too. */
+const CONTROL_REMOVERS = new Set(["rm", "rmdir", "unlink", "shred", "mv"]);
+
+/** Programs that run code given inline or in a file. */
+const CONTROL_INTERPRETERS = new Set(
+  "node nodejs deno bun ruby perl php lua osascript sh bash zsh dash ksh fish".split(" "),
+);
+
+/** Options of `xargs` that take a value. */
+const XARGS_VALUE_OPTS = new Set(["-I", "-n", "-P", "-L", "-s", "-d", "-E", "-a", "-R", "-S"]);
+
+const CONTROL_TAIL = /bkit-outbox\/(?:manage|guard)(?:\/|$)/;
+const CONTROL_PARENT_TAIL = /(?:^|\/)bkit-outbox\/?$/;
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`\u0000]/.test(word)) return null;
+  if (path.isAbsolute(word)) return path.normalize(word);
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** `abs` with the symlinks of its existing part resolved. */
+function controlReal(abs) {
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    const dir = path.dirname(abs);
+    return dir === abs ? abs : path.join(controlReal(dir), path.basename(abs));
+  }
+}
+
+/**
+ * Whether `abs` is at or under the common dir's `bkit-outbox/manage` or `bkit-outbox/guard`, is
+ * the `bkit-outbox` folder, or (`removal`) is the common dir. A glob that can match those counts.
+ * Without a common dir the folder is taken to be `.git`.
+ */
+function underControl(abs, commonDir, removal) {
+  if (!commonDir) {
+    return /(?:^|\/)\.git\/bkit-outbox(?:\/(?:manage|guard)(?:\/.*)?)?$/.test(
+      abs.split(path.sep).join("/"),
+    );
+  }
+  const rel = path.relative(controlReal(commonDir), controlReal(abs)).split(path.sep).join("/");
+  if (rel === "") return removal;
+  if (removal && /^[^/]*[*?[]/.test(rel)) return true;
+  return (
+    rel === "bkit-outbox" ||
+    /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel) ||
+    /^bkit-outbox\/[^/]*[*?[]/.test(rel)
+  );
+}
+
+/** Whether a write to `word` reaches a guard control file or the folders holding them. */
+function isControlTarget(word, cwd, commonDir, removal) {
+  if (typeof word !== "string" || word === "") return false;
+  if (/[$`\u0000]/.test(word)) return CONTROL_TAIL.test(word) || CONTROL_PARENT_TAIL.test(word);
+  const abs = controlPath(word, cwd);
+  return abs !== null && underControl(abs, commonDir, removal);
+}
+
+/** The value words of the option `names` (also `-oVALUE`, `--name=VALUE`) in `args`. */
+function optionValues(args, names) {
+  const out = [];
+  args.forEach((a, i) => {
+    if (names.includes(a)) {
+      if (i + 1 < args.length) out.push(args[i + 1]);
+      return;
+    }
+    for (const n of names) {
+      if (n.startsWith("--") && a.startsWith(`${n}=`)) out.push(a.slice(n.length + 1));
+      else if (!n.startsWith("--") && a.startsWith(n) && a.length > n.length) {
+        out.push(a.slice(n.length));
+      }
+    }
+  });
+  return out;
+}
+
+/** The leading path operands of a `find` (those before its first expression word). */
+function findRoots(args) {
+  const roots = [];
+  for (const a of args) {
+    if (a.startsWith("-") || a === "(" || a === "!") break;
+    roots.push(a);
+  }
+  return roots;
+}
+
+/**
+ * The words a parsed command writes to, `{ words, removal, text }`: `words` are paths it writes,
+ * `removal` marks a remove or move, `text` are inline code or scripts that name a control file.
+ */
+function commandWrites(c) {
+  const program = programName(c.program || c.words[0]);
+  const args = c.words.slice(1);
+  const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+  const out = { words: [], removal: false, text: [] };
+  if (CONTROL_WRITERS.has(program)) {
+    out.words = args;
+    out.removal = CONTROL_REMOVERS.has(program);
+  } else if (program === "cp" || program === "rsync") {
+    out.words = [...args.slice(-1), ...optionValues(args, ["-t", "--target-directory"])];
+  } else if (program === "dd") {
+    out.words = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
+  } else if (program === "sort") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "curl") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "wget") {
+    out.words = optionValues(args, ["-O", "--output-document"]);
+  } else if (program === "sed" || program === "gsed") {
+    if (inPlace) out.words = args;
+    else out.text = optionValues(args, ["-e", "--expression"]).concat(args.slice(0, 1));
+  } else if (/^(?:g|m|n)?awk$/.test(program)) {
+    if (/-i\s*inplace|--include[= ]inplace/.test(args.join(" "))) out.words = args;
+    out.text = args.filter((a) => !a.startsWith("-")).slice(0, 1);
+  } else if (program === "perl" || program === "ruby") {
+    if (inPlace) out.words = args;
+    out.text = args;
+  } else if (/^python[\d.]*$/.test(program) || CONTROL_INTERPRETERS.has(program)) {
+    out.words = args;
+    out.text = args;
+  } else if (program === "find") {
+    const removes = args.includes("-delete");
+    const execs = [];
+    args.forEach((a, i) => {
+      if (!/^-(?:exec|execdir|ok|okdir)$/.test(a)) return;
+      let end = i + 1;
+      while (end < args.length && args[end] !== ";" && args[end] !== "+") end++;
+      execs.push(args.slice(i + 1, end));
+    });
+    const execWrites = execs.some((run) => {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      return inner.words.includes("{}");
+    });
+    if (removes || execWrites) {
+      out.words = findRoots(args);
+      out.removal = true;
+    }
+    out.words = out.words.concat(optionValues(args, ["-fprint", "-fprint0", "-fprintf", "-fls"]));
+  } else if (program === "xargs") {
+    let i = 0;
+    while (i < args.length && args[i].startsWith("-")) i += XARGS_VALUE_OPTS.has(args[i]) ? 2 : 1;
+    const run = args.slice(i);
+    if (run.length > 0) {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      out.words = run.slice(1).concat(inner.words);
+      out.removal = inner.removal;
+      out.text = inner.text;
+    }
+  }
+  return out;
+}
+
+/** The first control file a parsed command writes (a redirect, or an operand of a known writer), else null. */
+function controlFileWrite(cmds, cwd, commonDir) {
+  let at = cwd;
+  for (const c of cmds) {
+    for (const t of c.redirects) {
+      if (!t.startsWith("&") && isControlTarget(t, at, commonDir, false)) return t;
+    }
+    const program = programName(c.program || c.words[0]);
+    if (program === "cd" || program === "pushd") {
+      const dir = controlPath(c.words[1], at);
+      if (dir) at = dir;
+      continue;
+    }
+    const writes = commandWrites(c);
+    const hit = writes.words.find((w) => isControlTarget(w, at, commonDir, writes.removal));
+    if (hit) return hit;
+    const named = writes.text.find((t) => CONTROL_TAIL.test(t));
+    if (named) return named;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3559,6 +3765,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd, guard.commonDir);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index fed7c5ae8..b92219fbf 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -574,6 +574,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -586,6 +602,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -595,7 +612,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -615,7 +638,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 157d8e849..2cca7300c 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -2973,6 +2973,189 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs whose every operand is written, moved or removed. */
+const CONTROL_WRITERS = new Set(
+  "rm rmdir unlink shred mv touch tee truncate chmod chown chgrp ln install mkdir mkfifo chflags chattr setfacl sponge ed ex vi vim nvim nano emacs".split(
+    " ",
+  ),
+);
+
+/** Writers that remove or move their operands, so a write to the common dir itself is one too. */
+const CONTROL_REMOVERS = new Set(["rm", "rmdir", "unlink", "shred", "mv"]);
+
+/** Programs that run code given inline or in a file. */
+const CONTROL_INTERPRETERS = new Set(
+  "node nodejs deno bun ruby perl php lua osascript sh bash zsh dash ksh fish".split(" "),
+);
+
+/** Options of `xargs` that take a value. */
+const XARGS_VALUE_OPTS = new Set(["-I", "-n", "-P", "-L", "-s", "-d", "-E", "-a", "-R", "-S"]);
+
+const CONTROL_TAIL = /bkit-outbox\/(?:manage|guard)(?:\/|$)/;
+const CONTROL_PARENT_TAIL = /(?:^|\/)bkit-outbox\/?$/;
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`\u0000]/.test(word)) return null;
+  if (path.isAbsolute(word)) return path.normalize(word);
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** `abs` with the symlinks of its existing part resolved. */
+function controlReal(abs) {
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    const dir = path.dirname(abs);
+    return dir === abs ? abs : path.join(controlReal(dir), path.basename(abs));
+  }
+}
+
+/**
+ * Whether `abs` is at or under the common dir's `bkit-outbox/manage` or `bkit-outbox/guard`, is
+ * the `bkit-outbox` folder, or (`removal`) is the common dir. A glob that can match those counts.
+ * Without a common dir the folder is taken to be `.git`.
+ */
+function underControl(abs, commonDir, removal) {
+  if (!commonDir) {
+    return /(?:^|\/)\.git\/bkit-outbox(?:\/(?:manage|guard)(?:\/.*)?)?$/.test(
+      abs.split(path.sep).join("/"),
+    );
+  }
+  const rel = path.relative(controlReal(commonDir), controlReal(abs)).split(path.sep).join("/");
+  if (rel === "") return removal;
+  if (removal && /^[^/]*[*?[]/.test(rel)) return true;
+  return (
+    rel === "bkit-outbox" ||
+    /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel) ||
+    /^bkit-outbox\/[^/]*[*?[]/.test(rel)
+  );
+}
+
+/** Whether a write to `word` reaches a guard control file or the folders holding them. */
+function isControlTarget(word, cwd, commonDir, removal) {
+  if (typeof word !== "string" || word === "") return false;
+  if (/[$`\u0000]/.test(word)) return CONTROL_TAIL.test(word) || CONTROL_PARENT_TAIL.test(word);
+  const abs = controlPath(word, cwd);
+  return abs !== null && underControl(abs, commonDir, removal);
+}
+
+/** The value words of the option `names` (also `-oVALUE`, `--name=VALUE`) in `args`. */
+function optionValues(args, names) {
+  const out = [];
+  args.forEach((a, i) => {
+    if (names.includes(a)) {
+      if (i + 1 < args.length) out.push(args[i + 1]);
+      return;
+    }
+    for (const n of names) {
+      if (n.startsWith("--") && a.startsWith(`${n}=`)) out.push(a.slice(n.length + 1));
+      else if (!n.startsWith("--") && a.startsWith(n) && a.length > n.length) {
+        out.push(a.slice(n.length));
+      }
+    }
+  });
+  return out;
+}
+
+/** The leading path operands of a `find` (those before its first expression word). */
+function findRoots(args) {
+  const roots = [];
+  for (const a of args) {
+    if (a.startsWith("-") || a === "(" || a === "!") break;
+    roots.push(a);
+  }
+  return roots;
+}
+
+/**
+ * The words a parsed command writes to, `{ words, removal, text }`: `words` are paths it writes,
+ * `removal` marks a remove or move, `text` are inline code or scripts that name a control file.
+ */
+function commandWrites(c) {
+  const program = programName(c.program || c.words[0]);
+  const args = c.words.slice(1);
+  const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+  const out = { words: [], removal: false, text: [] };
+  if (CONTROL_WRITERS.has(program)) {
+    out.words = args;
+    out.removal = CONTROL_REMOVERS.has(program);
+  } else if (program === "cp" || program === "rsync") {
+    out.words = [...args.slice(-1), ...optionValues(args, ["-t", "--target-directory"])];
+  } else if (program === "dd") {
+    out.words = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
+  } else if (program === "sort") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "curl") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "wget") {
+    out.words = optionValues(args, ["-O", "--output-document"]);
+  } else if (program === "sed" || program === "gsed") {
+    if (inPlace) out.words = args;
+    else out.text = optionValues(args, ["-e", "--expression"]).concat(args.slice(0, 1));
+  } else if (/^(?:g|m|n)?awk$/.test(program)) {
+    if (/-i\s*inplace|--include[= ]inplace/.test(args.join(" "))) out.words = args;
+    out.text = args.filter((a) => !a.startsWith("-")).slice(0, 1);
+  } else if (program === "perl" || program === "ruby") {
+    if (inPlace) out.words = args;
+    out.text = args;
+  } else if (/^python[\d.]*$/.test(program) || CONTROL_INTERPRETERS.has(program)) {
+    out.words = args;
+    out.text = args;
+  } else if (program === "find") {
+    const removes = args.includes("-delete");
+    const execs = [];
+    args.forEach((a, i) => {
+      if (!/^-(?:exec|execdir|ok|okdir)$/.test(a)) return;
+      let end = i + 1;
+      while (end < args.length && args[end] !== ";" && args[end] !== "+") end++;
+      execs.push(args.slice(i + 1, end));
+    });
+    const execWrites = execs.some((run) => {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      return inner.words.includes("{}");
+    });
+    if (removes || execWrites) {
+      out.words = findRoots(args);
+      out.removal = true;
+    }
+    out.words = out.words.concat(optionValues(args, ["-fprint", "-fprint0", "-fprintf", "-fls"]));
+  } else if (program === "xargs") {
+    let i = 0;
+    while (i < args.length && args[i].startsWith("-")) i += XARGS_VALUE_OPTS.has(args[i]) ? 2 : 1;
+    const run = args.slice(i);
+    if (run.length > 0) {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      out.words = run.slice(1).concat(inner.words);
+      out.removal = inner.removal;
+      out.text = inner.text;
+    }
+  }
+  return out;
+}
+
+/** The first control file a parsed command writes (a redirect, or an operand of a known writer), else null. */
+function controlFileWrite(cmds, cwd, commonDir) {
+  let at = cwd;
+  for (const c of cmds) {
+    for (const t of c.redirects) {
+      if (!t.startsWith("&") && isControlTarget(t, at, commonDir, false)) return t;
+    }
+    const program = programName(c.program || c.words[0]);
+    if (program === "cd" || program === "pushd") {
+      const dir = controlPath(c.words[1], at);
+      if (dir) at = dir;
+      continue;
+    }
+    const writes = commandWrites(c);
+    const hit = writes.words.find((w) => isControlTarget(w, at, commonDir, writes.removal));
+    if (hit) return hit;
+    const named = writes.text.find((t) => CONTROL_TAIL.test(t));
+    if (named) return named;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3070,6 +3253,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd, guard.commonDir);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
diff --git a/DETAILS.md b/DETAILS.md
index 9cbace7c7..17768ca23 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -348,7 +348,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>323 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2200 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>477 symbols · 23 files"]
+    n_bkit_core_engine_install["install<br/>479 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>165 symbols · 13 files<br/>1 open finding"]
diff --git a/dist/install/local-asks.js b/dist/install/local-asks.js
index 236bfaa4d..6e606ba75 100644
--- a/dist/install/local-asks.js
+++ b/dist/install/local-asks.js
@@ -11,7 +11,66 @@ import { parseJson } from "../shared/json.js";
 const CLAUDE_LOCAL = ".claude/settings.local.json";
 const CODEX_RULES_DIR = ".codex/rules";
 const OPENCODE_LOCAL = "opencode.json";
-const COVERED_FIRST_WORDS = new Set(["git", "sudo", "doas", "curl", "wget"]);
+const COVERED_FIRST_WORDS = new Set(["sudo", "doas"]);
+/** Whether a short-flag cluster in `rest` holds `letter` (`-fd` holds `f`). */
+function hasShort(rest, letter) {
+    return rest.some((w) => /^-[A-Za-z]+$/.test(w) && w.includes(letter));
+}
+/**
+ * True when a `lost-work` row of the tier table decides `git {sub} {rest}`: the bare subcommand
+ * (its ask also spans the lost-work forms), or a prefix naming one row's flags or first word.
+ */
+function lostWorkCovered(sub, rest) {
+    const force = rest.includes("--force") || hasShort(rest, "f");
+    const operands = rest.filter((w) => !w.startsWith("-"));
+    switch (sub) {
+        case "reset":
+            return rest.length === 0 || rest.includes("--hard");
+        case "clean":
+            return rest.length === 0 || force;
+        case "checkout":
+            return (rest.length === 0 ||
+                force ||
+                rest.includes("--discard-changes") ||
+                rest.includes("--") ||
+                operands.includes("."));
+        case "switch":
+            return rest.length === 0 || force || rest.includes("--discard-changes");
+        case "restore": {
+            const stagedOnly = (rest.includes("--staged") || hasShort(rest, "S")) &&
+                !rest.includes("--worktree") &&
+                !hasShort(rest, "W");
+            return rest.length === 0 || (operands.length > 0 && !stagedOnly);
+        }
+        case "stash":
+            return rest.length === 0 || rest[0] === "drop" || rest[0] === "clear";
+        case "worktree":
+            return rest.length === 0 || (rest[0] === "remove" && force);
+        case "branch":
+            return rest.length === 0 || hasShort(rest, "D");
+        default:
+            return false;
+    }
+}
+/** True when a hard, lost-work or production tier decides this `git` prefix. */
+function gitCovered(prefix) {
+    const words = prefix.split(/\s+/);
+    let i = 1;
+    while (words[i] === "-C" || words[i] === "-c")
+        i += 2;
+    const sub = words[i] ?? "";
+    if (lostWorkCovered(sub, words.slice(i + 1)))
+        return true;
+    if (/(^|\s)(--no-verify|-n)(\s|$)/.test(prefix) && (sub === "commit" || sub === "push"))
+        return true;
+    if (sub !== "push")
+        return false;
+    const forced = words.some((w) => w === "--force" || w.startsWith("--force-") || /^-[a-z]*f/.test(w));
+    const refs = words.slice(i + 1).filter((w) => !w.startsWith("-"));
+    const names = refs.length > 1 ? refs.slice(1) : [];
+    return (forced ||
+        names.some((n) => /^(main|master)$/.test(n.replace(/^.*:/, "")) || /^(refs\/)?tags\//.test(n)));
+}
 const COVERED_PREFIXES = [
     /^gh (repo delete|pr close|pr merge|release delete)\b/,
     /^brew install\b/,
@@ -21,6 +80,8 @@ const COVERED_PREFIXES = [
 /** True when the shipped guard tiers already decide a command with this prefix. */
 function covered(prefix) {
     const first = prefix.split(/\s+/)[0] ?? "";
+    if (first === "git")
+        return gitCovered(prefix);
     return COVERED_FIRST_WORDS.has(first) || COVERED_PREFIXES.some((re) => re.test(prefix));
 }
 /** The plain command prefix a Claude `Bash(...)` row or OpenCode bash key names, else null. */
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 0b45e1106..96e4ce70b 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>323 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2200 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>477 symbols · 23 files"]
+    n_bkit_core_engine_install["install<br/>479 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>165 symbols · 13 files<br/>1 open finding"]
diff --git a/docs/security.md b/docs/security.md
index f78a2d000..87e856335 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -273,6 +273,7 @@ The shell hooks read a command, an inline script, a patch or a directly named sc
 - **No source in output or state.** Output carries safe reason codes, counts and display paths only: no command, inline source or environment value. GateGuard state in `os.tmpdir()/bkit-gateguard-<uid>` holds normalized edited paths.
 - **Advisory, fail-open.** An analysis failure never blocks the command and never downgrades a stronger deny, ask, secret or fetch decision.
 - **Hard denies on found targets.** A found write target that is a ledger (`ledger-write`) or a live hook or permission file such as `.claude/settings.json` or `.codex/hooks.json` (`live-file-write`) is a hard deny on all five hosts, the same targets the Edit tool refuses.
+- **Hard deny on guard control files.** A shell write (a delete, truncate, redirect, `tee`, `sed -i`, `mv` or `cp` onto it) or an Edit-tool write to any file under `<git-common>/bkit-outbox/manage/` or `<git-common>/bkit-outbox/guard/` is a hard deny (`control-file-write`) on all five hosts and in the OpenCode plugin. Reads stay allowed; the hooks and `bkit` commands write these folders from their own process.
 - **Known limit.** The state folder is not yet created owner-only (`0o700`) and checked before use, so on a shared `/tmp` another local user can plant a symlink there. `docs/deferrals.jsonl` records the limit.
 
 ## CI Auto-Route Trust (bkit-cloud)
