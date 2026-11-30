diff --git a/.agents/context.md b/.agents/context.md
index b7fe49ed3..f00e2f6fc 100644
--- a/.agents/context.md
+++ b/.agents/context.md
@@ -277,7 +277,7 @@ QUERY="${QUERY:-}"
 [ -n "$QUERY" ] \
   || { echo "[context-fetch:tavily] skipped — QUERY unset; substitute error-signature keywords into this block before running it" >&2; exit 0; }
 [ -n "${BKIT_TAVILY_API_KEY:-}" ] \
-  || { echo "[context-fetch:tavily] skipped — BKIT_TAVILY_API_KEY unset. FALLBACK: run this same query with your host's own web tools (Claude WebSearch + WebFetch; Cursor / OpenCode equivalent) and record url + verbatim quote per claim. No such tool available => external signal is UNCHECKED this attempt, NEVER 'no known upstream issue'." >&2; exit 0; }
+  || { echo "[context-fetch:tavily] skipped — BKIT_TAVILY_API_KEY unset. FALLBACK: run this same query with your host's own web tools (Claude WebSearch + WebFetch; Codex, Antigravity, Cursor or OpenCode equivalent) and record url + verbatim quote per claim. No such tool available => external signal is UNCHECKED this attempt, NEVER 'no known upstream issue'." >&2; exit 0; }
 RESP=$(mktemp)
 # include_answer stays false, because a generated summary has no quotable source and cannot
 # satisfy the url + verbatim-quote rule. include_raw_content:true adds the full page text
@@ -308,6 +308,7 @@ rm -f "$RESP"
 # The setup script runs as root, so uv's default $HOME-relative paths land in /root (mode 0700),
 # which the session user cannot read. Pin the tool venv and its bin dir to world-readable paths.
 command -v serena >/dev/null 2>&1 || {
+  command -v uv >/dev/null 2>&1 || { echo "serena unavailable: uv not installed" >&2; exit 1; }
   UV_TOOL_DIR=/opt/uv-tools UV_TOOL_BIN_DIR=/usr/local/bin \
     uv tool install serena-agent==1.7.0 && chmod -R a+rX /opt/uv-tools
 }
diff --git a/.bkit/core/engine/audits/repo/dogfood-templates.test.ts b/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
index a6887c010..7ab6477b8 100644
--- a/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
+++ b/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
@@ -501,8 +501,8 @@ const ADOPTED: Record<string, Entry> = {
       {
         kind: "bkit-only",
         what: ".bkit/core/engine and .bkit/core/hooks are source; dist/ is committed",
-        fill: ".agents/skills/\n.bkit/\n",
-        with: ".agents/skills/\n# bkit repo only: .bkit/core/engine and .bkit/core/hooks are source; the install\n# payload and the committed compiler output stay out.\n.bkit/shared/\n.bkit/templates/\n.bkit/core/.claude/\n.bkit/core/.codex/\n.bkit/core/.cursor/\n.bkit/core/.opencode/\ndist/\n",
+        fill: ".agents/skills/\n.agents/plugins/\n.bkit/\n",
+        with: ".agents/skills/\n.agents/plugins/\n# bkit repo only: .bkit/core/engine and .bkit/core/hooks are source; the install\n# payload and the committed compiler output stay out.\n.bkit/shared/\n.bkit/templates/\n.bkit/core/.agents/\n.bkit/core/.claude/\n.bkit/core/.codex/\n.bkit/core/.cursor/\n.bkit/core/.opencode/\ndist/\n",
       },
     ],
   },
@@ -514,7 +514,7 @@ const ADOPTED: Record<string, Entry> = {
         kind: "bkit-only",
         what: ".bkit/core/engine and .bkit/core/hooks are source",
         fill: '  - ".bkit/**"\n',
-        with: '  # bkit repo only: .bkit/core/engine and .bkit/core/hooks are source; the install payload stays out.\n  - ".bkit/shared/**"\n  - ".bkit/templates/**"\n  - ".bkit/core/.claude/**"\n  - ".bkit/core/.codex/**"\n  - ".bkit/core/.cursor/**"\n  - ".bkit/core/.opencode/**"\n',
+        with: '  # bkit repo only: .bkit/core/engine and .bkit/core/hooks are source; the install payload stays out.\n  - ".bkit/shared/**"\n  - ".bkit/templates/**"\n  - ".bkit/core/.agents/**"\n  - ".bkit/core/.claude/**"\n  - ".bkit/core/.codex/**"\n  - ".bkit/core/.cursor/**"\n  - ".bkit/core/.opencode/**"\n',
       },
       {
         kind: "adapt",
@@ -882,6 +882,9 @@ const ADOPTED: Record<string, Entry> = {
   "scripts/slop/bkit-slop-type-suppression.mjs": identical,
   "scripts/serena/bkit-serena-mcp.sh": identical,
   "scripts/serena/bkit-serena.mcp.json": identical,
+  "scripts/serena/bkit-serena.codex.toml": identical,
+  "scripts/serena/bkit-serena.opencode.json": identical,
+  "scripts/serena/bkit-serena.antigravity.json": identical,
   "scripts/launchd/bkit-launchd-env.sh": identical,
   "scripts/launchd/bkit-launchd.plist": {
     status: "not-adopted",
@@ -1100,4 +1103,42 @@ describe("this repo adopts its own templates", () => {
     expect(unprefixedDisplayNames(template)).toEqual([]);
     expect(unprefixedDisplayNames(copy)).toEqual([]);
   });
+
+  it("adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies", () => {
+    for (const rel of [
+      "scripts/serena/bkit-serena-mcp.sh",
+      "scripts/serena/bkit-serena.mcp.json",
+      "scripts/serena/bkit-serena.codex.toml",
+      "scripts/serena/bkit-serena.opencode.json",
+      "scripts/serena/bkit-serena.antigravity.json",
+    ]) {
+      expect(ADOPTED[rel], rel).toEqual(identical);
+      expect(fs.existsSync(path.join(repo, rel)), rel).toBe(true);
+      expect(fs.existsSync(path.join(templatesRoot, rel)), rel).toBe(true);
+      expect(fs.readFileSync(path.join(repo, rel), "utf-8"), rel).toBe(
+        fs.readFileSync(path.join(templatesRoot, rel), "utf-8"),
+      );
+    }
+
+    const serena = parseYamlText(
+      fs.readFileSync(path.join(repo, ".serena/project.yml"), "utf-8"),
+    ) as { ignored_paths: string[] };
+    expect(serena.ignored_paths).toEqual(
+      expect.arrayContaining([".codex/**", ".agents/plugins/**", ".bkit/core/.agents/**"]),
+    );
+
+    const graphifyLines = fs
+      .readFileSync(path.join(repo, ".graphifyignore"), "utf-8")
+      .split("\n")
+      .map((line) => line.trim());
+    expect(graphifyLines).toEqual(
+      expect.arrayContaining([".agents/plugins/", ".bkit/core/.agents/"]),
+    );
+
+    const vale = fs.readFileSync(path.join(repo, ".vale.ini"), "utf-8");
+    expect(vale).toContain("[**/.agents/plugins/**/skills/**/*.md]");
+
+    const renovate = fs.readFileSync(path.join(repo, ".github/renovate.json5"), "utf-8");
+    expect(renovate).toMatch(/ignorePaths:\s*\[[\s\S]*?"\.agents\/plugins\/bkit\/\*\*"/);
+  });
 });
diff --git a/.bkit/core/engine/audits/templates/context-templates.test.ts b/.bkit/core/engine/audits/templates/context-templates.test.ts
index 575f57480..a9297ea98 100644
--- a/.bkit/core/engine/audits/templates/context-templates.test.ts
+++ b/.bkit/core/engine/audits/templates/context-templates.test.ts
@@ -64,6 +64,10 @@ function parseBlocks(text: string): { blocks: Block[]; unbalanced: string[] } {
 const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-context-tpl-"));
 afterAll(() => fs.rmSync(scratch, { recursive: true, force: true }));
 
+function findBlock(text: string, kind: Block["kind"], name: string): Block | undefined {
+  return parseBlocks(text).blocks.find((b) => b.kind === kind && b.name === name);
+}
+
 describe(".bkit/templates/context/", () => {
   it("ships the provider set", () => {
     expect(files).toEqual(
@@ -247,4 +251,110 @@ describe(".bkit/templates/context/", () => {
       );
     }
   });
+
+  it("bkit-serena.md provision block fails cleanly with an unavailable message when uv is absent", () => {
+    const serenaDoc = fs.readFileSync(path.join(CONTEXT_DIR, "bkit-serena.md"), "utf-8");
+    const block = findBlock(serenaDoc, "provision", "serena");
+    expect(block).toBeDefined();
+
+    const home = fs.mkdtempSync(path.join(scratch, "serena-no-uv-"));
+    const emptyBin = fs.mkdtempSync(path.join(scratch, "empty-bin-"));
+    const script = path.join(home, "provision-serena.sh");
+    fs.writeFileSync(script, `${block!.body}\n`, "utf-8");
+
+    const r = spawnSync("/bin/bash", [script], {
+      cwd: home,
+      encoding: "utf-8",
+      timeout: 10_000,
+      env: {
+        PATH: emptyBin,
+        HOME: home,
+      },
+    });
+    expect(r.status).toBe(1);
+    expect(r.stderr).toContain("serena unavailable: uv not installed");
+    expect(r.stdout).toBe("");
+
+    const serenaOnlyBin = fs.mkdtempSync(path.join(scratch, "serena-only-bin-"));
+    fs.writeFileSync(path.join(serenaOnlyBin, "serena"), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
+    const guarded = spawnSync("/bin/bash", [script], {
+      cwd: home,
+      encoding: "utf-8",
+      timeout: 10_000,
+      env: {
+        PATH: serenaOnlyBin,
+        HOME: home,
+      },
+    });
+    expect(guarded.status, guarded.stderr).toBe(0);
+  });
+
+  it("bkit-tavily.md fallback names every host family's web tools", () => {
+    const tavilyDoc = fs.readFileSync(path.join(CONTEXT_DIR, "bkit-tavily.md"), "utf-8");
+    const prose = tavilyDoc.slice(0, tavilyDoc.indexOf("<!-- context-fetch:start"));
+    const block = findBlock(tavilyDoc, "start", "tavily");
+    expect(block).toBeDefined();
+
+    const home = fs.mkdtempSync(path.join(scratch, "tavily-fallback-"));
+    const script = path.join(home, "fetch-tavily.sh");
+    fs.writeFileSync(script, `${block!.body}\n`, "utf-8");
+
+    const r = spawnSync("/bin/bash", [script], {
+      cwd: home,
+      encoding: "utf-8",
+      timeout: 10_000,
+      env: {
+        PATH: SAFE_PATH,
+        HOME: home,
+        QUERY: "upstream library error signature",
+      },
+    });
+    expect(r.status, r.stderr).toBe(0);
+    expect(r.stdout).toBe("");
+    expect(r.stderr).toContain("[context-fetch:tavily] skipped — BKIT_TAVILY_API_KEY unset.");
+
+    for (const host of ["Claude", "Codex", "Antigravity", "Cursor", "OpenCode"]) {
+      const pattern = new RegExp(`\\b${host}\\b`, "i");
+      expect(prose, `prose missing ${host}`).toMatch(pattern);
+      expect(r.stderr, `stderr fallback missing ${host}`).toMatch(pattern);
+    }
+  });
+
+  it("live .agents/context.md serena and tavily blocks stay synced with the updated templates", () => {
+    const liveDoc = fs.readFileSync(path.join(getPkgRoot(), ".agents", "context.md"), "utf-8");
+    const consumerSection = liveDoc.slice(liveDoc.indexOf("<!-- bkit:end -->"));
+    const serenaTpl = fs.readFileSync(path.join(CONTEXT_DIR, "bkit-serena.md"), "utf-8");
+    const tavilyTpl = fs.readFileSync(path.join(CONTEXT_DIR, "bkit-tavily.md"), "utf-8");
+
+    const liveSerena = findBlock(consumerSection, "provision", "serena");
+    const tplSerena = findBlock(serenaTpl, "provision", "serena");
+    const liveTavily = findBlock(consumerSection, "start", "tavily");
+    const tplTavily = findBlock(tavilyTpl, "start", "tavily");
+
+    expect(liveSerena?.body).toBe(tplSerena?.body);
+    expect(liveTavily?.body).toBe(tplTavily?.body);
+
+    const home = fs.mkdtempSync(path.join(scratch, "live-serena-no-uv-"));
+    const emptyBin = fs.mkdtempSync(path.join(scratch, "live-empty-bin-"));
+    const script = path.join(home, "live-provision-serena.sh");
+    fs.writeFileSync(script, `${liveSerena!.body}\n`, "utf-8");
+
+    const serenaRun = spawnSync("/bin/bash", [script], {
+      cwd: home,
+      encoding: "utf-8",
+      timeout: 10_000,
+      env: {
+        PATH: emptyBin,
+        HOME: home,
+      },
+    });
+    expect(serenaRun.status).toBe(1);
+    expect(serenaRun.stderr).toContain("serena unavailable: uv not installed");
+
+    for (const host of ["Claude", "Codex", "Antigravity", "Cursor", "OpenCode"]) {
+      expect(liveTavily!.body, `live tavily block missing ${host}`).toMatch(
+        new RegExp(`\\b${host}\\b`, "i"),
+      );
+    }
+  });
 });
diff --git a/.bkit/core/engine/audits/templates/mcp-toolsets.test.ts b/.bkit/core/engine/audits/templates/mcp-toolsets.test.ts
index 78585e740..0f85fdbbe 100644
--- a/.bkit/core/engine/audits/templates/mcp-toolsets.test.ts
+++ b/.bkit/core/engine/audits/templates/mcp-toolsets.test.ts
@@ -8,8 +8,15 @@
 // and `jira` blocks the raw template carries.
 
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
-import { describe, expect, it } from "vitest";
+import { afterAll, afterEach, describe, expect, it, vi } from "vitest";
+import {
+  codexUnapprovedMcpServers,
+  listAntigravityGlobalMcpServers,
+  listMcpServers,
+  missingMcpHosts,
+} from "../../checks/tips/detect.js";
 import { buildMcpJson } from "../../install/modules/claude.js";
 import { getPkgRoot } from "../../shared/package-roots.js";
 
@@ -133,3 +140,103 @@ describe("antigravity github MCP setup docs", () => {
     expect(mirrorSection).toBe(coreSection);
   });
 });
+
+describe("multi-host repository MCP parity", () => {
+  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-mcp-parity-"));
+  afterEach(() => vi.unstubAllEnvs());
+  afterAll(() => fs.rmSync(scratch, { recursive: true, force: true }));
+
+  it("live .codex/config.toml and shipped Serena snippets round-trip cleanly through listMcpServers, missingMcpHosts and codexUnapprovedMcpServers", () => {
+    const codexToml = fs.readFileSync(path.join(pkgRoot, ".codex", "config.toml"), "utf-8");
+    expect(codexUnapprovedMcpServers(pkgRoot)).toEqual([]);
+    expect(codexToml).toContain("$HOME/.local/bin/serena");
+    expect(codexToml).toContain("/usr/local/bin/serena");
+    expect(codexToml).toMatch(/X-MCP-Toolsets[\s\S]*actions/);
+
+    const repoServers = listMcpServers(pkgRoot);
+    expect(repoServers).toEqual(
+      expect.arrayContaining([
+        { file: ".codex/config.toml", name: "serena", url: null },
+        {
+          file: ".codex/config.toml",
+          name: "github",
+          url: "https://api.githubcopilot.com/mcp/",
+        },
+      ]),
+    );
+
+    const antigravitySnippet = path.join(
+      pkgRoot,
+      "scripts",
+      "serena",
+      "bkit-serena.antigravity.json",
+    );
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", antigravitySnippet);
+    expect(listAntigravityGlobalMcpServers()).toEqual([
+      { file: antigravitySnippet, name: "serena", url: null },
+    ]);
+    expect(missingMcpHosts(pkgRoot, "serena")).toEqual([]);
+
+    const consumer = fs.mkdtempSync(path.join(scratch, "consumer-"));
+    fs.mkdirSync(path.join(consumer, ".claude", "agents"), { recursive: true });
+    fs.mkdirSync(path.join(consumer, ".codex", "agents"), { recursive: true });
+    fs.mkdirSync(path.join(consumer, ".opencode", "agents"), { recursive: true });
+    fs.mkdirSync(path.join(consumer, ".agents", "plugins", "bkit"), { recursive: true });
+    fs.writeFileSync(
+      path.join(consumer, ".agents", "plugins", "bkit", "plugin.json"),
+      '{"name":"bkit"}\n',
+      "utf-8",
+    );
+    fs.writeFileSync(
+      path.join(consumer, ".agents", "context.md"),
+      "<!-- bkit:start -->\n<!-- bkit:end -->\n<!-- mcp-servers:start -->\nserena\n<!-- mcp-servers:end -->\n",
+      "utf-8",
+    );
+    fs.copyFileSync(
+      path.join(pkgRoot, "scripts", "serena", "bkit-serena.mcp.json"),
+      path.join(consumer, ".mcp.json"),
+    );
+    fs.copyFileSync(
+      path.join(pkgRoot, "scripts", "serena", "bkit-serena.codex.toml"),
+      path.join(consumer, ".codex", "config.toml"),
+    );
+    fs.copyFileSync(
+      path.join(pkgRoot, "scripts", "serena", "bkit-serena.opencode.json"),
+      path.join(consumer, ".opencode", "opencode.json"),
+    );
+
+    expect(listMcpServers(consumer)).toEqual([
+      { file: ".mcp.json", name: "serena", url: null },
+      { file: ".opencode/opencode.json", name: "serena", url: null },
+      { file: ".codex/config.toml", name: "serena", url: null },
+    ]);
+    expect(missingMcpHosts(consumer, "serena")).toEqual([]);
+    expect(codexUnapprovedMcpServers(consumer)).toEqual([]);
+  });
+
+  it("live .opencode/opencode.json mcp.serena matches the bkit-serena.opencode.json fallback command", () => {
+    const rawLive = fs.readFileSync(path.join(pkgRoot, ".opencode", "opencode.json"), "utf-8");
+    const live = JSON.parse(rawLive) as {
+      mcp: {
+        github: { headers: Record<string, string> };
+        serena: { type: string; command: string[] };
+      };
+    };
+
+    expect(live.mcp.serena.type).toBe("local");
+    expect(live.mcp.serena.command[0]).toBe("/bin/bash");
+    expect(live.mcp.serena.command[1]).toBe("-c");
+    expect(live.mcp.serena.command.join(" ")).toContain("$HOME/.local/bin/serena");
+    expect(live.mcp.serena.command.join(" ")).toContain("/usr/local/bin/serena");
+    expect(rawLive).toBe(`${JSON.stringify(JSON.parse(rawLive), null, 2)}\n`);
+    expect(live.mcp.github.headers["X-MCP-Toolsets"]?.split(",")).toContain("actions");
+
+    const snippet = JSON.parse(
+      fs.readFileSync(
+        path.join(pkgRoot, ".bkit", "templates", "scripts", "serena", "bkit-serena.opencode.json"),
+        "utf-8",
+      ),
+    ) as { mcp: { serena: { type: string; command: string[] } } };
+    expect(live.mcp.serena).toEqual(snippet.mcp.serena);
+  });
+});
diff --git a/.bkit/core/engine/audits/templates/templates-content.test.ts b/.bkit/core/engine/audits/templates/templates-content.test.ts
index 736f1d996..823e41197 100644
--- a/.bkit/core/engine/audits/templates/templates-content.test.ts
+++ b/.bkit/core/engine/audits/templates/templates-content.test.ts
@@ -3,10 +3,12 @@
 // Sibling of audits/templates/templates.test.ts which enforces marker PRESENCE; this file
 // enforces template CONTENT (renovate baseBranchPatterns, etc.).
 
+import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 import * as prettier from "prettier";
-import { describe, expect, it } from "vitest";
+import { afterAll, describe, expect, it } from "vitest";
 import { parse as parseYamlText } from "yaml";
 import { listFilesRecursive } from "../../install/template-copies";
 import { BKIT_GATE_SCRIPTS } from "../../install/manifest";
@@ -887,3 +889,307 @@ describe(".bkit/templates.md gate tool scripts (consumers copy and run them)", (
     expect(chainedScriptsMissingFrom(scripts)).toEqual([]);
   });
 });
+
+function stripTomlLineComment(line: string): string {
+  let quote: '"' | "'" | null = null;
+  for (let i = 0; i < line.length; i++) {
+    const ch = line[i]!;
+    if (quote === '"') {
+      if (ch === "\\") {
+        i++;
+        continue;
+      }
+      if (ch === '"') quote = null;
+    } else if (quote === "'") {
+      if (ch === "'") quote = null;
+    } else if (ch === '"' || ch === "'") {
+      quote = ch;
+    } else if (ch === "#") {
+      return line.slice(0, i);
+    }
+  }
+  return line;
+}
+
+function parseTomlStringArray(rawArrayBody: string): string[] {
+  const items: string[] = [];
+  let i = 0;
+  while (i < rawArrayBody.length) {
+    const ch = rawArrayBody[i]!;
+    if (ch === "'" || ch === '"') {
+      const quote = ch;
+      let j = i + 1;
+      let buf = "";
+      while (j < rawArrayBody.length) {
+        const c = rawArrayBody[j]!;
+        if (quote === '"' && c === "\\") {
+          const next = rawArrayBody[j + 1] ?? "";
+          buf += next === "n" ? "\n" : next === "t" ? "\t" : next;
+          j += 2;
+          continue;
+        }
+        if (c === quote) break;
+        buf += c;
+        j++;
+      }
+      items.push(buf);
+      i = j + 1;
+      continue;
+    }
+    i++;
+  }
+  return items;
+}
+
+function parseCodexSerenaSnippet(toml: string): {
+  hasTable: boolean;
+  command: string | null;
+  args: string[];
+  approvalMode: string | null;
+} {
+  const cleaned = toml.split(/\r?\n/).map(stripTomlLineComment).join("\n");
+  const hasTable = /^\s*\[mcp_servers\.serena\]\s*$/m.test(cleaned);
+  const cmdMatch = /^\s*command\s*=\s*(?:"([^"]*)"|'([^']*)')\s*$/m.exec(cleaned);
+  const command = cmdMatch ? (cmdMatch[1] ?? cmdMatch[2] ?? null) : null;
+  const approvalMatch = /^\s*default_tools_approval_mode\s*=\s*(?:"([^"]*)"|'([^']*)')\s*$/m.exec(
+    cleaned,
+  );
+  const approvalMode = approvalMatch ? (approvalMatch[1] ?? approvalMatch[2] ?? null) : null;
+  const argsStart = cleaned.search(/^\s*args\s*=\s*\[/m);
+  if (argsStart === -1) return { hasTable, command, args: [], approvalMode };
+  const openBracket = cleaned.indexOf("[", argsStart);
+  let quote: '"' | "'" | null = null;
+  let closeBracket = -1;
+  for (let i = openBracket + 1; i < cleaned.length; i++) {
+    const ch = cleaned[i]!;
+    if (quote === '"') {
+      if (ch === "\\") {
+        i++;
+        continue;
+      }
+      if (ch === '"') quote = null;
+    } else if (quote === "'") {
+      if (ch === "'") quote = null;
+    } else if (ch === '"' || ch === "'") {
+      quote = ch;
+    } else if (ch === "]") {
+      closeBracket = i;
+      break;
+    }
+  }
+  const args =
+    closeBracket === -1 ? [] : parseTomlStringArray(cleaned.slice(openBracket + 1, closeBracket));
+  return { hasTable, command, args, approvalMode };
+}
+
+function valeSectionBody(ini: string, header: string): string {
+  const idx = ini.indexOf(header);
+  if (idx === -1) return "";
+  const after = ini.slice(idx + header.length);
+  const next = after.search(/\n\[/);
+  return next === -1 ? after : after.slice(0, next);
+}
+
+describe("multi-host Serena and harness ignore templates", () => {
+  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-serena-tpl-"));
+  afterAll(() => fs.rmSync(scratch, { recursive: true, force: true }));
+
+  it("ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary", () => {
+    const serenaDir = path.resolve(".bkit/templates/scripts/serena");
+    const claudePath = path.join(serenaDir, "bkit-serena.mcp.json");
+    const codexPath = path.join(serenaDir, "bkit-serena.codex.toml");
+    const opencodePath = path.join(serenaDir, "bkit-serena.opencode.json");
+    const antigravityPath = path.join(serenaDir, "bkit-serena.antigravity.json");
+    const wrapperPath = path.join(serenaDir, "bkit-serena-mcp.sh");
+
+    expect(fs.existsSync(claudePath)).toBe(true);
+    expect(fs.existsSync(codexPath)).toBe(true);
+    expect(fs.existsSync(opencodePath)).toBe(true);
+    expect(fs.existsSync(antigravityPath)).toBe(true);
+    expect(fs.existsSync(wrapperPath)).toBe(true);
+
+    const claude = JSON.parse(fs.readFileSync(claudePath, "utf-8")) as {
+      mcpServers: { serena: { type: string; command: string; args: string[] } };
+    };
+    expect(claude.mcpServers.serena).toEqual({
+      type: "stdio",
+      command: "${CLAUDE_PROJECT_DIR:-.}/scripts/serena/bkit-serena-mcp.sh",
+      args: ["start-mcp-server", "--context", "claude-code", "--project-from-cwd"],
+    });
+
+    const codexRaw = fs.readFileSync(codexPath, "utf-8");
+    expect(codexRaw).toMatch(/^#.*Example/m);
+    expect(codexRaw).toMatch(/bkit install does not write this file/);
+    const codex = parseCodexSerenaSnippet(codexRaw);
+    expect(codex.hasTable).toBe(true);
+    expect(codex.command).toBe("/bin/bash");
+    expect(codex.args[0]).toBe("-c");
+    expect(codex.approvalMode).toBe("approve");
+    expect(codex.args.join(" ")).toContain("$HOME/.local/bin/serena");
+    expect(codex.args.join(" ")).toContain("/usr/local/bin/serena");
+    expect(codex.args.join(" ")).toContain("serena");
+
+    const opencode = JSON.parse(fs.readFileSync(opencodePath, "utf-8")) as {
+      mcp: { serena: { type: string; command: string[] } };
+    };
+    expect(opencode.mcp.serena.type).toBe("local");
+    expect(opencode.mcp.serena.command[0]).toBe("/bin/bash");
+    expect(opencode.mcp.serena.command[1]).toBe("-c");
+    expect(opencode.mcp.serena.command.join(" ")).toContain("$HOME/.local/bin/serena");
+    expect(opencode.mcp.serena.command.join(" ")).toContain("/usr/local/bin/serena");
+
+    const antigravityRaw = fs.readFileSync(antigravityPath, "utf-8");
+    expect(antigravityRaw).not.toContain("CLAUDE_PROJECT_DIR");
+    const antigravity = JSON.parse(antigravityRaw) as {
+      mcpServers: { serena: { command: string; args: string[] } };
+    };
+    expect(antigravity.mcpServers.serena.command).toBe("/bin/bash");
+    expect(antigravity.mcpServers.serena.args[0]).toBe("-c");
+    expect(antigravity.mcpServers.serena.args.join(" ")).toContain("$HOME/.local/bin/serena");
+    expect(antigravity.mcpServers.serena.args.join(" ")).toContain("/usr/local/bin/serena");
+
+    const homeDir = fs.mkdtempSync(path.join(scratch, "home-"));
+    const stubBinDir = path.join(homeDir, ".local", "bin");
+    fs.mkdirSync(stubBinDir, { recursive: true });
+    const stubSerena = path.join(stubBinDir, "serena");
+    fs.writeFileSync(stubSerena, '#!/bin/sh\nprintf "%s\\n" "$0" "$@"\n', { mode: 0o755 });
+
+    const restrictedEnv = { HOME: homeDir, PATH: "/usr/bin:/bin" };
+
+    const claudeRun = spawnSync("/bin/bash", [wrapperPath, ...claude.mcpServers.serena.args], {
+      cwd: homeDir,
+      encoding: "utf-8",
+      env: restrictedEnv,
+    });
+    expect(claudeRun.status, claudeRun.stderr).toBe(0);
+    expect(claudeRun.stdout.trim().split("\n")).toEqual([
+      stubSerena,
+      "start-mcp-server",
+      "--context",
+      "claude-code",
+      "--project-from-cwd",
+    ]);
+
+    const codexRun = spawnSync(codex.command!, codex.args, {
+      cwd: homeDir,
+      encoding: "utf-8",
+      env: restrictedEnv,
+    });
+    expect(codexRun.status, codexRun.stderr).toBe(0);
+    expect(codexRun.stdout.trim().split("\n")).toEqual([
+      stubSerena,
+      "start-mcp-server",
+      "--context",
+      "codex",
+      "--project-from-cwd",
+    ]);
+
+    const opencodeRun = spawnSync(
+      opencode.mcp.serena.command[0]!,
+      opencode.mcp.serena.command.slice(1),
+      {
+        cwd: homeDir,
+        encoding: "utf-8",
+        env: restrictedEnv,
+      },
+    );
+    expect(opencodeRun.status, opencodeRun.stderr).toBe(0);
+    expect(opencodeRun.stdout.trim().split("\n")).toEqual([
+      stubSerena,
+      "start-mcp-server",
+      "--context",
+      "ide",
+      "--project-from-cwd",
+    ]);
+
+    const antigravityRun = spawnSync(
+      antigravity.mcpServers.serena.command,
+      antigravity.mcpServers.serena.args,
+      {
+        cwd: homeDir,
+        encoding: "utf-8",
+        env: restrictedEnv,
+      },
+    );
+    expect(antigravityRun.status, antigravityRun.stderr).toBe(0);
+    expect(antigravityRun.stdout.trim().split("\n")).toEqual([
+      stubSerena,
+      "start-mcp-server",
+      "--context",
+      "ide",
+      "--project-from-cwd",
+    ]);
+  });
+
+  it("excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates", () => {
+    const serena = parseYamlText(
+      fs.readFileSync(path.resolve(".bkit/templates/.serena/project.yml"), "utf-8"),
+    ) as { ignored_paths: string[] };
+    expect(serena.ignored_paths).toEqual(
+      expect.arrayContaining([
+        ".claude/**",
+        ".codex/**",
+        ".cursor/**",
+        ".opencode/**",
+        ".bkit/**",
+        ".agents/skills/**",
+        ".agents/plugins/**",
+      ]),
+    );
+
+    const graphifyLines = fs
+      .readFileSync(path.resolve(".bkit/templates/.graphifyignore"), "utf-8")
+      .split("\n")
+      .map((line) => line.trim());
+    expect(graphifyLines).toEqual(
+      expect.arrayContaining([
+        ".agents/skills/",
+        ".agents/plugins/",
+        ".bkit/",
+        ".claude/",
+        ".codex/",
+        ".cursor/",
+        ".opencode/",
+        ".serena/",
+      ]),
+    );
+
+    const vale = fs.readFileSync(path.resolve(".bkit/templates/.vale.ini"), "utf-8");
+    expect(vale).toContain("[**/.agents/plugins/**/skills/**/*.md]");
+    const pluginSkillsSection = valeSectionBody(vale, "[**/.agents/plugins/**/skills/**/*.md]");
+    expect(pluginSkillsSection).toContain("Bkit.LLMSlop = NO");
+    expect(pluginSkillsSection).toContain("Bkit.Hedging = NO");
+    expect(pluginSkillsSection).toContain("Bkit.Filler = NO");
+    expect(pluginSkillsSection).toContain("Bkit.Verbose = NO");
+
+    const renovate = fs.readFileSync(CONSUMER_RENOVATE_TEMPLATE, "utf-8");
+    expect(renovate).toMatch(/ignorePaths:\s*\[[\s\S]*?"\.bkit\/templates\/\*\*"/);
+    expect(renovate).toMatch(/ignorePaths:\s*\[[\s\S]*?"\.agents\/skills\/\*\*"/);
+    expect(renovate).toMatch(/ignorePaths:\s*\[[\s\S]*?"\.agents\/plugins\/bkit\/\*\*"/);
+  });
+
+  it("names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh", () => {
+    const envExample = fs.readFileSync(
+      path.resolve(".bkit/templates/scripts/launchd/bkit-launchd.env.example"),
+      "utf-8",
+    );
+    expect(envExample).toMatch(/Claude desktop/i);
+    expect(envExample).toMatch(/\bCodex\b/i);
+    expect(envExample).toMatch(/\bAntigravity\b/i);
+    expect(envExample).toMatch(/opencode desktop/i);
+    expect(envExample).toMatch(/\bCursor\b/i);
+
+    const serenaSh = fs.readFileSync(
+      path.resolve(".bkit/templates/scripts/serena/bkit-serena-mcp.sh"),
+      "utf-8",
+    );
+    expect(serenaSh).not.toContain("Adapt app roots");
+    expect(serenaSh).toMatch(/\bClaude\b/i);
+    expect(serenaSh).toMatch(/\bCodex\b/i);
+    expect(serenaSh).toMatch(/\bOpenCode\b/i);
+    expect(serenaSh).toMatch(/\bAntigravity\b/i);
+    expect(serenaSh).toContain("codex.toml");
+    expect(serenaSh).toContain("opencode.json");
+    expect(serenaSh).toContain("antigravity.json");
+  });
+});
diff --git a/.bkit/templates/.github/renovate.json5 b/.bkit/templates/.github/renovate.json5
index 5712cfb31..fbf7c87c0 100644
--- a/.bkit/templates/.github/renovate.json5
+++ b/.bkit/templates/.github/renovate.json5
@@ -93,8 +93,9 @@
   // (pulled in by `config:best-practices`), so that preset's entries are repeated
   // here. `docs/plans/**` holds archived plans and spike code, never live
   // dependencies. `**/tests/**` and `**/__fixtures__/**` hold fixture manifests.
-  // `.bkit/templates/**` and `.agents/skills/**` are bkit-owned and stay out of
-  // the scan. To keep Renovate off a file entirely, list it here:
+  // `.bkit/templates/**`, `.agents/skills/**` and `.agents/plugins/bkit/**` are
+  // bkit-owned and stay out of the scan. To keep Renovate off a file entirely,
+  // list it here:
   // a packageRule `enabled: false` suppresses version bumps, but the github-actions
   // manager still scans the file and applies tag->SHA pinDigests. Workflows you
   // copied from `.bkit/templates/` (bkit-ci.yml, bkit-cloud.yml, bkit-renovate.yml,
@@ -114,6 +115,7 @@
     "docs/plans/**",
     ".bkit/templates/**",
     ".agents/skills/**",
+    ".agents/plugins/bkit/**",
   ],
 
   // Caps on open and hourly PRs.
diff --git a/.bkit/templates/.graphifyignore b/.bkit/templates/.graphifyignore
index 7f846c639..6b21c9296 100644
--- a/.bkit/templates/.graphifyignore
+++ b/.bkit/templates/.graphifyignore
@@ -71,6 +71,7 @@
 # .serena/ self-ignores only its cache and project.local.yml, so the rest of it
 # is visible to graphify; it is another agent's working state either way.
 .agents/skills/
+.agents/plugins/
 .bkit/
 .claude/
 .codex/
diff --git a/.bkit/templates/.serena/project.yml b/.bkit/templates/.serena/project.yml
index e7e09ad41..30f253beb 100644
--- a/.bkit/templates/.serena/project.yml
+++ b/.bkit/templates/.serena/project.yml
@@ -142,10 +142,12 @@ ignored_paths:
   # language server reaches first: `serena project health-check` picked
   # alreadyWarned() out of gateguard as the repo's sample symbol.
   - ".claude/**"
+  - ".codex/**"
   - ".cursor/**"
   - ".opencode/**"
   - ".bkit/**"
   - ".agents/skills/**"
+  - ".agents/plugins/**"
   # Committed compiler output that duplicates TypeScript source. Drop the
   # line if this repo has none.
   - "apps/mobile/dist-plugins/**"
diff --git a/.bkit/templates/.vale.ini b/.bkit/templates/.vale.ini
index 5f5005f60..38c2aa09d 100644
--- a/.bkit/templates/.vale.ini
+++ b/.bkit/templates/.vale.ini
@@ -15,6 +15,12 @@ Bkit.Hedging = NO
 Bkit.Filler = NO
 Bkit.Verbose = NO
 
+[**/.agents/plugins/**/skills/**/*.md]
+Bkit.LLMSlop = NO
+Bkit.Hedging = NO
+Bkit.Filler = NO
+Bkit.Verbose = NO
+
 [**/.claude/skills/**/*.md]
 Bkit.LLMSlop = NO
 Bkit.Hedging = NO
diff --git a/.bkit/templates/context/bkit-serena.md b/.bkit/templates/context/bkit-serena.md
index 8dfdbd371..82c62a3c6 100644
--- a/.bkit/templates/context/bkit-serena.md
+++ b/.bkit/templates/context/bkit-serena.md
@@ -3,10 +3,10 @@
 
 # Serena — MCP server in cloud sessions
 
-Fits: repos that wire the Serena MCP server (`.bkit/templates.md` § Serena). This template has no fetch block. A provision block on its own installs the `serena` binary in Claude cloud sessions, so the MCP server starts there too, and the `mcp-servers` entry lets every host run its tools without a prompt.
+Fits: repos that wire the Serena MCP server (`.bkit/templates.md` § Serena). This template has no fetch block. A provision block on its own installs the `serena` binary in cloud sessions (Claude, Cursor and Codex cloud setup scripts), so the MCP server starts there too. The `mcp-servers` entry grants tool permissions for Claude, Cursor CLI and OpenCode; pair it with `default_tools_approval_mode = "approve"` on `[mcp_servers.serena]` in `.codex/config.toml` for Codex and UI Permission Grants for Antigravity.
 
 - Secret: none.
-- CLI: `uv`, which is pre-installed on the Claude cloud image. The setup script runs as root, so the block pins uv's tool venv and bin dir to world-readable paths. Under root's `$HOME` (mode 0700), the session user could not run the binary.
+- CLI: `uv`, which is pre-installed on the Claude cloud image. When `uv` is absent on another cloud image, the block prints `serena unavailable: uv not installed` to stderr and exits 1 so setup records the gap in `.bkit/.unavailable`. The setup script runs as root, so the block pins uv's tool venv and bin dir to world-readable paths. Under root's `$HOME` (mode 0700), the session user could not run the binary.
 - Pin: replace `serena-agent==1.7.0` with the version you run locally, and bump it deliberately.
 - Domains: none to declare, because PyPI comes with the cloud allowlist's default package-manager list.
 
@@ -20,6 +20,7 @@ Copy the blocks below into `.agents/context.md`, below `<!-- bkit:end -->`.
 # The setup script runs as root, so uv's default $HOME-relative paths land in /root (mode 0700),
 # which the session user cannot read. Pin the tool venv and its bin dir to world-readable paths.
 command -v serena >/dev/null 2>&1 || {
+  command -v uv >/dev/null 2>&1 || { echo "serena unavailable: uv not installed" >&2; exit 1; }
   UV_TOOL_DIR=/opt/uv-tools UV_TOOL_BIN_DIR=/usr/local/bin \
     uv tool install serena-agent==1.7.0 && chmod -R a+rX /opt/uv-tools
 }
diff --git a/.bkit/templates/context/bkit-tavily.md b/.bkit/templates/context/bkit-tavily.md
index 93a16a1bb..8a5d409cb 100644
--- a/.bkit/templates/context/bkit-tavily.md
+++ b/.bkit/templates/context/bkit-tavily.md
@@ -11,7 +11,7 @@ Fits: any repo. The `context=web` block runs a web search for known upstream cau
 - Non-secret: `QUERY`. `/bkit-debug` substitutes 3-6 external terms from the error signature on each attempt.
 - CLI: none (`curl` and `jq`), so there is no provision block.
 - Domains: none beyond bkit's derived set (`tavily.com`).
-- When the block skips itself, it names a fallback: the host's own web tools (Claude WebSearch and WebFetch).
+- When the block skips itself, it names a fallback: the host's own web tools across Claude, Codex, Antigravity, Cursor and OpenCode.
 - **If** no fallback is available → the external signal is unchecked. It never means "no known upstream issue".
 
 Copy the block below into `.agents/context.md`, below `<!-- bkit:end -->`.
@@ -28,7 +28,7 @@ QUERY="${QUERY:-}"
 [ -n "$QUERY" ] \
   || { echo "[context-fetch:tavily] skipped — QUERY unset; substitute error-signature keywords into this block before running it" >&2; exit 0; }
 [ -n "${BKIT_TAVILY_API_KEY:-}" ] \
-  || { echo "[context-fetch:tavily] skipped — BKIT_TAVILY_API_KEY unset. FALLBACK: run this same query with your host's own web tools (Claude WebSearch + WebFetch; Cursor / OpenCode equivalent) and record url + verbatim quote per claim. No such tool available => external signal is UNCHECKED this attempt, NEVER 'no known upstream issue'." >&2; exit 0; }
+  || { echo "[context-fetch:tavily] skipped — BKIT_TAVILY_API_KEY unset. FALLBACK: run this same query with your host's own web tools (Claude WebSearch + WebFetch; Codex, Antigravity, Cursor or OpenCode equivalent) and record url + verbatim quote per claim. No such tool available => external signal is UNCHECKED this attempt, NEVER 'no known upstream issue'." >&2; exit 0; }
 RESP=$(mktemp)
 # include_answer stays false, because a generated summary has no quotable source and cannot
 # satisfy the url + verbatim-quote rule. include_raw_content:true adds the full page text
diff --git a/.bkit/templates/scripts/launchd/bkit-launchd.env.example b/.bkit/templates/scripts/launchd/bkit-launchd.env.example
index c37926752..1bd2e0921 100644
--- a/.bkit/templates/scripts/launchd/bkit-launchd.env.example
+++ b/.bkit/templates/scripts/launchd/bkit-launchd.env.example
@@ -1,7 +1,7 @@
 # Example. Copy into ~/.config/bkit/launchd.env and own it.
 # bkit install does not write this file and does not overwrite a copy.
 #
-# Machine-local tokens for GUI apps (opencode desktop, Cursor) launched via Dock/Spotlight.
+# Machine-local tokens for GUI apps (Claude desktop, Codex, Antigravity, OpenCode desktop, Cursor) launched via Dock/Spotlight.
 # Restrict permissions: chmod 600 ~/.config/bkit/launchd.env
 #
 # Format: KEY=VALUE (or export KEY="VALUE")
diff --git a/.bkit/templates/scripts/serena/bkit-serena-mcp.sh b/.bkit/templates/scripts/serena/bkit-serena-mcp.sh
index f55f66802..769c06066 100755
--- a/.bkit/templates/scripts/serena/bkit-serena-mcp.sh
+++ b/.bkit/templates/scripts/serena/bkit-serena-mcp.sh
@@ -1,19 +1,20 @@
 #!/usr/bin/env bash
 # Example. Copy into the repo and own it.
 # bkit install does not write this file and does not overwrite a copy.
-# Adapt app roots, the workspace package scope, and the rules JSON to this repo.
 # Locates the serena binary without relying on an inherited PATH.
 #
-# .mcp.json invokes this instead of a bare `serena` because macOS apps
-# launched from the Dock/Finder run under launchd, which does not inherit
-# login-shell PATH — `~/.local/bin` (local's uv-tool-install target) is
-# invisible there (.bkit/templates.md § Serena;
-# .bkit/providers.md § macOS GUI-isolation covers the same root cause for
-# Cursor/opencode). Checked in the order each environment actually
-# installs it: local (uv tool install default) first, then cloud
-# (.agents/context.md's `context-fetch:provision serena` — root-run setup
-# script, world-readable override), then PATH as a last resort for any
-# other install location.
+# Claude (`.mcp.json`, via `bkit-serena.mcp.json`) invokes this wrapper, while
+# Codex (`bkit-serena.codex.toml`), OpenCode (`bkit-serena.opencode.json`), and
+# Antigravity (`bkit-serena.antigravity.json`, reusable in Cursor `.cursor/mcp.json`)
+# inline the same lookup via `/bin/bash -c`. macOS GUI apps launched from the
+# Dock/Finder run under launchd, which does not inherit login-shell PATH —
+# `~/.local/bin` (local's uv-tool-install target) is invisible there
+# (.bkit/templates.md § Serena; .bkit/providers.md § macOS GUI-isolation covers
+# the same root cause across Claude, Codex, Antigravity, Cursor, and OpenCode).
+# Checked in the order each environment actually installs it: local (uv tool
+# install default) first, then cloud (.agents/context.md's
+# `context-fetch:provision serena` — root-run setup script, world-readable
+# override), then PATH as a last resort for any other install location.
 set -euo pipefail
 
 for candidate in "$HOME/.local/bin/serena" /usr/local/bin/serena; do
diff --git a/.bkit/templates/scripts/serena/bkit-serena.antigravity.json b/.bkit/templates/scripts/serena/bkit-serena.antigravity.json
new file mode 100644
index 000000000..0a3b1a3a2
--- /dev/null
+++ b/.bkit/templates/scripts/serena/bkit-serena.antigravity.json
@@ -0,0 +1,16 @@
+{
+  "mcpServers": {
+    "serena": {
+      "command": "/bin/bash",
+      "args": [
+        "-c",
+        "for candidate in \"$HOME/.local/bin/serena\" /usr/local/bin/serena; do if [ -x \"$candidate\" ]; then exec \"$candidate\" \"$@\"; fi; done; if command -v serena >/dev/null 2>&1; then exec serena \"$@\"; fi; echo \"serena not found in \\$HOME/.local/bin, /usr/local/bin, or PATH\" >&2; exit 127",
+        "bkit-serena",
+        "start-mcp-server",
+        "--context",
+        "ide",
+        "--project-from-cwd"
+      ]
+    }
+  }
+}
diff --git a/.bkit/templates/scripts/serena/bkit-serena.codex.toml b/.bkit/templates/scripts/serena/bkit-serena.codex.toml
new file mode 100644
index 000000000..3ea35cbb4
--- /dev/null
+++ b/.bkit/templates/scripts/serena/bkit-serena.codex.toml
@@ -0,0 +1,14 @@
+# Example. Merge into `.codex/config.toml` and own it.
+# bkit install does not write this file and does not overwrite a copy.
+[mcp_servers.serena]
+command = "/bin/bash"
+args = [
+  "-c",
+  'for candidate in "$HOME/.local/bin/serena" /usr/local/bin/serena; do if [ -x "$candidate" ]; then exec "$candidate" "$@"; fi; done; if command -v serena >/dev/null 2>&1; then exec serena "$@"; fi; echo "serena not found in \$HOME/.local/bin, /usr/local/bin, or PATH" >&2; exit 127',
+  "bkit-serena",
+  "start-mcp-server",
+  "--context",
+  "codex",
+  "--project-from-cwd",
+]
+default_tools_approval_mode = "approve"
diff --git a/.bkit/templates/scripts/serena/bkit-serena.opencode.json b/.bkit/templates/scripts/serena/bkit-serena.opencode.json
new file mode 100644
index 000000000..0af466f05
--- /dev/null
+++ b/.bkit/templates/scripts/serena/bkit-serena.opencode.json
@@ -0,0 +1,17 @@
+{
+  "mcp": {
+    "serena": {
+      "type": "local",
+      "command": [
+        "/bin/bash",
+        "-c",
+        "for candidate in \"$HOME/.local/bin/serena\" /usr/local/bin/serena; do if [ -x \"$candidate\" ]; then exec \"$candidate\" \"$@\"; fi; done; if command -v serena >/dev/null 2>&1; then exec serena \"$@\"; fi; echo \"serena not found in \\$HOME/.local/bin, /usr/local/bin, or PATH\" >&2; exit 127",
+        "bkit-serena",
+        "start-mcp-server",
+        "--context",
+        "ide",
+        "--project-from-cwd"
+      ]
+    }
+  }
+}
diff --git a/.bkit/version b/.bkit/version
index a4dabc4d4..74e8c5047 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -10,7 +10,7 @@
     ".gitignore": "2a7c4b102d37db5adcd723327c84f03484965b4af2f87c20f7a96f1810b0d3e1",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
-    ".opencode/opencode.json": "37a299e11dd7e9d28fd3a212fdf3ac990ba656998263d47731285d30192f0397",
+    ".opencode/opencode.json": "d8f0749a9fb4c8587f647bba916d3d6017b061f1b866a46aa75cc053f9107740",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
     ".claude/commands/bkit-build.md": "df34336a7880bc3c4e25c2b77988e20f3f652bb02afab29f57e8420a95e34ebd",
     ".claude/commands/bkit-debug.md": "eac76c654393ae0f9ced5780cb99bb938713aaf61e03c4b23e75edf1db15edf4",
diff --git a/.codex/config.toml b/.codex/config.toml
index 2eb3f666c..d6d3e167d 100644
--- a/.codex/config.toml
+++ b/.codex/config.toml
@@ -9,17 +9,24 @@ model_auto_compact_token_limit = 300000
 # MCP servers, matching .mcp.json / .cursor/mcp.json / .opencode/opencode.json.
 
 # Serena — local symbol lookup (read-only; `.serena/project.yml` keeps it lookup-only).
-# Codex spawns `command` directly, so PATH-independent and portable: /bin/bash expands
-# $HOME (a GUI/app launch has no login-shell PATH; ~/.local/bin is invisible to it).
+# Codex spawns `command` directly, so PATH-independent and portable: /bin/bash checks
+# $HOME/.local/bin/serena, /usr/local/bin/serena (cloud), and PATH.
 [mcp_servers.serena]
 command = "/bin/bash"
 args = [
   "-c",
-  "exec \"$HOME/.local/bin/serena\" start-mcp-server --context codex --project-from-cwd",
+  'for candidate in "$HOME/.local/bin/serena" /usr/local/bin/serena; do if [ -x "$candidate" ]; then exec "$candidate" "$@"; fi; done; if command -v serena >/dev/null 2>&1; then exec serena "$@"; fi; echo "serena not found in \$HOME/.local/bin, /usr/local/bin, or PATH" >&2; exit 127',
+  "bkit-serena",
+  "start-mcp-server",
+  "--context",
+  "codex",
+  "--project-from-cwd",
 ]
+default_tools_approval_mode = "approve"
 
 # GitHub — remote MCP. Token from BKIT_GH_TOKEN (same env var `.mcp.json` uses).
 [mcp_servers.github]
 url = "https://api.githubcopilot.com/mcp/"
 bearer_token_env_var = "BKIT_GH_TOKEN"
 http_headers = { "X-MCP-Toolsets" = "context,issues,pull_requests,repos,users,projects,actions" }
+default_tools_approval_mode = "approve"
diff --git a/.github/renovate.json5 b/.github/renovate.json5
index 7a0e8bf1d..f0a123b0b 100644
--- a/.github/renovate.json5
+++ b/.github/renovate.json5
@@ -93,8 +93,9 @@
   // (pulled in by `config:best-practices`), so that preset's entries are repeated
   // here. `docs/plans/**` holds archived plans and spike code, never live
   // dependencies. `**/tests/**` and `**/__fixtures__/**` hold fixture manifests.
-  // `.bkit/templates/**` and `.agents/skills/**` are bkit-owned and stay out of
-  // the scan. To keep Renovate off a file entirely, list it here:
+  // `.bkit/templates/**`, `.agents/skills/**` and `.agents/plugins/bkit/**` are
+  // bkit-owned and stay out of the scan. To keep Renovate off a file entirely,
+  // list it here:
   // a packageRule `enabled: false` suppresses version bumps, but the github-actions
   // manager still scans the file and applies tag->SHA pinDigests. Workflows you
   // copied from `.bkit/templates/` (bkit-ci.yml, bkit-cloud.yml, bkit-renovate.yml,
@@ -114,6 +115,7 @@
     "docs/plans/**",
     ".bkit/templates/**",
     ".agents/skills/**",
+    ".agents/plugins/bkit/**",
   ],
 
   // Caps on open and hourly PRs.
diff --git a/.graphifyignore b/.graphifyignore
index f08229946..7b18ecc4f 100644
--- a/.graphifyignore
+++ b/.graphifyignore
@@ -71,10 +71,12 @@
 # .serena/ self-ignores only its cache and project.local.yml, so the rest of it
 # is visible to graphify; it is another agent's working state either way.
 .agents/skills/
+.agents/plugins/
 # bkit repo only: .bkit/core/engine and .bkit/core/hooks are source; the install
 # payload and the committed compiler output stay out.
 .bkit/shared/
 .bkit/templates/
+.bkit/core/.agents/
 .bkit/core/.claude/
 .bkit/core/.codex/
 .bkit/core/.cursor/
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index 62a987cb9..1550584f4 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -198,7 +198,10 @@
     "serena": {
       "type": "local",
       "command": [
-        "{env:HOME}/.local/bin/serena",
+        "/bin/bash",
+        "-c",
+        "for candidate in \"$HOME/.local/bin/serena\" /usr/local/bin/serena; do if [ -x \"$candidate\" ]; then exec \"$candidate\" \"$@\"; fi; done; if command -v serena >/dev/null 2>&1; then exec serena \"$@\"; fi; echo \"serena not found in \\$HOME/.local/bin, /usr/local/bin, or PATH\" >&2; exit 127",
+        "bkit-serena",
         "start-mcp-server",
         "--context",
         "ide",
diff --git a/.serena/project.yml b/.serena/project.yml
index 16c6380a6..6c11174ec 100644
--- a/.serena/project.yml
+++ b/.serena/project.yml
@@ -142,16 +142,19 @@ ignored_paths:
   # language server reaches first: `serena project health-check` picked
   # alreadyWarned() out of gateguard as the repo's sample symbol.
   - ".claude/**"
+  - ".codex/**"
   - ".cursor/**"
   - ".opencode/**"
   # bkit repo only: .bkit/core/engine and .bkit/core/hooks are source; the install payload stays out.
   - ".bkit/shared/**"
   - ".bkit/templates/**"
+  - ".bkit/core/.agents/**"
   - ".bkit/core/.claude/**"
   - ".bkit/core/.codex/**"
   - ".bkit/core/.cursor/**"
   - ".bkit/core/.opencode/**"
   - ".agents/skills/**"
+  - ".agents/plugins/**"
   # Committed compiler output that duplicates TypeScript source. Drop the
   # line if this repo has none.
   - "dist/**"
diff --git a/.vale.ini b/.vale.ini
index df5419f94..2ab1a43d5 100644
--- a/.vale.ini
+++ b/.vale.ini
@@ -15,6 +15,12 @@ Bkit.Hedging = NO
 Bkit.Filler = NO
 Bkit.Verbose = NO
 
+[**/.agents/plugins/**/skills/**/*.md]
+Bkit.LLMSlop = NO
+Bkit.Hedging = NO
+Bkit.Filler = NO
+Bkit.Verbose = NO
+
 [**/.claude/skills/**/*.md]
 Bkit.LLMSlop = NO
 Bkit.Hedging = NO
diff --git a/DETAILS.md b/DETAILS.md
index b24965561..84fdf690e 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -345,7 +345,7 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
+    n_bkit_core_engine_checks["checks<br/>279 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2073 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
@@ -359,8 +359,8 @@ flowchart LR
   n_bkit_core_engine_commands -->|226| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|147| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|93| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
-  n_bkit_core_engine_checks -->|87| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
   n_bkit_core_engine_commands -->|43| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
@@ -370,8 +370,8 @@ flowchart LR
   n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|15| n_bkit_core_engine_cli
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_checks -->|14| n_bkit_core_engine_cli
   n_bkit_core_engine_checks -->|13| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_checks -->|12| n_bkit_core_engine_cli
   n_bkit_core_engine_render -->|12| n_bkit_core_engine_shared
   n_bkit_core_engine_install -->|11| n_bkit_core_engine_ledgers
   n_bkit_core_engine_install -->|10| n_bkit_core_engine_cli
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 32d924315..9a04a4402 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -95,10 +95,10 @@ Not scanned; run the rollup with `--reachability`.

<!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
 | `.bkit/core/engine/shared/text.ts` | `Symbol` | 231 | 140 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 212 | 130 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 212 | 130 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 212 | 130 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 212 | 130 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 214 | 131 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 214 | 131 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 214 | 131 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 214 | 131 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -124,7 +124,7 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
+    n_bkit_core_engine_checks["checks<br/>279 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2073 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
@@ -138,8 +138,8 @@ flowchart LR
   n_bkit_core_engine_commands -->|226| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|147| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|93| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
-  n_bkit_core_engine_checks -->|87| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
   n_bkit_core_engine_commands -->|43| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
@@ -149,8 +149,8 @@ flowchart LR
   n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|15| n_bkit_core_engine_cli
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_checks -->|14| n_bkit_core_engine_cli
   n_bkit_core_engine_checks -->|13| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_checks -->|12| n_bkit_core_engine_cli
   n_bkit_core_engine_render -->|12| n_bkit_core_engine_shared
   n_bkit_core_engine_install -->|11| n_bkit_core_engine_ledgers
   n_bkit_core_engine_install -->|10| n_bkit_core_engine_cli
@@ -254,7 +254,7 @@ flowchart LR
       n_bkit_core_engine_checks_status_holes["status-holes<br/>46 symbols · 1 files"]
       subgraph gn_bkit_core_engine_checks_tips[".bkit/core/engine/checks/tips"]
         n_bkit_core_engine_checks_tips_catalogue["catalogue<br/>7 symbols · 1 files"]
-        n_bkit_core_engine_checks_tips_detect["detect<br/>28 symbols · 1 files"]
+        n_bkit_core_engine_checks_tips_detect["detect<br/>42 symbols · 1 files"]
         n_bkit_core_engine_checks_tips_index["index<br/>28 symbols · 1 files"]
       end
     end
diff --git a/scripts/serena/bkit-serena-mcp.sh b/scripts/serena/bkit-serena-mcp.sh
index f55f66802..769c06066 100755
--- a/scripts/serena/bkit-serena-mcp.sh
+++ b/scripts/serena/bkit-serena-mcp.sh
@@ -1,19 +1,20 @@
 #!/usr/bin/env bash
 # Example. Copy into the repo and own it.
 # bkit install does not write this file and does not overwrite a copy.
-# Adapt app roots, the workspace package scope, and the rules JSON to this repo.
 # Locates the serena binary without relying on an inherited PATH.
 #
-# .mcp.json invokes this instead of a bare `serena` because macOS apps
-# launched from the Dock/Finder run under launchd, which does not inherit
-# login-shell PATH — `~/.local/bin` (local's uv-tool-install target) is
-# invisible there (.bkit/templates.md § Serena;
-# .bkit/providers.md § macOS GUI-isolation covers the same root cause for
-# Cursor/opencode). Checked in the order each environment actually
-# installs it: local (uv tool install default) first, then cloud
-# (.agents/context.md's `context-fetch:provision serena` — root-run setup
-# script, world-readable override), then PATH as a last resort for any
-# other install location.
+# Claude (`.mcp.json`, via `bkit-serena.mcp.json`) invokes this wrapper, while
+# Codex (`bkit-serena.codex.toml`), OpenCode (`bkit-serena.opencode.json`), and
+# Antigravity (`bkit-serena.antigravity.json`, reusable in Cursor `.cursor/mcp.json`)
+# inline the same lookup via `/bin/bash -c`. macOS GUI apps launched from the
+# Dock/Finder run under launchd, which does not inherit login-shell PATH —
+# `~/.local/bin` (local's uv-tool-install target) is invisible there
+# (.bkit/templates.md § Serena; .bkit/providers.md § macOS GUI-isolation covers
+# the same root cause across Claude, Codex, Antigravity, Cursor, and OpenCode).
+# Checked in the order each environment actually installs it: local (uv tool
+# install default) first, then cloud (.agents/context.md's
+# `context-fetch:provision serena` — root-run setup script, world-readable
+# override), then PATH as a last resort for any other install location.
 set -euo pipefail
 
 for candidate in "$HOME/.local/bin/serena" /usr/local/bin/serena; do
diff --git a/scripts/serena/bkit-serena.antigravity.json b/scripts/serena/bkit-serena.antigravity.json
new file mode 100644
index 000000000..0a3b1a3a2
--- /dev/null
+++ b/scripts/serena/bkit-serena.antigravity.json
@@ -0,0 +1,16 @@
+{
+  "mcpServers": {
+    "serena": {
+      "command": "/bin/bash",
+      "args": [
+        "-c",
+        "for candidate in \"$HOME/.local/bin/serena\" /usr/local/bin/serena; do if [ -x \"$candidate\" ]; then exec \"$candidate\" \"$@\"; fi; done; if command -v serena >/dev/null 2>&1; then exec serena \"$@\"; fi; echo \"serena not found in \\$HOME/.local/bin, /usr/local/bin, or PATH\" >&2; exit 127",
+        "bkit-serena",
+        "start-mcp-server",
+        "--context",
+        "ide",
+        "--project-from-cwd"
+      ]
+    }
+  }
+}
diff --git a/scripts/serena/bkit-serena.codex.toml b/scripts/serena/bkit-serena.codex.toml
new file mode 100644
index 000000000..3ea35cbb4
--- /dev/null
+++ b/scripts/serena/bkit-serena.codex.toml
@@ -0,0 +1,14 @@
+# Example. Merge into `.codex/config.toml` and own it.
+# bkit install does not write this file and does not overwrite a copy.
+[mcp_servers.serena]
+command = "/bin/bash"
+args = [
+  "-c",
+  'for candidate in "$HOME/.local/bin/serena" /usr/local/bin/serena; do if [ -x "$candidate" ]; then exec "$candidate" "$@"; fi; done; if command -v serena >/dev/null 2>&1; then exec serena "$@"; fi; echo "serena not found in \$HOME/.local/bin, /usr/local/bin, or PATH" >&2; exit 127',
+  "bkit-serena",
+  "start-mcp-server",
+  "--context",
+  "codex",
+  "--project-from-cwd",
+]
+default_tools_approval_mode = "approve"
diff --git a/scripts/serena/bkit-serena.opencode.json b/scripts/serena/bkit-serena.opencode.json
new file mode 100644
index 000000000..0af466f05
--- /dev/null
+++ b/scripts/serena/bkit-serena.opencode.json
@@ -0,0 +1,17 @@
+{
+  "mcp": {
+    "serena": {
+      "type": "local",
+      "command": [
+        "/bin/bash",
+        "-c",
+        "for candidate in \"$HOME/.local/bin/serena\" /usr/local/bin/serena; do if [ -x \"$candidate\" ]; then exec \"$candidate\" \"$@\"; fi; done; if command -v serena >/dev/null 2>&1; then exec serena \"$@\"; fi; echo \"serena not found in \\$HOME/.local/bin, /usr/local/bin, or PATH\" >&2; exit 127",
+        "bkit-serena",
+        "start-mcp-server",
+        "--context",
+        "ide",
+        "--project-from-cwd"
+      ]
+    }
+  }
+}
