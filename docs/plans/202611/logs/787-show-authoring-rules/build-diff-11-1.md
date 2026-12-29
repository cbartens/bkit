diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 063b9eb0e..bac851ab8 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -195,14 +195,45 @@ const GATE_CONFIG_PATTERNS = [
 // that folder is the template source and stays guarded.
 const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 
+const PACKAGE_JSON_MAX_BYTES = 64 * 1024;
+
+// Opens without blocking and reads only a regular file of at most 64 KiB, so a FIFO,
+// a device or an oversized package.json never stalls the hook. Null means unreadable.
+function readPackageJson(file) {
+  const flags = fs.constants.O_RDONLY | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch {
+    return null;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) return null;
+    const cap = PACKAGE_JSON_MAX_BYTES + 1;
+    const buf = Buffer.allocUnsafe(cap);
+    let total = 0;
+    while (total < cap) {
+      const bytes = fs.readSync(fd, buf, total, cap - total, total);
+      if (bytes === 0) break;
+      total += bytes;
+    }
+    if (total > PACKAGE_JSON_MAX_BYTES) return null;
+    return buf.toString("utf-8", 0, total);
+  } catch {
+    return null;
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
 function isBkitRepo(root) {
-  const pkg = path.join(root, "package.json");
-  if (!fs.existsSync(pkg)) return false;
+  const text = readPackageJson(path.join(root, "package.json"));
+  if (text === null) return false;
   let parsed;
   try {
-    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+    parsed = JSON.parse(text);
   } catch {
-    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
     return false;
   }
   return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 99ca5f4e5..3393e6db7 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -175,14 +175,45 @@ const GATE_CONFIG_PATTERNS = [
 // that folder is the template source and stays guarded.
 const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 
+const PACKAGE_JSON_MAX_BYTES = 64 * 1024;
+
+// Opens without blocking and reads only a regular file of at most 64 KiB, so a FIFO,
+// a device or an oversized package.json never stalls the hook. Null means unreadable.
+function readPackageJson(file) {
+  const flags = fs.constants.O_RDONLY | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch {
+    return null;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) return null;
+    const cap = PACKAGE_JSON_MAX_BYTES + 1;
+    const buf = Buffer.allocUnsafe(cap);
+    let total = 0;
+    while (total < cap) {
+      const bytes = fs.readSync(fd, buf, total, cap - total, total);
+      if (bytes === 0) break;
+      total += bytes;
+    }
+    if (total > PACKAGE_JSON_MAX_BYTES) return null;
+    return buf.toString("utf-8", 0, total);
+  } catch {
+    return null;
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
 function isBkitRepo(root) {
-  const pkg = path.join(root, "package.json");
-  if (!fs.existsSync(pkg)) return false;
+  const text = readPackageJson(path.join(root, "package.json"));
+  if (text === null) return false;
   let parsed;
   try {
-    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+    parsed = JSON.parse(text);
   } catch {
-    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
     return false;
   }
   return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
diff --git a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
index 5573e7660..5c63a9bba 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
@@ -1001,6 +1001,36 @@ describe("cursor guardrails.cjs — shell edit advice for known writers", () =>
     expect(r.text).toContain("edits files through the shell");
   });
 
+  it("keeps the fetch hold when package.json is a FIFO", () => {
+    const dir = workDir("fetchfifo");
+    fs.mkdirSync(path.join(dir, ".bkit", "templates"), { recursive: true });
+    fs.writeFileSync(path.join(dir, ".bkit", "templates", "notes.md"), "# notes\n");
+    // A FIFO with no writer: a blocking open of package.json waits forever.
+    expect(spawnSync("mkfifo", [path.join(dir, "package.json")]).status).toBe(0);
+    const r = advise(
+      "curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ .bkit/templates/notes.md",
+      dir,
+    );
+    expect(r.permission).toBe("deny");
+    expect(r.text).toContain("outbound fetch");
+  });
+
+  it("keeps the fetch hold when package.json is a named pipe", () => {
+    const dir = workDir("fetchpipe");
+    fs.mkdirSync(path.join(dir, ".bkit", "templates"), { recursive: true });
+    fs.writeFileSync(path.join(dir, ".bkit", "templates", "notes.md"), "# notes\n");
+    expect(spawnSync("mkfifo", [path.join(dir, "package.json")]).status).toBe(0);
+    const r = advise(
+      "curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ .bkit/templates/notes.md",
+      dir,
+    );
+    expect(r.permission).toBe("deny");
+    expect(r.text).toContain("outbound fetch");
+    expect(r.text).toContain("edits files through the shell");
+    // Normal hook time, well inside the helper's 20-second spawn timeout.
+    expect(r.ms).toBeLessThan(10_000);
+  });
+
   it("guardrails-shell.js is at most 1433 lines", () => {
     const text = fs.readFileSync(path.resolve(".bkit/core/hooks/guardrails-shell.js"), "utf-8");
     expect(text.split("\n").length - 1).toBeLessThanOrEqual(1433);
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index 1519e9d95..62f672077 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -39,14 +39,45 @@ const GATE_CONFIG_PATTERNS = [
 // that folder is the template source and stays guarded.
 const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 
+const PACKAGE_JSON_MAX_BYTES = 64 * 1024;
+
+// Opens without blocking and reads only a regular file of at most 64 KiB, so a FIFO,
+// a device or an oversized package.json never stalls the hook. Null means unreadable.
+function readPackageJson(file) {
+  const flags = fs.constants.O_RDONLY | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch {
+    return null;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) return null;
+    const cap = PACKAGE_JSON_MAX_BYTES + 1;
+    const buf = Buffer.allocUnsafe(cap);
+    let total = 0;
+    while (total < cap) {
+      const bytes = fs.readSync(fd, buf, total, cap - total, total);
+      if (bytes === 0) break;
+      total += bytes;
+    }
+    if (total > PACKAGE_JSON_MAX_BYTES) return null;
+    return buf.toString("utf-8", 0, total);
+  } catch {
+    return null;
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
 function isBkitRepo(root) {
-  const pkg = path.join(root, "package.json");
-  if (!fs.existsSync(pkg)) return false;
+  const text = readPackageJson(path.join(root, "package.json"));
+  if (text === null) return false;
   let parsed;
   try {
-    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+    parsed = JSON.parse(text);
   } catch {
-    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
     return false;
   }
   return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
diff --git a/.bkit/version b/.bkit/version
index 95308a351..8cbf0b654 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -214,15 +214,15 @@
     ".bkit/workflows.md": "4acb54744eaa92e81fe404f35d5419c8bc1b579fd09f7af324cba1b8bd2db659",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
-    ".claude/hooks/bkit-gateguard.cjs": "48ae6edcf20c6496fea92bb1923626d819890c287b633e04ed843fca9c1922be",
-    ".claude/hooks/bkit-guardrails.cjs": "41e08f7322bd79c34d52bff0a7c11f83664570c5a113143ceb68707ec2ac7317",
+    ".claude/hooks/bkit-gateguard.cjs": "395a14e9c9267b527ee865e8a5aef9994be9a9ef9f2cdb51f3b42c9c8f086260",
+    ".claude/hooks/bkit-guardrails.cjs": "a6b314554a3378bb67d6c5582d429eda267113e50899e4d8a22044e47be0f6c0",
     ".claude/hooks/bkit-preflight.sh": "94c34636ab580f0c06f771e4f1cf74b2b11c34ba45bd4cbb84a6176cdb542ff2",
-    ".codex/hooks/bkit-gateguard.cjs": "ff3abdb3c4e16df73a075be947241bf266bb9637d7b83970aa1d49bf7bafe429",
-    ".codex/hooks/bkit-guardrails.cjs": "1587c1cfdb1c141134c6da0eb45d9183a04ee0099c7be1d774b680596cae2e48",
-    ".cursor/hooks/bkit-gateguard.cjs": "8d2340d5393c4350f8a6a9d77cf483eb270f6c2408ef977463ea70c5251480be",
-    ".cursor/hooks/bkit-guardrails.cjs": "93697101419a329717a7d20f04bb5669c1a2a6a26fe07093133aa5ee996ef8dd",
+    ".codex/hooks/bkit-gateguard.cjs": "ca6f879557d06fb572d181fb3ec9ad71298de7b41b8deff894706e60f86fcd09",
+    ".codex/hooks/bkit-guardrails.cjs": "3146524f5ef7ba9bc85ba08376725fe5be2fdfd1a23d00d68e1d18082bc9f736",
+    ".cursor/hooks/bkit-gateguard.cjs": "636945c37c1d1aeba3851ac2530f74ccbbd2933ec12225d9195f0a4af2d4a4c9",
+    ".cursor/hooks/bkit-guardrails.cjs": "107a9267c53167a6974684fe2dd27b89d590881f61326c6d3155b27c565d27cc",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
-    ".opencode/plugin/bkit-gateguard.js": "11484f0bb05fa6c5017adbb68a7bc4ed071d296215d771b15682be685fd9282b",
+    ".opencode/plugin/bkit-gateguard.js": "47d91081238ed70bc2e323100ea25738dd8e140d32ac0ac91bc261277f55530b",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
     "GEMINI.md": "8c0678246ecf16fb247790fd00bac67d3ff2084666c9b9637b7898d334f73cd4",
     ".claude/hooks/bkit-readguard.cjs": "937c7a16a032af8868a95832a1450e3ef9b311d2b022be591c4bab424a5c742d",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "91458a327dcfee4bc6ef5c1b5aedec7af0471c8708bc3ec0c35497c59eba9e30",
     ".opencode/agents/bkit-build-plan-tasks.md": "6d75c2003ddcb4509cd0c3db7e64f562e471ddecf0f8f42adc0da68ad3a03667",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff9df54095b115360f6c8c14da5a1f033955d9cabbae063ee80ec5f298c9520d",
-    ".opencode/plugin/bkit-guardrails.js": "b357730631c469d6b9ff6165f43bbacda70a8d4fdd50c2c3238147279732c8c7",
+    ".opencode/plugin/bkit-guardrails.js": "34e48fe56da044f36b8b4f52562699514b0173c5cc751ae4fdd8a5676f0c40be",
     ".codex/rules/bkit.rules": "b571626bab5ea63a25f86295fac70c8ec7a872ae13a25a9b6e1fc2a3c4e44526"
   },
   "claudeAllowDerived": [
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 775316792..d93914756 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -183,14 +183,45 @@ const GATE_CONFIG_PATTERNS = [
 // that folder is the template source and stays guarded.
 const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 
+const PACKAGE_JSON_MAX_BYTES = 64 * 1024;
+
+// Opens without blocking and reads only a regular file of at most 64 KiB, so a FIFO,
+// a device or an oversized package.json never stalls the hook. Null means unreadable.
+function readPackageJson(file) {
+  const flags = fs.constants.O_RDONLY | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch {
+    return null;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) return null;
+    const cap = PACKAGE_JSON_MAX_BYTES + 1;
+    const buf = Buffer.allocUnsafe(cap);
+    let total = 0;
+    while (total < cap) {
+      const bytes = fs.readSync(fd, buf, total, cap - total, total);
+      if (bytes === 0) break;
+      total += bytes;
+    }
+    if (total > PACKAGE_JSON_MAX_BYTES) return null;
+    return buf.toString("utf-8", 0, total);
+  } catch {
+    return null;
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
 function isBkitRepo(root) {
-  const pkg = path.join(root, "package.json");
-  if (!fs.existsSync(pkg)) return false;
+  const text = readPackageJson(path.join(root, "package.json"));
+  if (text === null) return false;
   let parsed;
   try {
-    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+    parsed = JSON.parse(text);
   } catch {
-    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
     return false;
   }
   return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index f29f94617..c92955d57 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -176,14 +176,45 @@ const GATE_CONFIG_PATTERNS = [
 // that folder is the template source and stays guarded.
 const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 
+const PACKAGE_JSON_MAX_BYTES = 64 * 1024;
+
+// Opens without blocking and reads only a regular file of at most 64 KiB, so a FIFO,
+// a device or an oversized package.json never stalls the hook. Null means unreadable.
+function readPackageJson(file) {
+  const flags = fs.constants.O_RDONLY | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch {
+    return null;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) return null;
+    const cap = PACKAGE_JSON_MAX_BYTES + 1;
+    const buf = Buffer.allocUnsafe(cap);
+    let total = 0;
+    while (total < cap) {
+      const bytes = fs.readSync(fd, buf, total, cap - total, total);
+      if (bytes === 0) break;
+      total += bytes;
+    }
+    if (total > PACKAGE_JSON_MAX_BYTES) return null;
+    return buf.toString("utf-8", 0, total);
+  } catch {
+    return null;
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
 function isBkitRepo(root) {
-  const pkg = path.join(root, "package.json");
-  if (!fs.existsSync(pkg)) return false;
+  const text = readPackageJson(path.join(root, "package.json"));
+  if (text === null) return false;
   let parsed;
   try {
-    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+    parsed = JSON.parse(text);
   } catch {
-    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
     return false;
   }
   return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index d64f83225..836c7b5e4 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -197,14 +197,45 @@ const GATE_CONFIG_PATTERNS = [
 // that folder is the template source and stays guarded.
 const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 
+const PACKAGE_JSON_MAX_BYTES = 64 * 1024;
+
+// Opens without blocking and reads only a regular file of at most 64 KiB, so a FIFO,
+// a device or an oversized package.json never stalls the hook. Null means unreadable.
+function readPackageJson(file) {
+  const flags = fs.constants.O_RDONLY | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch {
+    return null;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) return null;
+    const cap = PACKAGE_JSON_MAX_BYTES + 1;
+    const buf = Buffer.allocUnsafe(cap);
+    let total = 0;
+    while (total < cap) {
+      const bytes = fs.readSync(fd, buf, total, cap - total, total);
+      if (bytes === 0) break;
+      total += bytes;
+    }
+    if (total > PACKAGE_JSON_MAX_BYTES) return null;
+    return buf.toString("utf-8", 0, total);
+  } catch {
+    return null;
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
 function isBkitRepo(root) {
-  const pkg = path.join(root, "package.json");
-  if (!fs.existsSync(pkg)) return false;
+  const text = readPackageJson(path.join(root, "package.json"));
+  if (text === null) return false;
   let parsed;
   try {
-    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+    parsed = JSON.parse(text);
   } catch {
-    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
     return false;
   }
   return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index f783b4073..661e53a98 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -174,14 +174,45 @@ const GATE_CONFIG_PATTERNS = [
 // that folder is the template source and stays guarded.
 const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 
+const PACKAGE_JSON_MAX_BYTES = 64 * 1024;
+
+// Opens without blocking and reads only a regular file of at most 64 KiB, so a FIFO,
+// a device or an oversized package.json never stalls the hook. Null means unreadable.
+function readPackageJson(file) {
+  const flags = fs.constants.O_RDONLY | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch {
+    return null;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) return null;
+    const cap = PACKAGE_JSON_MAX_BYTES + 1;
+    const buf = Buffer.allocUnsafe(cap);
+    let total = 0;
+    while (total < cap) {
+      const bytes = fs.readSync(fd, buf, total, cap - total, total);
+      if (bytes === 0) break;
+      total += bytes;
+    }
+    if (total > PACKAGE_JSON_MAX_BYTES) return null;
+    return buf.toString("utf-8", 0, total);
+  } catch {
+    return null;
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
 function isBkitRepo(root) {
-  const pkg = path.join(root, "package.json");
-  if (!fs.existsSync(pkg)) return false;
+  const text = readPackageJson(path.join(root, "package.json"));
+  if (text === null) return false;
   let parsed;
   try {
-    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+    parsed = JSON.parse(text);
   } catch {
-    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
     return false;
   }
   return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index 1ff8d3d1e..b9b853d13 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -185,14 +185,45 @@ const GATE_CONFIG_PATTERNS = [
 // that folder is the template source and stays guarded.
 const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 
+const PACKAGE_JSON_MAX_BYTES = 64 * 1024;
+
+// Opens without blocking and reads only a regular file of at most 64 KiB, so a FIFO,
+// a device or an oversized package.json never stalls the hook. Null means unreadable.
+function readPackageJson(file) {
+  const flags = fs.constants.O_RDONLY | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch {
+    return null;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) return null;
+    const cap = PACKAGE_JSON_MAX_BYTES + 1;
+    const buf = Buffer.allocUnsafe(cap);
+    let total = 0;
+    while (total < cap) {
+      const bytes = fs.readSync(fd, buf, total, cap - total, total);
+      if (bytes === 0) break;
+      total += bytes;
+    }
+    if (total > PACKAGE_JSON_MAX_BYTES) return null;
+    return buf.toString("utf-8", 0, total);
+  } catch {
+    return null;
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
 function isBkitRepo(root) {
-  const pkg = path.join(root, "package.json");
-  if (!fs.existsSync(pkg)) return false;
+  const text = readPackageJson(path.join(root, "package.json"));
+  if (text === null) return false;
   let parsed;
   try {
-    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+    parsed = JSON.parse(text);
   } catch {
-    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
     return false;
   }
   return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 2d6445e33..76f472a00 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -164,14 +164,45 @@ const GATE_CONFIG_PATTERNS = [
 // that folder is the template source and stays guarded.
 const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 
+const PACKAGE_JSON_MAX_BYTES = 64 * 1024;
+
+// Opens without blocking and reads only a regular file of at most 64 KiB, so a FIFO,
+// a device or an oversized package.json never stalls the hook. Null means unreadable.
+function readPackageJson(file) {
+  const flags = fs.constants.O_RDONLY | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch {
+    return null;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) return null;
+    const cap = PACKAGE_JSON_MAX_BYTES + 1;
+    const buf = Buffer.allocUnsafe(cap);
+    let total = 0;
+    while (total < cap) {
+      const bytes = fs.readSync(fd, buf, total, cap - total, total);
+      if (bytes === 0) break;
+      total += bytes;
+    }
+    if (total > PACKAGE_JSON_MAX_BYTES) return null;
+    return buf.toString("utf-8", 0, total);
+  } catch {
+    return null;
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
 function isBkitRepo(root) {
-  const pkg = path.join(root, "package.json");
-  if (!fs.existsSync(pkg)) return false;
+  const text = readPackageJson(path.join(root, "package.json"));
+  if (text === null) return false;
   let parsed;
   try {
-    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+    parsed = JSON.parse(text);
   } catch {
-    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
     return false;
   }
   return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 9e8f70940..f5e0b80e8 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -194,14 +194,45 @@ const GATE_CONFIG_PATTERNS = [
 // that folder is the template source and stays guarded.
 const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 
+const PACKAGE_JSON_MAX_BYTES = 64 * 1024;
+
+// Opens without blocking and reads only a regular file of at most 64 KiB, so a FIFO,
+// a device or an oversized package.json never stalls the hook. Null means unreadable.
+function readPackageJson(file) {
+  const flags = fs.constants.O_RDONLY | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch {
+    return null;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) return null;
+    const cap = PACKAGE_JSON_MAX_BYTES + 1;
+    const buf = Buffer.allocUnsafe(cap);
+    let total = 0;
+    while (total < cap) {
+      const bytes = fs.readSync(fd, buf, total, cap - total, total);
+      if (bytes === 0) break;
+      total += bytes;
+    }
+    if (total > PACKAGE_JSON_MAX_BYTES) return null;
+    return buf.toString("utf-8", 0, total);
+  } catch {
+    return null;
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
 function isBkitRepo(root) {
-  const pkg = path.join(root, "package.json");
-  if (!fs.existsSync(pkg)) return false;
+  const text = readPackageJson(path.join(root, "package.json"));
+  if (text === null) return false;
   let parsed;
   try {
-    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+    parsed = JSON.parse(text);
   } catch {
-    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
     return false;
   }
   return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index c8e9f1f4d..3f8a80ece 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -169,14 +169,45 @@ const GATE_CONFIG_PATTERNS = [
 // that folder is the template source and stays guarded.
 const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 
+const PACKAGE_JSON_MAX_BYTES = 64 * 1024;
+
+// Opens without blocking and reads only a regular file of at most 64 KiB, so a FIFO,
+// a device or an oversized package.json never stalls the hook. Null means unreadable.
+function readPackageJson(file) {
+  const flags = fs.constants.O_RDONLY | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch {
+    return null;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) return null;
+    const cap = PACKAGE_JSON_MAX_BYTES + 1;
+    const buf = Buffer.allocUnsafe(cap);
+    let total = 0;
+    while (total < cap) {
+      const bytes = fs.readSync(fd, buf, total, cap - total, total);
+      if (bytes === 0) break;
+      total += bytes;
+    }
+    if (total > PACKAGE_JSON_MAX_BYTES) return null;
+    return buf.toString("utf-8", 0, total);
+  } catch {
+    return null;
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
 function isBkitRepo(root) {
-  const pkg = path.join(root, "package.json");
-  if (!fs.existsSync(pkg)) return false;
+  const text = readPackageJson(path.join(root, "package.json"));
+  if (text === null) return false;
   let parsed;
   try {
-    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+    parsed = JSON.parse(text);
   } catch {
-    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
     return false;
   }
   return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 22fc872e1..71f4e8492 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -422,3 +422,5 @@
 {"schema":3,"ts":1797588874037,"firstTs":1797588874037,"updates":1,"kind":"failure","key":"guard-decisions-apply-owner-variable-bypass","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-1094"},"references":[".bkit/core/hooks/guardrails-tiers.js:207","1121-enable-tracker-advisories","1094"],"category":"security","severity":"LOW","status":"OPEN","summary":"guardrails rule decisions-apply-owner matches the literal command words, so a worker ran bkit decisions apply --by=owner through a shell variable ($B) holding the bkit path and the guard did not fire; LOW under Agents mean well (deliberate route around a guard), fix placement awaiting owner (fold into #1234 or a new issue)"}
 {"schema":3,"ts":1797598547266,"firstTs":1797598547266,"updates":1,"kind":"failure","key":"workflow-command-tests-child-spawn-etimedout-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-opus-5-5"},"references":["787-show-authoring-rules",".bkit/core/engine/commands/workflow/workflows.test.ts",".bkit/core/engine/commands/workflow/tests-base.test.ts",".bkit/core/engine/commands/workflow/roadmap.test.ts",".bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts","vitest.child-deadline.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"bkit tests changed fails 115 workflow-command tests with child spawnSync ETIMEDOUT when the 1-minute load is 14 to 27","description":"In 787-show-authoring-rules group 10, bkit tests changed named workflows.test.ts (110 failed), shared-checkout.integration.test.ts (3), tests-base.test.ts (1) and roadmap.test.ts (1) after a hook-only change; failures were vitest.child-deadline.ts spawnSync ETIMEDOUT and follow-on undefined results. The tests-base and roadmap failures passed alone in 16s with no code change.","rootCause":"Probable: child git and node processes exceed the vitest child deadline under heavy parallel machine load; the gate's load wait admitted the run after 1200 s while load stayed above its limit. Not confirmed by instrumentation.","remediation":"Raise or scale the child deadline under load, or have the gate keep waiting instead of starting while load exceeds its limit."}
 {"schema":3,"ts":1797601397925,"firstTs":1797598547266,"updates":2,"kind":"failure","key":"workflow-command-tests-child-spawn-etimedout-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["787-show-authoring-rules",".bkit/core/engine/commands/workflow/workflows.test.ts",".bkit/core/engine/commands/workflow/tests-base.test.ts",".bkit/core/engine/commands/workflow/roadmap.test.ts",".bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts","vitest.child-deadline.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"bkit tests changed fails 115 workflow-command tests with child spawnSync ETIMEDOUT when the 1-minute load is 14 to 27","rootCause":"Probable: child git and node processes exceed the vitest child deadline under heavy parallel machine load; the gate's load wait admitted the run after 1200 s while load stayed above its limit. Not confirmed by instrumentation.","remediation":"Raise or scale the child deadline under load, or have the gate keep waiting instead of starting while load exceeds its limit.","description":"In 787-show-authoring-rules group 10, bkit tests changed named workflows.test.ts (110 failed), shared-checkout.integration.test.ts (3), tests-base.test.ts (1) and roadmap.test.ts (1) after a hook-only change; failures were vitest.child-deadline.ts spawnSync ETIMEDOUT and follow-on undefined results. The tests-base and roadmap failures passed alone in 16s with no code change. Re-run on 2026-12-18 at 23:37 AEST, started at 1-minute load 9.34 (12.58 at the end): the same four files passed by name, 368 of 368 tests in 369.5 s, with no code change."}
+{"schema":3,"ts":1797641019502,"firstTs":1797641019502,"updates":1,"kind":"failure","key":"gateguard-parity-cold-start-1s-bound-flakes-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-opus-5-5"},"references":["787-show-authoring-rules",".bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"gateguard-parity test 'bounds rendered cold-start time and complete response size' fails at 1-minute load near 10 and passes on rerun with no code change","rootCause":"Probable: the test's fixed 1000 ms wall-clock bound on each rendered hook's cold start is exceeded when the machine is heavily loaded. Not confirmed by instrumentation.","remediation":"Measure cold start against a load-adjusted or CPU-time bound, or have the test runner wait for lower load before timing.","description":"In 787-show-authoring-rules group 11, after a change to isBkitRepo in .bkit/core/hooks/gateguard-engine.js, the test failed (1 of 386, 4138 ms test duration) with the 1-minute load around 10; rerun by name at load 8.63 passed 386 of 386 with no code change."}
+{"schema":3,"ts":1797644140029,"firstTs":1797644140029,"updates":1,"kind":"failure","key":"tests-test-slop-base-ref-gate-run-exits-5-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-opus-5-5"},"references":["787-show-authoring-rules",".bkit/core/engine/commands/workflow/tests.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"tests.test.ts 'a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins' gets exit code 5 instead of 0 at 1-minute load near 25 and passes alone with no code change","rootCause":"Unknown; probable load-related exit of the nested gate run (exit code 5) at tests.test.ts:243. Not confirmed by instrumentation.","remediation":"Find what exit code 5 means for the nested gate run under load and make the test wait or tolerate it only if that path is a legitimate busy-machine outcome.","description":"In 787-show-authoring-rules group 11, bkit tests changed ran 116 files with load 20 to 30; this one test failed (1 of 7988) after a hook-only change to .bkit/core/hooks/gateguard-engine.js. Rerun by name with -t SLOP_BASE_REF at 1-minute load 8.97 passed."}
