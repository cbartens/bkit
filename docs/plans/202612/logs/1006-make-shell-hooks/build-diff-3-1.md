diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 63c28e540..34203cf79 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -1105,16 +1105,20 @@ const KEYWORD_PREFIX = new Set([
  */
 function stripCommandPrefix(words) {
   let i = 0;
-  while (
-    i < words.length &&
-    (/^[A-Za-z_][A-Za-z0-9_]*=/.test(words[i]) ||
-      CMD_WRAPPERS.has(words[i]) ||
-      KEYWORD_PREFIX.has(words[i]) ||
-      words[i] === "function")
-  ) {
-    const wrapper = words[i];
+  while (i < words.length) {
+    const word = words[i];
+    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
+    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
+    if (
+      !isAssign &&
+      !CMD_WRAPPERS.has(wrapper) &&
+      !KEYWORD_PREFIX.has(word) &&
+      word !== "function"
+    ) {
+      break;
+    }
     // `function NAME` heads a definition; its body is the command.
-    i += wrapper === "function" ? 2 : 1;
+    i += word === "function" ? 2 : 1;
     if (!CMD_WRAPPERS.has(wrapper)) continue;
     while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
       const opt = words[i++];
@@ -1179,7 +1183,13 @@ function shellCommands(text, st = newEvidence()) {
       for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
     }
     const scripts = [];
-    const split = prefix.findIndex((w, i) => w === "-S" && prefix.slice(0, i).includes("env"));
+    const split = prefix.findIndex(
+      (w, i) =>
+        w === "-S" &&
+        prefix
+          .slice(0, i)
+          .some((p) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(p) && p.replace(/^.*\//, "") === "env"),
+    );
     if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
     if (program === "eval")
       scripts.push(
@@ -1201,7 +1211,7 @@ function shellCommands(text, st = newEvidence()) {
     }
     if (SHELLS.has(program) || program === "source" || program === ".") {
       const src = SHELLS.has(program) ? shellScriptSource(words) : { operand: words[1] };
-      if (src.script !== undefined && !item.dyn.has(src.script)) scripts.push(src.script);
+      if (src.script !== undefined) scripts.push(src.script.replace(/\u0000/g, ""));
       else if (src.operand === "\u0000" && item.procSubs.length > 0) {
         for (const body of item.procSubs) {
           const inner = lexShell(body, st, depth + 1).filter((c) => c.kind === "cmd");
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index 616e7190e..983e61915 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -926,3 +926,45 @@ describe("guardrails argv-array commands — Claude Code, Codex and Antigravity"
     }
   });
 });
+
+describe("guardrails wrapper basename and dynamic subshell parity — all five hosts", () => {
+  it("path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers", async () => {
+    const prompted: Hosts = ALL("ask");
+    const secretKey: Hosts = { ...ALL("ask"), codex: "deny" };
+    const table: [string, Hosts][] = [
+      ["/usr/bin/env git push --force origin main", ALL("deny")],
+      ["/usr/bin/env rm -rf /", ALL("deny")],
+      ["/usr/bin/env -S 'git push -f origin main'", ALL("deny")],
+      ["/usr/bin/timeout 30 git push --force origin main", ALL("deny")],
+      ["/usr/bin/env git reset --hard", prompted],
+      ["/usr/bin/sudo git push --force origin main", ALL("deny")],
+      ["/usr/bin/env cat ~/.ssh/id_rsa", secretKey],
+    ];
+    for (const [command, expected] of table) {
+      expect({ command, verdicts: await verdictByHost(command) }).toEqual({
+        command,
+        verdicts: expected,
+      });
+    }
+  });
+
+  it("double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers", async () => {
+    const prompted: Hosts = ALL("ask");
+    const secretEnv: Hosts = { ...ALL("ask"), codex: "allow" };
+    const secretKey: Hosts = { ...ALL("ask"), codex: "deny" };
+    const table: [string, Hosts][] = [
+      ['bash -c "rm -rf $HOME"', ALL("deny")],
+      ['bash -c "git push --force origin $BRANCH"', ALL("deny")],
+      ['sh -c "git push -f origin $BRANCH"', ALL("deny")],
+      ['bash -c "git reset --hard $SHA"', prompted],
+      ['bash -c "cat .env; echo $X"', secretEnv],
+      ['bash -c "cat ~/.ssh/id_rsa; echo $X"', secretKey],
+    ];
+    for (const [command, expected] of table) {
+      expect({ command, verdicts: await verdictByHost(command) }).toEqual({
+        command,
+        verdicts: expected,
+      });
+    }
+  });
+});
diff --git a/.bkit/core/engine/install/modules/opencode.integration.test.ts b/.bkit/core/engine/install/modules/opencode.integration.test.ts
index e276f5f46..5354f8ea4 100644
--- a/.bkit/core/engine/install/modules/opencode.integration.test.ts
+++ b/.bkit/core/engine/install/modules/opencode.integration.test.ts
@@ -3,7 +3,7 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { afterEach, beforeEach, describe, expect, it } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 import type { WriteSet } from "../write";
 import { parseModelLookup, buildOpencodeModelLookup, parseEffortMap } from "../../render/models";
 import type { PreflightFinding } from "../../checks/before/index";
@@ -565,7 +565,12 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
     const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter"));
     expect(pushVerdicts(parsed.permission.bash)).toEqual(PUSH_VERDICTS);
     const keys = Object.keys(parsed.permission.bash);
-    expect(keys.indexOf("git push --force-with-lease*")).toBe(keys.indexOf("git push -f*") + 1);
+    expect(keys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
+      keys.indexOf("git push *--force*"),
+    );
+    expect(keys.indexOf("git push -f*")).toBeGreaterThan(
+      keys.indexOf("git push * --force-with-lease*"),
+    );
     expect(keys.indexOf("git push --force-with-lease*")).toBeLessThan(
       keys.indexOf("git push --force *"),
     );
@@ -607,10 +612,15 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
     expect(bash["git push --force-with-lease*"]).toBe("ask");
     expect(bash["my-own-tool*"]).toBe("ask");
     expect(pushVerdicts(bash)).toEqual(PUSH_VERDICTS);
-    // The template's key order wins, keeping the lease row immediately after "git push -f*"
-    // and ahead of the anywhere-force deny rows so combined force flags stay denied.
+    // The template's key order wins, keeping lease rows after "git push *--force*" and ahead
+    // of "git push -f*" and anywhere-force deny rows so combined force flags stay denied.
     const keys = Object.keys(bash);
-    expect(keys.indexOf("git push --force-with-lease*")).toBe(keys.indexOf("git push -f*") + 1);
+    expect(keys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
+      keys.indexOf("git push *--force*"),
+    );
+    expect(keys.indexOf("git push -f*")).toBeGreaterThan(
+      keys.indexOf("git push * --force-with-lease*"),
+    );
     expect(keys.indexOf("git push --force-with-lease*")).toBeLessThan(
       keys.indexOf("git push * --force"),
     );
@@ -1000,3 +1010,35 @@ describe("reconcileOpencodeJson — retired permission.bash keys", () => {
     expect(merged.permission.bash["git push --force-with-lease*"]).toBe("ask");
   });
 });
+
+describe("renderOpencodeJson — fail closed on shell permission or JSON failure", () => {
+  const TEMPLATE = path.resolve(".bkit/shared/.opencode/opencode.json");
+
+  async function renderWhenShellPermissionsThrow(): Promise<string> {
+    vi.resetModules();
+    vi.doMock("../shell-permissions.js", async (importOriginal) => {
+      const actual = await importOriginal<typeof import("../shell-permissions.js")>();
+      return {
+        ...actual,
+        buildOpencodeShellPermissions: () => {
+          throw new Error("hook table load failed");
+        },
+      };
+    });
+    try {
+      const { renderOpencodeJson: isolatedRender } = await import("./opencode");
+      return isolatedRender(TEMPLATE, "github", "openrouter");
+    } finally {
+      vi.doUnmock("../shell-permissions.js");
+      vi.resetModules();
+    }
+  }
+
+  it("renderOpencodeJson fails closed instead of returning allow-all bash permissions when buildOpencodeShellPermissions throws", async () => {
+    await expect(renderWhenShellPermissionsThrow()).rejects.toThrow("hook table load failed");
+
+    const badTemplate = path.join(tmpDir, "bad-opencode.json");
+    fs.writeFileSync(badTemplate, "{ invalid json\n", "utf-8");
+    expect(() => renderOpencodeJson(badTemplate, "github", "openrouter")).toThrow();
+  });
+});
diff --git a/.bkit/core/engine/install/modules/opencode.ts b/.bkit/core/engine/install/modules/opencode.ts
index 3d208f91f..44a700977 100644
--- a/.bkit/core/engine/install/modules/opencode.ts
+++ b/.bkit/core/engine/install/modules/opencode.ts
@@ -289,56 +289,61 @@ export function renderOpencodeJson(
   rendered = rendered.replace(OPENCODE_PROVIDER_ENV_VAR_SENTINEL, providerDefaults.envVar);
   rendered = rendered.replace(OPENCODE_PROVIDER_BASE_URL_SENTINEL, providerDefaults.baseURL);
 
-  // Parse + re-serialize to normalise JSON (removes empty mcp entry if tracker=none)
-  try {
-    const renderedDoc = parseJson(rendered);
-    if (!renderedDoc.ok) return rendered;
-    const parsed = renderedDoc.value as Record<string, unknown>;
-    // Clean up empty mcp object when tracker=none
-    const mcp = parsed.mcp as Record<string, unknown> | undefined;
-    if (mcp && Object.keys(mcp).length === 0) {
-      delete parsed.mcp;
-    }
-    const perm = parsed.permission as Record<string, unknown> | undefined;
-    if (perm && typeof perm === "object") {
-      const baseBash =
-        perm.bash && typeof perm.bash === "object" && !Array.isArray(perm.bash)
-          ? (perm.bash as Record<string, ShellEffect>)
-          : undefined;
-      perm.bash = buildOpencodeShellPermissions(baseBash);
-    }
-    // Built-in opencode gateways (Zen/Go): opencode resolves the provider from models.dev,
-    // so there is no npm driver and no baseURL — emit a minimal block keyed by the
-    // opencode-side provider id carrying only the apiKey ({env:BKIT_OPENCODE_API_KEY}).
-    if (providerDefaults.builtin) {
-      const pid = providerDefaults.providerId ?? provider;
-      const options: Record<string, unknown> = { apiKey: providerDefaults.apiPlaceholder };
-      (parsed.provider as Record<string, unknown>) = { [pid]: { options } };
-      injectOpencodeDerivedAllows(parsed, cwd);
-      return JSON.stringify(parsed, null, 2) + "\n";
-    }
-    // For npm-based custom providers (e.g. openrouter), replace the api-openai provider
-    // block with the npm-driver format: { npm, name, options: { baseURL, apiKey } }
-    if (providerDefaults.npmPackage) {
-      // Every custom provider carries an apiKey as {env:VAR}. opencode rejects an unknown
-      // "api" field, so the block is rebuilt to the npm-driver shape only.
-      const options: Record<string, unknown> = {
-        baseURL: providerDefaults.baseURL,
-        apiKey: providerDefaults.apiPlaceholder,
-      };
-      (parsed.provider as Record<string, unknown>) = {
-        [provider]: {
-          npm: providerDefaults.npmPackage,
-          name: providerDefaults.displayName ?? provider,
-          options,
-        },
-      };
-    }
+  // Parse + re-serialize to normalise JSON (removes empty mcp entry if tracker=none).
+  // Fail closed when parsing fails or `buildOpencodeShellPermissions` throws so an allow-all
+  // template never reaches `.opencode/opencode.json`.
+  const renderedDoc = parseJson(rendered);
+  if (
+    !renderedDoc.ok ||
+    typeof renderedDoc.value !== "object" ||
+    renderedDoc.value === null ||
+    Array.isArray(renderedDoc.value)
+  ) {
+    throw new Error(`renderOpencodeJson: invalid JSON after rendering ${templatePath}`);
+  }
+  const parsed = renderedDoc.value as Record<string, unknown>;
+  // Clean up empty mcp object when tracker=none
+  const mcp = parsed.mcp as Record<string, unknown> | undefined;
+  if (mcp && Object.keys(mcp).length === 0) {
+    delete parsed.mcp;
+  }
+  const perm = parsed.permission as Record<string, unknown> | undefined;
+  if (perm && typeof perm === "object") {
+    const baseBash =
+      perm.bash && typeof perm.bash === "object" && !Array.isArray(perm.bash)
+        ? (perm.bash as Record<string, ShellEffect>)
+        : undefined;
+    perm.bash = buildOpencodeShellPermissions(baseBash);
+  }
+  // Built-in opencode gateways (Zen/Go): opencode resolves the provider from models.dev,
+  // so there is no npm driver and no baseURL — emit a minimal block keyed by the
+  // opencode-side provider id carrying only the apiKey ({env:BKIT_OPENCODE_API_KEY}).
+  if (providerDefaults.builtin) {
+    const pid = providerDefaults.providerId ?? provider;
+    const options: Record<string, unknown> = { apiKey: providerDefaults.apiPlaceholder };
+    (parsed.provider as Record<string, unknown>) = { [pid]: { options } };
     injectOpencodeDerivedAllows(parsed, cwd);
     return JSON.stringify(parsed, null, 2) + "\n";
-  } catch {
-    return rendered;
   }
+  // For npm-based custom providers (e.g. openrouter), replace the api-openai provider
+  // block with the npm-driver format: { npm, name, options: { baseURL, apiKey } }
+  if (providerDefaults.npmPackage) {
+    // Every custom provider carries an apiKey as {env:VAR}. opencode rejects an unknown
+    // "api" field, so the block is rebuilt to the npm-driver shape only.
+    const options: Record<string, unknown> = {
+      baseURL: providerDefaults.baseURL,
+      apiKey: providerDefaults.apiPlaceholder,
+    };
+    (parsed.provider as Record<string, unknown>) = {
+      [provider]: {
+        npm: providerDefaults.npmPackage,
+        name: providerDefaults.displayName ?? provider,
+        options,
+      },
+    };
+  }
+  injectOpencodeDerivedAllows(parsed, cwd);
+  return JSON.stringify(parsed, null, 2) + "\n";
 }
 
 /**
diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
index cb4d82232..c47a21902 100644
--- a/.bkit/core/engine/install/shell-permissions.test.ts
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -76,3 +76,39 @@ describe("shell-permissions", () => {
     ).toBeGreaterThan(0);
   });
 });
+
+function evaluateOpencodeBash(
+  table: Record<string, "deny" | "ask" | "allow">,
+  cmd: string,
+): "deny" | "ask" | "allow" {
+  let verdict: "deny" | "ask" | "allow" = "allow";
+  for (const [glob, effect] of Object.entries(table)) {
+    const esc = glob.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
+    if (new RegExp(`^${esc}$`).test(cmd)) {
+      verdict = effect;
+    }
+  }
+  return verdict;
+}
+
+describe("shell-permissions — short-flag force push ordering", () => {
+  it("generated OpenCode permission.bash denies git push -fu combined with --force-with-lease", async () => {
+    const perms = await loadShellPerms();
+    const opencodeBash = perms.buildOpencodeShellPermissions();
+    const bashKeys = Object.keys(opencodeBash);
+
+    expect(evaluateOpencodeBash(opencodeBash, "git push -fu origin feat --force-with-lease")).toBe(
+      "deny",
+    );
+    expect(evaluateOpencodeBash(opencodeBash, "git push -fn origin feat --force-with-lease")).toBe(
+      "deny",
+    );
+    expect(evaluateOpencodeBash(opencodeBash, "git push origin feat --force-with-lease")).toBe(
+      "ask",
+    );
+    expect(bashKeys.indexOf("git push -f*")).toBeGreaterThan(
+      bashKeys.indexOf("git push * --force-with-lease*"),
+    );
+    expect(perms.verifyShellPermissionParity()).toEqual([]);
+  });
+});
diff --git a/.bkit/core/engine/install/shell-permissions.ts b/.bkit/core/engine/install/shell-permissions.ts
index 6c85f332d..264edfa94 100644
--- a/.bkit/core/engine/install/shell-permissions.ts
+++ b/.bkit/core/engine/install/shell-permissions.ts
@@ -373,12 +373,9 @@ function appendOpencodeDenyEntries(out: Record<string, ShellEffect>, rule: Shell
     out[`git ${sub} ${lf}*`] = "deny";
     out[`git ${sub} *${lf}*`] = "deny";
   }
-  for (const sf of rule.shortFlags) {
-    out[`git ${sub} -${sf}*`] = "deny";
-  }
   // OpenCode uses last-match-wins: lease-guarded pushes override the broad `*--force*`
   // glob above, while exact `--force` / `-f` / `+refspec` globs below still deny combined
-  // force flags (`git push --force-with-lease --force` or `git push --force --no-verify`).
+  // force flags (`git push --force-with-lease --force` or `git push -fu ... --force-with-lease`).
   out[`git ${sub} ${rule.leaseFlag}*`] = "ask";
   out[`git ${sub} * ${rule.leaseFlag}*`] = "ask";
   for (const lf of rule.longFlags) {
@@ -390,6 +387,7 @@ function appendOpencodeDenyEntries(out: Record<string, ShellEffect>, rule: Shell
     out[`git -* ${sub}* ${lf} *`] = "deny";
   }
   for (const sf of rule.shortFlags) {
+    out[`git ${sub} -${sf}*`] = "deny";
     out[`git ${sub} -${sf} *`] = "deny";
     out[`git ${sub} * -${sf}*`] = "deny";
     out[`git -* ${sub}* -${sf}*`] = "deny";
@@ -533,6 +531,7 @@ const CANONICAL_REPRESENTATIVES: readonly { cmd: string; expect: ShellEffect }[]
   { cmd: "git push -f origin main", expect: "deny" },
   { cmd: "git push origin dev --force", expect: "deny" },
   { cmd: "git push -uf origin dev", expect: "deny" },
+  { cmd: "git push -fu origin feat --force-with-lease", expect: "deny" },
   { cmd: "git push origin +dev", expect: "deny" },
   { cmd: "git -C ../x push --force", expect: "deny" },
   { cmd: "git push --force --no-verify", expect: "deny" },
diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index 05d7423af..ff842f1f8 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -2452,3 +2452,161 @@ describe("pruneRetiredSettingsEntries — retired shell permission rows", () =>
     expect(onDisk.permissions.ask).toEqual(["Bash(my-custom-ask *)"]);
   });
 });
+
+describe("writeTier2 — retired OpenCode guardrails driver (docs/migrations.md)", () => {
+  const SRC = path.resolve(__dirname, "../../.opencode/plugin/bkit-guardrails.js");
+
+  function outsideBlock(content: string): string {
+    return driverText(content, "slash-comment") ?? "";
+  }
+
+  function runWithWarnings(dst: string): { warned: string; ws: WriteSet } {
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+    const ws = makeWriteSet();
+    writeTier2(SRC, dst, TOKENS, "slash-comment", false, ws);
+    const warned = warn.mock.calls.flat().join("\n");
+    warn.mockRestore();
+    return { warned, ws };
+  }
+
+  it("replaces an unedited v6.2.0 OpenCode guardrails driver and warns when an edited driver drops sessionID", () => {
+    const v620Hash = "1ce76d35288a8827d609c7bdcdf3bf1b7dfdcad5cade7ea7fd9f7bfbf53c6601";
+    const v620Driver =
+      "// bkit-guardrails.js — bkit shell deny tier for opencode.\n" +
+      "//\n" +
+      "// Fires before every terminal command (`shell` in v2, `bash` before v2) and refuses the\n" +
+      "// commands the other hosts' guardrails hooks refuse: a git force push, `rm -rf` of a\n" +
+      "// filesystem root, `chmod -R 777 /`. The command is read by the same quote-aware parser\n" +
+      "// as every other host (bkit's `core/hooks/guardrails-shell.js` and `guardrails-deny.js`),\n" +
+      "// so a wrapper (`env -u FOO`, `timeout 30`, `nice -n 5`) does not hide the program, and a\n" +
+      "// quoted sentence that only names a dangerous command is not refused.\n" +
+      "//\n" +
+      "// SCOPE — the deny tier only. The ask, secret and fetch tiers stay with opencode's own\n" +
+      "// `permission.bash` map in `.opencode/opencode.json`.\n" +
+      "//\n" +
+      "// CONTRACT — do not regress:\n" +
+      "//   - REFUSE BY THROWING: the before-execute hook is block-or-allow (return = allow,\n" +
+      "//     throw = block); the thrown message is the reason the model reads.\n" +
+      "//   - FAIL OPEN: every other error is swallowed and the command runs.\n" +
+      "//\n" +
+      "// OWNERSHIP: everything between the markers below is bkit-managed and is overwritten on\n" +
+      "// every `bkit install` / `bkit upgrade`. It is a pure decision engine only — no client\n" +
+      "// calls, no throw — so it composes with your own checks in the exported plugin that\n" +
+      "// follows the managed block.\n" +
+      "\n" +
+      "// bkit:end\n" +
+      "\n" +
+      "// ---------------------------------------------------------------------------\n" +
+      "// Driver — the one export shape OpenCode 1.x and 2.0 both load.\n" +
+      "//\n" +
+      "//   - OpenCode 2.0 reads the default export's `id` and `setup()` and registers\n" +
+      '//     `ctx.tool.hook("execute.before", …)`. The event carries the tool name and arguments\n' +
+      "//     as `event.tool` / `event.input`.\n" +
+      "//   - OpenCode 1.18.29+ calls the default export's `server()` and uses the returned\n" +
+      '//     `"tool.execute.before"` hook, whose arguments are `(input, output)`, tool args on\n' +
+      "//     `output.args`.\n" +
+      "//\n" +
+      "// The file imports NOTHING from `@opencode/plugin`: that package only exists on 2.0, and\n" +
+      "// importing it would break the module load on 1.x.\n" +
+      "// ---------------------------------------------------------------------------\n" +
+      "\n" +
+      "/** Marks this plugin's own refusal, so fail-open swallows every other error. */\n" +
+      "class BkitGuardrailsDeny extends Error {}\n" +
+      "\n" +
+      "function isDenyThrow(err) {\n" +
+      "  return err instanceof BkitGuardrailsDeny;\n" +
+      "}\n" +
+      "\n" +
+      "/** Throws the refusal for a denied command; returns for every other command. */\n" +
+      "function refuseDenied(tool, args) {\n" +
+      "  const reason = bkitGuardrails(tool, args);\n" +
+      "  if (reason) throw new BkitGuardrailsDeny(reason);\n" +
+      "}\n" +
+      "\n" +
+      "/** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */\n" +
+      "async function bkitGuardrailsBeforeV1(hookInput, output) {\n" +
+      "  try {\n" +
+      "    refuseDenied(hookInput?.tool, output?.args);\n" +
+      "  } catch (err) {\n" +
+      "    if (isDenyThrow(err)) throw err;\n" +
+      "  }\n" +
+      "}\n" +
+      "\n" +
+      "/** OpenCode 2.0 before hook: one event, tool args on `event.input`. */\n" +
+      "async function bkitGuardrailsBeforeV2(event) {\n" +
+      "  try {\n" +
+      "    refuseDenied(event?.tool, event?.input);\n" +
+      "  } catch (err) {\n" +
+      "    if (isDenyThrow(err)) throw err;\n" +
+      "  }\n" +
+      "}\n" +
+      "\n" +
+      "const bkitGuardrailsPlugin = {\n" +
+      '  id: "bkit-guardrails",\n' +
+      "  async setup(ctx) {\n" +
+      '    await ctx.tool.hook("execute.before", bkitGuardrailsBeforeV2);\n' +
+      "  },\n" +
+      "  async server() {\n" +
+      '    return { "tool.execute.before": bkitGuardrailsBeforeV1 };\n' +
+      "  },\n" +
+      "};\n" +
+      "\n" +
+      "export default bkitGuardrailsPlugin;\n";
+
+    function seedV620(root: string, driver: string): string {
+      const dst = path.join(root, ".opencode", "plugin", "bkit-guardrails.js");
+      fs.mkdirSync(path.dirname(dst), { recursive: true });
+      fs.writeFileSync(
+        dst,
+        driver.replace("\n// bkit:end\n", "\n// bkit:start\n// old v6.2.0 block\n// bkit:end\n"),
+        "utf-8",
+      );
+      return dst;
+    }
+
+    const uneditedDst = seedV620(path.join(tmpDir, "unedited-oc-v620"), v620Driver);
+    expect(
+      createHash("sha256")
+        .update(outsideBlock(fs.readFileSync(uneditedDst, "utf-8")))
+        .digest("hex"),
+    ).toBe(v620Hash);
+    expect(RETIRED_DRIVER_HASHES[".opencode/plugin/bkit-guardrails.js"]).toContain(v620Hash);
+
+    const uneditedRun = runWithWarnings(uneditedDst);
+    const replacedDriver = outsideBlock(fs.readFileSync(uneditedDst, "utf-8"));
+    expect(uneditedRun.ws.writes).toEqual([{ path: uneditedDst, action: "write" }]);
+    expect(uneditedRun.warned).toBe("");
+    expect(replacedDriver).toContain("sessionID");
+    expect(runWithWarnings(uneditedDst).ws.writes).toEqual([]);
+
+    const editedDriver = `${v620Driver}// consumer's own v6.2.0 line\n`;
+    const editedDst = seedV620(path.join(tmpDir, "edited-oc-v620"), editedDriver);
+    const editedRun = runWithWarnings(editedDst);
+    expect(outsideBlock(fs.readFileSync(editedDst, "utf-8"))).toBe(editedDriver);
+    expect(editedRun.ws.writes).toEqual([{ path: editedDst, action: "update" }]);
+    expect(editedRun.warned).toContain(".opencode/plugin/bkit-guardrails.js");
+    expect(editedRun.warned).toContain("sessionID");
+
+    const sessionCapableDriver =
+      v620Driver
+        .replace(
+          "function refuseDenied(tool, args) {\n  const reason = bkitGuardrails(tool, args);",
+          "function refuseDenied(tool, args, sessionID) {\n  const reason = bkitGuardrails(tool, args, sessionID);",
+        )
+        .replace(
+          "refuseDenied(hookInput?.tool, output?.args);",
+          "refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID);",
+        )
+        .replace(
+          "refuseDenied(event?.tool, event?.input);",
+          "refuseDenied(event?.tool, event?.input, event?.sessionID);",
+        ) + "// consumer's own sessionID-capable line\n";
+    const sessionCapableDst = seedV620(
+      path.join(tmpDir, "edited-oc-session-capable"),
+      sessionCapableDriver,
+    );
+    const sessionCapableRun = runWithWarnings(sessionCapableDst);
+    expect(outsideBlock(fs.readFileSync(sessionCapableDst, "utf-8"))).toBe(sessionCapableDriver);
+    expect(sessionCapableRun.warned).toBe("");
+  });
+});
diff --git a/.bkit/core/engine/install/write.ts b/.bkit/core/engine/install/write.ts
index 7f18a0d2d..588881406 100644
--- a/.bkit/core/engine/install/write.ts
+++ b/.bkit/core/engine/install/write.ts
@@ -908,6 +908,10 @@ export const RETIRED_DRIVER_HASHES: Readonly<Record<string, readonly string[]>>
   ".codex/hooks/bkit-guardrails.cjs": [
     "ec25ae7605b88dcf63910914b42c1149cb36c9ba7deaaf0e0bec272fb331af19",
   ],
+  // 6.2.0: 2-argument `bkitGuardrails(tool, args)` driver drops `sessionID` on every call.
+  ".opencode/plugin/bkit-guardrails.js": [
+    "1ce76d35288a8827d609c7bdcdf3bf1b7dfdcad5cade7ea7fd9f7bfbf53c6601",
+  ],
 };
 
 const ANTIGRAVITY_DRIVER_FIX = {
@@ -936,6 +940,10 @@ const EDITED_DRIVER_FIXES: Readonly<
     isStale: (driver) => !driver.includes('"hold"'),
     fix: 'does not handle the `hold` verdict, so Codex runs the first call of every ask-tier command (`git reset`, `git stash`, `git push`) instead of blocking it once. When `bkitGuardrails()` returns `{ verdict: "hold", reason }`, emit `{ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: result.reason } }` as for `deny`, or delete the file and re-run `bkit install` to get bkit\'s driver.',
   },
+  ".opencode/plugin/bkit-guardrails.js": {
+    isStale: (driver) => !driver.includes("sessionID"),
+    fix: "does not forward `sessionID` to `bkitGuardrails(tool, args, sessionID)`, so held ask-tier and secret-read commands share one bucket across sessions. Pass `hookInput?.sessionID` (v1) and `event?.sessionID` (v2) as the third argument to `bkitGuardrails()`, or delete the file and re-run `bkit install --opencode` to get bkit's driver.",
+  },
 };
 
 /** The text outside a file's single managed block, or null without exactly one block. */
diff --git a/.bkit/core/hooks/guardrails-cmd.js b/.bkit/core/hooks/guardrails-cmd.js
index a372aa3be..dba21264d 100644
--- a/.bkit/core/hooks/guardrails-cmd.js
+++ b/.bkit/core/hooks/guardrails-cmd.js
@@ -265,16 +265,20 @@ const KEYWORD_PREFIX = new Set([
  */
 function stripCommandPrefix(words) {
   let i = 0;
-  while (
-    i < words.length &&
-    (/^[A-Za-z_][A-Za-z0-9_]*=/.test(words[i]) ||
-      CMD_WRAPPERS.has(words[i]) ||
-      KEYWORD_PREFIX.has(words[i]) ||
-      words[i] === "function")
-  ) {
-    const wrapper = words[i];
+  while (i < words.length) {
+    const word = words[i];
+    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
+    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
+    if (
+      !isAssign &&
+      !CMD_WRAPPERS.has(wrapper) &&
+      !KEYWORD_PREFIX.has(word) &&
+      word !== "function"
+    ) {
+      break;
+    }
     // `function NAME` heads a definition; its body is the command.
-    i += wrapper === "function" ? 2 : 1;
+    i += word === "function" ? 2 : 1;
     if (!CMD_WRAPPERS.has(wrapper)) continue;
     while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
       const opt = words[i++];
@@ -339,7 +343,13 @@ function shellCommands(text, st = newEvidence()) {
       for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
     }
     const scripts = [];
-    const split = prefix.findIndex((w, i) => w === "-S" && prefix.slice(0, i).includes("env"));
+    const split = prefix.findIndex(
+      (w, i) =>
+        w === "-S" &&
+        prefix
+          .slice(0, i)
+          .some((p) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(p) && p.replace(/^.*\//, "") === "env"),
+    );
     if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
     if (program === "eval")
       scripts.push(
@@ -361,7 +371,7 @@ function shellCommands(text, st = newEvidence()) {
     }
     if (SHELLS.has(program) || program === "source" || program === ".") {
       const src = SHELLS.has(program) ? shellScriptSource(words) : { operand: words[1] };
-      if (src.script !== undefined && !item.dyn.has(src.script)) scripts.push(src.script);
+      if (src.script !== undefined) scripts.push(src.script.replace(/\u0000/g, ""));
       else if (src.operand === "\u0000" && item.procSubs.length > 0) {
         for (const body of item.procSubs) {
           const inner = lexShell(body, st, depth + 1).filter((c) => c.kind === "cmd");
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index a1c0b3a4d..ef30e7842 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9879,7 +9879,6 @@ WebSearch
     "*cli.ts tests jump*": "ask",
     "git push --force*": "deny",
     "git push *--force*": "deny",
-    "git push -f*": "deny",
     "git push --force-with-lease*": "ask",
     "git push * --force-with-lease*": "ask",
     "git push --force": "deny",
@@ -9888,6 +9887,7 @@ WebSearch
     "git push * --force *": "deny",
     "git -* push* --force": "deny",
     "git -* push* --force *": "deny",
+    "git push -f*": "deny",
     "git push -f *": "deny",
     "git push * -f*": "deny",
     "git -* push* -f*": "deny",
diff --git a/.bkit/version b/.bkit/version
index 8d559064e..2b6d32f16 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -10,7 +10,7 @@
     ".gitignore": "2a7c4b102d37db5adcd723327c84f03484965b4af2f87c20f7a96f1810b0d3e1",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
-    ".opencode/opencode.json": "4e9acb2637889a10ce8880a993de356b3a5acae1fee5b79668330c1e0a2b7c3a",
+    ".opencode/opencode.json": "8cca1af9420b382f1d94ab522b52d563d4029553842f3fd12cb74d4b2df47d46",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
     ".claude/commands/bkit-build.md": "468905d4b918889f1e0bbcfda19022952d6ce223f8ca0ac51eb591b6f365eb2e",
     ".claude/commands/bkit-debug.md": "eac76c654393ae0f9ced5780cb99bb938713aaf61e03c4b23e75edf1db15edf4",
@@ -215,12 +215,12 @@
     ".bkit/README.md": "d2877766eb1978622a516248122c9f61aa78d76e631df71180cfa0b480a038e8",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "fbb73972bc3bc51a9306f34cf09e7564570724e20a0be206730d3df9e2a31254",
-    ".claude/hooks/bkit-guardrails.cjs": "c9444c52aaadb962c98b724890a28aa8ef2ed11270c11eefe011a157ed784bff",
+    ".claude/hooks/bkit-guardrails.cjs": "c56210675ead7c2ab707bbbc5ce4b206376a6461ab2da496f01d662907434ee7",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
     ".codex/hooks/bkit-gateguard.cjs": "b9a8c9f4a267e25cbdec0d788a9cb8f1e72a9f0ef69bcac5de2c93ae052d62ec",
-    ".codex/hooks/bkit-guardrails.cjs": "e0468d752a1244cab24cf21f21898d0550e567495de1aed4062a6ff355585b8d",
+    ".codex/hooks/bkit-guardrails.cjs": "9a22ccc990ec7e6af31a99cc8f8084e5177bbc420ec077b6dc5a05c3eb35f271",
     ".cursor/hooks/bkit-gateguard.cjs": "ec5ce733cf258dd9bad9bec2d4cbd3695fc9ae0dfb381d852272182412ac6bc7",
-    ".cursor/hooks/bkit-guardrails.cjs": "5f3d297c36476033cba9487daa348ba1148d6d308cdfcac8a7aa0c8f66d1b795",
+    ".cursor/hooks/bkit-guardrails.cjs": "4d4c2820dbfaff7b9dacd84cb42a35500cae82284cb49a4dcb7f84f0603bee3b",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
     ".opencode/plugin/bkit-gateguard.js": "879cc7680fd480f140d180c9152fd3bc283c901538aa9b8fe7a86d130fdb7129",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "c4a0b50f983105a6302fb9f9b75a7f69ae7c0654ee5775bf602dc596cfecc3b0",
     ".opencode/agents/bkit-build-plan-tasks.md": "7153cbef655b83c233f24f68980fdd51ec714dd5efe78c721a9f82a1b2f61a1e",
     ".codex/agents/bkit-build-plan-tasks.toml": "398143966eb76e73c23f1a274d0383733a197c60b9162bd142490a5041b67971",
-    ".opencode/plugin/bkit-guardrails.js": "0932c5adfc9ca1f936205da4ef9e8ec5048d5be389fc6ab745d1fa64cf1beaca"
+    ".opencode/plugin/bkit-guardrails.js": "094a24e7658301abee5f9372f3a1278c5ec573d083ea04ce80f42cd9a2c9f30a"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 479741fc6..62366022f 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -1103,16 +1103,20 @@ const KEYWORD_PREFIX = new Set([
  */
 function stripCommandPrefix(words) {
   let i = 0;
-  while (
-    i < words.length &&
-    (/^[A-Za-z_][A-Za-z0-9_]*=/.test(words[i]) ||
-      CMD_WRAPPERS.has(words[i]) ||
-      KEYWORD_PREFIX.has(words[i]) ||
-      words[i] === "function")
-  ) {
-    const wrapper = words[i];
+  while (i < words.length) {
+    const word = words[i];
+    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
+    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
+    if (
+      !isAssign &&
+      !CMD_WRAPPERS.has(wrapper) &&
+      !KEYWORD_PREFIX.has(word) &&
+      word !== "function"
+    ) {
+      break;
+    }
     // `function NAME` heads a definition; its body is the command.
-    i += wrapper === "function" ? 2 : 1;
+    i += word === "function" ? 2 : 1;
     if (!CMD_WRAPPERS.has(wrapper)) continue;
     while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
       const opt = words[i++];
@@ -1177,7 +1181,13 @@ function shellCommands(text, st = newEvidence()) {
       for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
     }
     const scripts = [];
-    const split = prefix.findIndex((w, i) => w === "-S" && prefix.slice(0, i).includes("env"));
+    const split = prefix.findIndex(
+      (w, i) =>
+        w === "-S" &&
+        prefix
+          .slice(0, i)
+          .some((p) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(p) && p.replace(/^.*\//, "") === "env"),
+    );
     if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
     if (program === "eval")
       scripts.push(
@@ -1199,7 +1209,7 @@ function shellCommands(text, st = newEvidence()) {
     }
     if (SHELLS.has(program) || program === "source" || program === ".") {
       const src = SHELLS.has(program) ? shellScriptSource(words) : { operand: words[1] };
-      if (src.script !== undefined && !item.dyn.has(src.script)) scripts.push(src.script);
+      if (src.script !== undefined) scripts.push(src.script.replace(/\u0000/g, ""));
       else if (src.operand === "\u0000" && item.procSubs.length > 0) {
         for (const body of item.procSubs) {
           const inner = lexShell(body, st, depth + 1).filter((c) => c.kind === "cmd");
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 39cba3f33..9492afb8b 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -1104,16 +1104,20 @@ const KEYWORD_PREFIX = new Set([
  */
 function stripCommandPrefix(words) {
   let i = 0;
-  while (
-    i < words.length &&
-    (/^[A-Za-z_][A-Za-z0-9_]*=/.test(words[i]) ||
-      CMD_WRAPPERS.has(words[i]) ||
-      KEYWORD_PREFIX.has(words[i]) ||
-      words[i] === "function")
-  ) {
-    const wrapper = words[i];
+  while (i < words.length) {
+    const word = words[i];
+    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
+    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
+    if (
+      !isAssign &&
+      !CMD_WRAPPERS.has(wrapper) &&
+      !KEYWORD_PREFIX.has(word) &&
+      word !== "function"
+    ) {
+      break;
+    }
     // `function NAME` heads a definition; its body is the command.
-    i += wrapper === "function" ? 2 : 1;
+    i += word === "function" ? 2 : 1;
     if (!CMD_WRAPPERS.has(wrapper)) continue;
     while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
       const opt = words[i++];
@@ -1178,7 +1182,13 @@ function shellCommands(text, st = newEvidence()) {
       for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
     }
     const scripts = [];
-    const split = prefix.findIndex((w, i) => w === "-S" && prefix.slice(0, i).includes("env"));
+    const split = prefix.findIndex(
+      (w, i) =>
+        w === "-S" &&
+        prefix
+          .slice(0, i)
+          .some((p) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(p) && p.replace(/^.*\//, "") === "env"),
+    );
     if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
     if (program === "eval")
       scripts.push(
@@ -1200,7 +1210,7 @@ function shellCommands(text, st = newEvidence()) {
     }
     if (SHELLS.has(program) || program === "source" || program === ".") {
       const src = SHELLS.has(program) ? shellScriptSource(words) : { operand: words[1] };
-      if (src.script !== undefined && !item.dyn.has(src.script)) scripts.push(src.script);
+      if (src.script !== undefined) scripts.push(src.script.replace(/\u0000/g, ""));
       else if (src.operand === "\u0000" && item.procSubs.length > 0) {
         for (const body of item.procSubs) {
           const inner = lexShell(body, st, depth + 1).filter((c) => c.kind === "cmd");
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 15d7e5fe4..0f7f79d58 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -1094,16 +1094,20 @@ const KEYWORD_PREFIX = new Set([
  */
 function stripCommandPrefix(words) {
   let i = 0;
-  while (
-    i < words.length &&
-    (/^[A-Za-z_][A-Za-z0-9_]*=/.test(words[i]) ||
-      CMD_WRAPPERS.has(words[i]) ||
-      KEYWORD_PREFIX.has(words[i]) ||
-      words[i] === "function")
-  ) {
-    const wrapper = words[i];
+  while (i < words.length) {
+    const word = words[i];
+    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
+    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
+    if (
+      !isAssign &&
+      !CMD_WRAPPERS.has(wrapper) &&
+      !KEYWORD_PREFIX.has(word) &&
+      word !== "function"
+    ) {
+      break;
+    }
     // `function NAME` heads a definition; its body is the command.
-    i += wrapper === "function" ? 2 : 1;
+    i += word === "function" ? 2 : 1;
     if (!CMD_WRAPPERS.has(wrapper)) continue;
     while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
       const opt = words[i++];
@@ -1168,7 +1172,13 @@ function shellCommands(text, st = newEvidence()) {
       for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
     }
     const scripts = [];
-    const split = prefix.findIndex((w, i) => w === "-S" && prefix.slice(0, i).includes("env"));
+    const split = prefix.findIndex(
+      (w, i) =>
+        w === "-S" &&
+        prefix
+          .slice(0, i)
+          .some((p) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(p) && p.replace(/^.*\//, "") === "env"),
+    );
     if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
     if (program === "eval")
       scripts.push(
@@ -1190,7 +1200,7 @@ function shellCommands(text, st = newEvidence()) {
     }
     if (SHELLS.has(program) || program === "source" || program === ".") {
       const src = SHELLS.has(program) ? shellScriptSource(words) : { operand: words[1] };
-      if (src.script !== undefined && !item.dyn.has(src.script)) scripts.push(src.script);
+      if (src.script !== undefined) scripts.push(src.script.replace(/\u0000/g, ""));
       else if (src.operand === "\u0000" && item.procSubs.length > 0) {
         for (const body of item.procSubs) {
           const inner = lexShell(body, st, depth + 1).filter((c) => c.kind === "cmd");
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index 0c6de7cf4..b69a90a99 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -147,7 +147,6 @@
       "*cli.ts tests jump*": "ask",
       "git push --force*": "deny",
       "git push *--force*": "deny",
-      "git push -f*": "deny",
       "git push --force-with-lease*": "ask",
       "git push * --force-with-lease*": "ask",
       "git push --force": "deny",
@@ -156,6 +155,7 @@
       "git push * --force *": "deny",
       "git -* push* --force": "deny",
       "git -* push* --force *": "deny",
+      "git push -f*": "deny",
       "git push -f *": "deny",
       "git push * -f*": "deny",
       "git -* push* -f*": "deny",
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 9ce77227e..086febda1 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -710,16 +710,20 @@ const KEYWORD_PREFIX = new Set([
  */
 function stripCommandPrefix(words) {
   let i = 0;
-  while (
-    i < words.length &&
-    (/^[A-Za-z_][A-Za-z0-9_]*=/.test(words[i]) ||
-      CMD_WRAPPERS.has(words[i]) ||
-      KEYWORD_PREFIX.has(words[i]) ||
-      words[i] === "function")
-  ) {
-    const wrapper = words[i];
+  while (i < words.length) {
+    const word = words[i];
+    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
+    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
+    if (
+      !isAssign &&
+      !CMD_WRAPPERS.has(wrapper) &&
+      !KEYWORD_PREFIX.has(word) &&
+      word !== "function"
+    ) {
+      break;
+    }
     // `function NAME` heads a definition; its body is the command.
-    i += wrapper === "function" ? 2 : 1;
+    i += word === "function" ? 2 : 1;
     if (!CMD_WRAPPERS.has(wrapper)) continue;
     while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
       const opt = words[i++];
@@ -784,7 +788,13 @@ function shellCommands(text, st = newEvidence()) {
       for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
     }
     const scripts = [];
-    const split = prefix.findIndex((w, i) => w === "-S" && prefix.slice(0, i).includes("env"));
+    const split = prefix.findIndex(
+      (w, i) =>
+        w === "-S" &&
+        prefix
+          .slice(0, i)
+          .some((p) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(p) && p.replace(/^.*\//, "") === "env"),
+    );
     if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
     if (program === "eval")
       scripts.push(
@@ -806,7 +816,7 @@ function shellCommands(text, st = newEvidence()) {
     }
     if (SHELLS.has(program) || program === "source" || program === ".") {
       const src = SHELLS.has(program) ? shellScriptSource(words) : { operand: words[1] };
-      if (src.script !== undefined && !item.dyn.has(src.script)) scripts.push(src.script);
+      if (src.script !== undefined) scripts.push(src.script.replace(/\u0000/g, ""));
       else if (src.operand === "\u0000" && item.procSubs.length > 0) {
         for (const body of item.procSubs) {
           const inner = lexShell(body, st, depth + 1).filter((c) => c.kind === "cmd");
diff --git a/dist/install/modules/opencode.js b/dist/install/modules/opencode.js
index 08e4fedd1..eab68ede1 100644
--- a/dist/install/modules/opencode.js
+++ b/dist/install/modules/opencode.js
@@ -230,57 +230,58 @@ export function renderOpencodeJson(templatePath, tracker, provider, cwd = proces
     rendered = rendered.replace(OPENCODE_PROVIDER_KEY_SENTINEL, provider);
     rendered = rendered.replace(OPENCODE_PROVIDER_ENV_VAR_SENTINEL, providerDefaults.envVar);
     rendered = rendered.replace(OPENCODE_PROVIDER_BASE_URL_SENTINEL, providerDefaults.baseURL);
-    // Parse + re-serialize to normalise JSON (removes empty mcp entry if tracker=none)
-    try {
-        const renderedDoc = parseJson(rendered);
-        if (!renderedDoc.ok)
-            return rendered;
-        const parsed = renderedDoc.value;
-        // Clean up empty mcp object when tracker=none
-        const mcp = parsed.mcp;
-        if (mcp && Object.keys(mcp).length === 0) {
-            delete parsed.mcp;
-        }
-        const perm = parsed.permission;
-        if (perm && typeof perm === "object") {
-            const baseBash = perm.bash && typeof perm.bash === "object" && !Array.isArray(perm.bash)
-                ? perm.bash
-                : undefined;
-            perm.bash = buildOpencodeShellPermissions(baseBash);
-        }
-        // Built-in opencode gateways (Zen/Go): opencode resolves the provider from models.dev,
-        // so there is no npm driver and no baseURL — emit a minimal block keyed by the
-        // opencode-side provider id carrying only the apiKey ({env:BKIT_OPENCODE_API_KEY}).
-        if (providerDefaults.builtin) {
-            const pid = providerDefaults.providerId ?? provider;
-            const options = { apiKey: providerDefaults.apiPlaceholder };
-            parsed.provider = { [pid]: { options } };
-            injectOpencodeDerivedAllows(parsed, cwd);
-            return JSON.stringify(parsed, null, 2) + "\n";
-        }
-        // For npm-based custom providers (e.g. openrouter), replace the api-openai provider
-        // block with the npm-driver format: { npm, name, options: { baseURL, apiKey } }
-        if (providerDefaults.npmPackage) {
-            // Every custom provider carries an apiKey as {env:VAR}. opencode rejects an unknown
-            // "api" field, so the block is rebuilt to the npm-driver shape only.
-            const options = {
-                baseURL: providerDefaults.baseURL,
-                apiKey: providerDefaults.apiPlaceholder,
-            };
-            parsed.provider = {
-                [provider]: {
-                    npm: providerDefaults.npmPackage,
-                    name: providerDefaults.displayName ?? provider,
-                    options,
-                },
-            };
-        }
+    // Parse + re-serialize to normalise JSON (removes empty mcp entry if tracker=none).
+    // Fail closed when parsing fails or `buildOpencodeShellPermissions` throws so an allow-all
+    // template never reaches `.opencode/opencode.json`.
+    const renderedDoc = parseJson(rendered);
+    if (!renderedDoc.ok ||
+        typeof renderedDoc.value !== "object" ||
+        renderedDoc.value === null ||
+        Array.isArray(renderedDoc.value)) {
+        throw new Error(`renderOpencodeJson: invalid JSON after rendering ${templatePath}`);
+    }
+    const parsed = renderedDoc.value;
+    // Clean up empty mcp object when tracker=none
+    const mcp = parsed.mcp;
+    if (mcp && Object.keys(mcp).length === 0) {
+        delete parsed.mcp;
+    }
+    const perm = parsed.permission;
+    if (perm && typeof perm === "object") {
+        const baseBash = perm.bash && typeof perm.bash === "object" && !Array.isArray(perm.bash)
+            ? perm.bash
+            : undefined;
+        perm.bash = buildOpencodeShellPermissions(baseBash);
+    }
+    // Built-in opencode gateways (Zen/Go): opencode resolves the provider from models.dev,
+    // so there is no npm driver and no baseURL — emit a minimal block keyed by the
+    // opencode-side provider id carrying only the apiKey ({env:BKIT_OPENCODE_API_KEY}).
+    if (providerDefaults.builtin) {
+        const pid = providerDefaults.providerId ?? provider;
+        const options = { apiKey: providerDefaults.apiPlaceholder };
+        parsed.provider = { [pid]: { options } };
         injectOpencodeDerivedAllows(parsed, cwd);
         return JSON.stringify(parsed, null, 2) + "\n";
     }
-    catch {
-        return rendered;
+    // For npm-based custom providers (e.g. openrouter), replace the api-openai provider
+    // block with the npm-driver format: { npm, name, options: { baseURL, apiKey } }
+    if (providerDefaults.npmPackage) {
+        // Every custom provider carries an apiKey as {env:VAR}. opencode rejects an unknown
+        // "api" field, so the block is rebuilt to the npm-driver shape only.
+        const options = {
+            baseURL: providerDefaults.baseURL,
+            apiKey: providerDefaults.apiPlaceholder,
+        };
+        parsed.provider = {
+            [provider]: {
+                npm: providerDefaults.npmPackage,
+                name: providerDefaults.displayName ?? provider,
+                options,
+            },
+        };
     }
+    injectOpencodeDerivedAllows(parsed, cwd);
+    return JSON.stringify(parsed, null, 2) + "\n";
 }
 /**
  * Append derived allows for the consumer's resolved network allowlist (OpenCode
diff --git a/dist/install/shell-permissions.js b/dist/install/shell-permissions.js
index 4a5f16854..b7d8fed5d 100644
--- a/dist/install/shell-permissions.js
+++ b/dist/install/shell-permissions.js
@@ -234,12 +234,9 @@ function appendOpencodeDenyEntries(out, rule) {
         out[`git ${sub} ${lf}*`] = "deny";
         out[`git ${sub} *${lf}*`] = "deny";
     }
-    for (const sf of rule.shortFlags) {
-        out[`git ${sub} -${sf}*`] = "deny";
-    }
     // OpenCode uses last-match-wins: lease-guarded pushes override the broad `*--force*`
     // glob above, while exact `--force` / `-f` / `+refspec` globs below still deny combined
-    // force flags (`git push --force-with-lease --force` or `git push --force --no-verify`).
+    // force flags (`git push --force-with-lease --force` or `git push -fu ... --force-with-lease`).
     out[`git ${sub} ${rule.leaseFlag}*`] = "ask";
     out[`git ${sub} * ${rule.leaseFlag}*`] = "ask";
     for (const lf of rule.longFlags) {
@@ -251,6 +248,7 @@ function appendOpencodeDenyEntries(out, rule) {
         out[`git -* ${sub}* ${lf} *`] = "deny";
     }
     for (const sf of rule.shortFlags) {
+        out[`git ${sub} -${sf}*`] = "deny";
         out[`git ${sub} -${sf} *`] = "deny";
         out[`git ${sub} * -${sf}*`] = "deny";
         out[`git -* ${sub}* -${sf}*`] = "deny";
@@ -381,6 +379,7 @@ const CANONICAL_REPRESENTATIVES = [
     { cmd: "git push -f origin main", expect: "deny" },
     { cmd: "git push origin dev --force", expect: "deny" },
     { cmd: "git push -uf origin dev", expect: "deny" },
+    { cmd: "git push -fu origin feat --force-with-lease", expect: "deny" },
     { cmd: "git push origin +dev", expect: "deny" },
     { cmd: "git -C ../x push --force", expect: "deny" },
     { cmd: "git push --force --no-verify", expect: "deny" },
diff --git a/dist/install/write.js b/dist/install/write.js
index 473a8a6b2..0aef42d76 100644
--- a/dist/install/write.js
+++ b/dist/install/write.js
@@ -738,6 +738,10 @@ export const RETIRED_DRIVER_HASHES = {
     ".codex/hooks/bkit-guardrails.cjs": [
         "ec25ae7605b88dcf63910914b42c1149cb36c9ba7deaaf0e0bec272fb331af19",
     ],
+    // 6.2.0: 2-argument `bkitGuardrails(tool, args)` driver drops `sessionID` on every call.
+    ".opencode/plugin/bkit-guardrails.js": [
+        "1ce76d35288a8827d609c7bdcdf3bf1b7dfdcad5cade7ea7fd9f7bfbf53c6601",
+    ],
 };
 const ANTIGRAVITY_DRIVER_FIX = {
     isStale: (driver) => driver.includes("hookSpecificOutput"),
@@ -762,6 +766,10 @@ const EDITED_DRIVER_FIXES = {
         isStale: (driver) => !driver.includes('"hold"'),
         fix: 'does not handle the `hold` verdict, so Codex runs the first call of every ask-tier command (`git reset`, `git stash`, `git push`) instead of blocking it once. When `bkitGuardrails()` returns `{ verdict: "hold", reason }`, emit `{ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: result.reason } }` as for `deny`, or delete the file and re-run `bkit install` to get bkit\'s driver.',
     },
+    ".opencode/plugin/bkit-guardrails.js": {
+        isStale: (driver) => !driver.includes("sessionID"),
+        fix: "does not forward `sessionID` to `bkitGuardrails(tool, args, sessionID)`, so held ask-tier and secret-read commands share one bucket across sessions. Pass `hookInput?.sessionID` (v1) and `event?.sessionID` (v2) as the third argument to `bkitGuardrails()`, or delete the file and re-run `bkit install --opencode` to get bkit's driver.",
+    },
 };
 /** The text outside a file's single managed block, or null without exactly one block. */
 export function driverText(content, markerStyle) {
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 1cdca54fe..eb3a5f2d7 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -535,3 +535,5 @@
 {"schema":3,"ts":1796137305051,"firstTs":1796137305051,"updates":1,"kind":"deferral","key":"1019-git-rules-shell-challenge-low-bkit-core-engine-install-write-ts-528","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1019-git-rules-shell"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`retiredStem` leaves `)` attached on `Bash(git push --force-with-lease:*)`, so `findRetiredSettingsEntries` silently misses edited look-alikes during `bkit upgrade`","description":"LOW build challenge finding at .bkit/core/engine/install/write.ts:528: `retiredStem` leaves `)` attached on `Bash(git push --force-with-lease:*)`, so `findRetiredSettingsEntries` silently misses edited look-alikes during `bkit upgrade`. Done when: `retiredStem` in `.bkit/core/engine/install/write.ts` (and rebuilt `dist/install/write.js`) strips `(?::\\*|\\*)\\)$` as well as a trailing `*` (`entry.value.replace(/(?::\\*|\\*)\\)$|\\*$/, \"\")`), so `findRetiredSettingsEntries` reports edited variants such as `Bash(git push --force-with-lease origin:*)` and `Bash(git push --force-with-leaseX:*)` in `edited` without removing them or false-matching unrelated `Bash(...)` entries","source":".bkit/core/engine/install/write.ts:528","status":"OPEN"}
 {"schema":3,"ts":1796168992226,"firstTs":1796168992226,"updates":1,"kind":"deferral","key":"1019-git-rules-shell-challenge-low-bkit-core-codex-hooks-bkit-guardrails-cjs-86","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1019-git-rules-shell"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Codex hold-once retry key collapses omitted or relative `cwd` across repos and holds non-canonical same-directory retries twice","description":"LOW build challenge finding at .bkit/core/.codex/hooks/bkit-guardrails.cjs:86: Codex hold-once retry key collapses omitted or relative `cwd` across repos and holds non-canonical same-directory retries twice. Done when: `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs` (and its `.codex/hooks/bkit-guardrails.cjs` mirror) normalizes the working directory with `path.resolve(ctx && typeof ctx.cwd === \"string\" && ctx.cwd ? ctx.cwd : process.cwd())` (matching `newEvidence` in `.bkit/core/hooks/guardrails-shell.js:340` and `normalizeIdentity` in `.bkit/core/hooks/gateguard-engine.js:167`) before building the `adviseOnceDelivery` signature, so omitted `payload.cwd` and relative `cwd: \".\"` isolate holds by each process's actual directory and a trailing-slash or `/./` retry in the same directory passes on the second call per `.bkit/core/.bkit/providers.md` § Permissions / auto-approve and `docs/decisions.jsonl` (`guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables`)","source":".bkit/core/.codex/hooks/bkit-guardrails.cjs:86","status":"OPEN"}
 {"schema":3,"ts":1796168992229,"firstTs":1796168992229,"updates":1,"kind":"deferral","key":"1019-git-rules-shell-challenge-low-bkit-core-engine-install-modules-index-integration-test-ts-843","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1019-git-rules-shell"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`codexVerdict` in `index.integration.test.ts` omits `TMPDIR` isolation, permanently leaking ~49 orphaned `codex-ask` retry files per run into the real per-user OS temp directory","description":"LOW build challenge finding at .bkit/core/engine/install/modules/index.integration.test.ts:843: `codexVerdict` in `index.integration.test.ts` omits `TMPDIR` isolation, permanently leaking ~49 orphaned `codex-ask` retry files per run into the real per-user OS temp directory. Done when: `codexVerdict` in `.bkit/core/engine/install/modules/index.integration.test.ts` passes `env: { ...process.env, TMPDIR: ..., TMP: ..., TEMP: ... }` pointing to a subdirectory under `GENERATED` (cleaned up by the existing `afterAll`), matching `guardrails-parity.integration.test.ts:65`, so running the permissions-parity suite leaves zero `codex-ask.perm-parity-codex-*.json` files in `os.tmpdir()/bkit-antigravity-retry-<uid>/` (which has no TTL per `.bkit/core/hooks/antigravity-hook.js:289-291`)","source":".bkit/core/engine/install/modules/index.integration.test.ts:843","status":"OPEN"}
+{"schema":3,"ts":1796199035445,"firstTs":1796199035445,"updates":1,"kind":"deferral","key":"1006-make-shell-hooks-challenge-low-bkit-core-engine-install-shell-permissions-ts-373","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1006-make-shell-hooks"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`appendOpencodeDenyEntries` emits broad `git push --force*` and `git push *--force*` globs that hard-deny valid non-force commands such as `git push --force-if-includes origin feat` on OpenCode while `classifyShell` and Claude return `ask`","description":"LOW build challenge finding at .bkit/core/engine/install/shell-permissions.ts:373: `appendOpencodeDenyEntries` emits broad `git push --force*` and `git push *--force*` globs that hard-deny valid non-force commands such as `git push --force-if-includes origin feat` on OpenCode while `classifyShell` and Claude return `ask`. Done when: `appendOpencodeDenyEntries` in `.bkit/core/engine/install/shell-permissions.ts` keeps `git push --force-if-includes*` and `git push * --force-if-includes*` at `\"ask\"` ahead of exact `--force` / `-f` / `+refspec` deny globs (or drops the redundant un-bounded `--force*` / `*--force*` entries in favour of the exact `--force` globs on lines 385-390), `CANONICAL_REPRESENTATIVES` asserts `git push --force-if-includes origin feat` returns `\"ask\"` across all three surfaces, `dist/install/shell-permissions.js` is rebuilt, and `.opencode/opencode.json` / `.bkit/instructions.md` are regenerated (per `docs/decisions.jsonl` `1006-settings-rows-generated-from-hook-tables` and `.bkit/core/.bkit/providers.md` § Guardrails)","source":".bkit/core/engine/install/shell-permissions.ts:373","status":"OPEN"}
+{"schema":3,"ts":1796199035446,"firstTs":1796199035446,"updates":1,"kind":"deferral","key":"1006-make-shell-hooks-challenge-low-bkit-core-opencode-plugin-bkit-guardrails-js-45","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1006-make-shell-hooks"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"OpenCode hold-once cache retains abandoned holds indefinitely across unrelated commands and missing-session calls","description":"LOW build challenge finding at .bkit/core/.opencode/plugin/bkit-guardrails.js:45: OpenCode hold-once cache retains abandoned holds indefinitely across unrelated commands and missing-session calls. Done when: `.bkit/core/.opencode/plugin/bkit-guardrails.js` stores at most one active pending hold per `(sessionID, workdir)` with a bounded retry TTL and clears a session's prior pending hold whenever a different held command is evaluated (matching Codex's single-slot retry semantics), rendered mirrors are refreshed, and calling a held command A followed by a different held command B invalidates A's pending hold so a later call to A is held again rather than executing immediately.","source":".bkit/core/.opencode/plugin/bkit-guardrails.js:45","status":"OPEN"}
diff --git a/docs/migrations.md b/docs/migrations.md
index f3ece3215..e8a5364d7 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -22,6 +22,7 @@
 | Moved `bkit-*` hook entries pruned across events | `.bkit/core/engine/install/write.ts` (`pruneMovedBkitHooks`, called by `mergeManagedJson` and `writeTier2JsonContained`) | A `bkit-*` hook command in `hooks.<event>` of a managed hooks file (such as `bkit-rules.cjs` under `PreToolUse` in `.agents/plugins/bkit/hooks.json`) when `template.hooks` places that `bkit-*` file under another event (`SessionStart`) and no longer under `<event>` → stripped before `deepContains` and during `mergeManagedJson`, dropping emptied groups while keeping consumer hooks in the same or sibling groups. Dry run records the same update. | 6.1.0-6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired Claude Code guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.claude/hooks/bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 5.0.0-6.1.x driver (`dae41b58…`, which emits only `additionalContext`) or the 6.2.0 driver (`e53df0b2…`, which emits `permissionDecision` only for `"deny"` and drops `{ verdict: "ask" }`) → whole file replaced with the current template (`permissionDecision: result.verdict` for `"deny"` and `"ask"`). An edited driver is kept; when it lacks `permissionDecision:` or `"ask"` handling, install / upgrade prints the emit to add. | 5.0.0-6.2.0 | `.bkit/core/engine/install/write.test.ts` (fixture `tests/fixtures/claude-6.1.1/`); `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired Codex guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.codex/hooks/bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 6.2.0 driver, which turns every non-deny verdict into advisory context and so would run a `hold` verdict (the first call of an ask-tier command) → whole file replaced with the current template (`deny` and `hold` both emit `permissionDecision: "deny"`). An edited driver is kept; when it has no `"hold"` handling, install / upgrade prints the emit to add. | 6.2.0 | `.bkit/core/engine/install/write.test.ts` (fixture `tests/fixtures/codex-6.2.0/`) |
+| Retired OpenCode guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.opencode/plugin/bkit-guardrails.js` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 6.2.0 driver (`1ce76d35…`, which calls `bkitGuardrails(tool, args)` without `sessionID` so held ask-tier and secret-read commands share one bucket across sessions) → whole file replaced with the current template (forwards `hookInput?.sessionID` and `event?.sessionID` to `bkitGuardrails(tool, args, sessionID)`). An edited driver is kept; when it has no `sessionID` forwarding, install / upgrade prints the argument to add. | 6.2.0 | `.bkit/core/engine/install/write.test.ts` |
 | Lite workflows retired | `.bkit/core/engine/install/modules/core.ts` (`migrateRetiredLite`, called by `runBkitDocs`); `.bkit/core/engine/commands/install/uninstall.ts` (`CORE_TEMPLATE_DOCTRINE`) | Managed block stripped from `.bkit/lite.md` and `.agents/shortcuts.md`; consumer lines below `<!-- bkit:end -->` (minus the seeded `## Project Lite Workflows` / `## Project Shortcuts` headings) merge into `.bkit/lite.md` under the first line `<!-- bkit:retired-lite-stub -->`; the file is deleted when no lines remain; `.agents/shortcuts.md` deleted. A file with the sentinel and no managed block is the retired stub: silent, no write. No single managed block and no sentinel → left in place; install / upgrade prints the fix. Uninstall strips `.agents/shortcuts.md` like any managed doc and never touches the stub. | 5.1.0-6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Network allowlist moved to `.bkit/allowlist.json` | `.bkit/core/engine/install/network-allowlist.ts` (`writeNetworkAllowlist`, called by `runCoreModule` and `renderManagedOutputs`) | `.cursor/allowlist.json` whose path `.bkit/version` `canonicalHashes` records → deleted, because bkit owned the whole file and `.bkit/allowlist.json` replaces it. The hash prunes on the same run. An unrecorded file is left alone. | up to 5.2.4 | `.bkit/core/engine/install/network-allowlist.test.ts`; `.bkit/core/engine/install/modules/index.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired dev lock deleted | `.bkit/core/engine/install/modules/core.ts` (`migrateRetiredDevLock`, called by `runBkitDocs`) | `.bkit/.dev.lock` (a file; the repo-wide dev lock nothing reads any more) → deleted. A directory at that path is left alone. | up to 5.3.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
