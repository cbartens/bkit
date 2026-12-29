diff --git a/.bkit/core/.bkit/install.md b/.bkit/core/.bkit/install.md
index 91be9a5d2..c2fdf66aa 100644
--- a/.bkit/core/.bkit/install.md
+++ b/.bkit/core/.bkit/install.md
@@ -471,7 +471,7 @@ Use `bkit doctor` to:
 - Surface the `bkit-version-pin-stale` advisory (installed version ahead of `.bkit/version`).
 - Preview all the advisories `bkit install` would show after install, without triggering writes.
 - Verify the environment is ready before `bkit install` on a new machine.
-- Check Antigravity host diagnostics (`agy` binary on `PATH` and `.agents/plugins/bkit/hooks.json` presence) when Antigravity is installed.
+- Check host diagnostics for every installed host, and for each host whose module flag you pass: its CLI binary on `PATH` and the presence of the config or hook files bkit installs for it.
 - Detect macOS GUI-isolation (`bkit cursor` / `bkit opencode` / `bkit antigravity`): see `.bkit/providers.md` § macOS GUI-isolation.
 
 `bkit doctor` always exits 0. When it finds advisories, it prints them in the same checklist banner format as `bkit install`. When it finds none, it prints `[bkit-doctor] No advisories found.`
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index adb58666a..753184f50 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -330,6 +330,24 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 | Manager | CLI: `agy --model gemini-4-neon-high`. App 2.0: `gemini-4-neon` at `high` thinking. |
 | Subagent delegation | Resolve the effective `model` and `effort` from `.agents/plugins/bkit/agents/<name>.md` and any explicit dispatch pin. Spawn through `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort; otherwise spawn through `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) and repeat `<model>-<effort>` in the brief (if `swarm` is unavailable, report the missing `<model>-<effort>` and leave the role pending). Never pass `Model: "pro"` to `invoke_subagent`, because `"pro"` resolves to `gemini-4-hydrogen` and downgrades `gemini-4-carbon` and `gemini-4-neon`. |
 
+**Cursor session setup:** the orchestrator runs on the session model. Subagents ignore it, because each `.cursor/agents/*.md` sets its own `model:` and `effort:`.
+
+<!-- prettier-ignore -->
+| Goal | How |
+| --- | --- |
+| Workflow model | Select the `Cursor` cell above (`cursor-grok-4.5-high`) in the Cursor chat model picker before the first prompt → `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`, `/bkit-ship`. |
+| Manager | The same `cursor-grok-4.5-high`, because Cursor sets effort in the model-ID suffix. |
+| CLI | `cursor-agent --model cursor-grok-4.5-high` or `agent --model cursor-grok-4.5-high`, whichever binary is on `PATH`. |
+
+**OpenCode session setup:** the orchestrator runs on the session model. Subagents ignore it, because each `.opencode/agents/*.md` sets its own `model:`.
+
+<!-- prettier-ignore -->
+| Goal | How |
+| --- | --- |
+| Workflow model | Pick the installed provider's cell above, prefixed with the provider: `openrouter/deepseek/deepseek-v4.1-flash-1017`, `ollama/deepseek-v4.1-flash:1017`, `opencode/deepseek-v4.1-flash` (Zen) or `opencode-go/deepseek-v4.1-flash` (Go). Select it in the OpenCode TUI model picker, or set it as the top-level `model` in `.opencode/opencode.json`, before `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`, `/bkit-ship`. |
+| Manager | The same model, because the OpenCode columns pin one model for every row. |
+| One headless run | `opencode run -m <provider>/<model> "<message>"`. The interactive `opencode` command has no model flag. |
+
 ## Design Phase
 
 <!-- prettier-ignore -->
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 69e1c28eb..a11e8594a 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1936,7 +1936,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test; `Accept` writes a `TEST EXCEPTION`. Asked once per run. |
 
 - **The report, never the exit code:** a misspelled path, a syntax error, and an import of unwritten code all exit non-zero like a real failure; a test-name filter matching nothing exits 0 with the test skipped. Only the named test's own outcome counts, except that when no case carries the planned name and the report holds no case, or every case is non-passing with a name containing the file's stem, the file is `red-not-loaded` (per-runner commands: `docs/testing.md` § Test first): the tests step writes no source, so an import of unwritten code is the expected shape of a red.
-- **Each planned test case is locked, not its file:** `steps finish` compares every recorded planned test with its baseline and refuses any code-step change, including formatting, with exit 11. Its `problem` names the test and recorded red, gives a `git show` command, and directs the agent to restore those lines while preserving other source edits. The workflow passes that problem unchanged in one re-ask, then takes Failure Path on another refusal. Other tests, helpers and new tests in the file remain editable. A missing recorded block is derived from the stored blob, falling back to the whole file only when no block can be found.
+- **Each planned test case is locked, not its file:** `steps finish` compares every recorded planned test with its baseline and refuses any code-step change, including formatting, with exit 11. Its `problem` names the test and recorded red, gives a `git show` command, and directs the agent to restore those lines while preserving other source edits. The workflow passes that problem unchanged in one re-ask, then takes Failure Path on another refusal. Other tests, helpers and new tests in the file remain editable. A missing recorded block is derived from the stored blob, falling back to the whole file only when no block can be found. A red recorded before the active run started, with no `workflow-failed` row since, is compared with the test's lines at the active run's `workflow-started` `parentSha` when those differ and that commit is readable, and the refusal then names those run-start lines.
 - **Literal names:** a planned name must be a `<testcase name>` the repo's `bkit:test:file` writes (red and green match a case whose name equals it or ends with ` {name}`); a runner that reports one case per file means the plan names the file (per-runner commands: `docs/testing.md` § Test first). The lock finds a test by its name, so a new planned test carries its name as a literal string. A plan may name a test by its suite path as a JUnit report does (`suite > test`); red and green match that path as a suffix of the case name, and the lock finds the test by the last `>` segment when no line carries the whole path, before it tries an each-title against the whole path. A name found no way (a `${…}` template string, a table held in a variable, `@pytest.mark.parametrize`) locks the whole file. An existing test titled by an `it.each` / `test.each` / `describe.each` template (an each-title) is found by the name the runner reports, at the first title where all three hold, test lines in file order before suite lines:
   - the title is the first argument of the curried call: the text before it, spaces ignored, ends with `)(` or a backtick and `(`, on its line or, when the title opens its line, on the line before;
   - the table opens inside the test's lines: when the call's first line starts with `]`, `)`, `}` or a backtick, the lines start at the nearest earlier line of the same indent, past deeper or blank lines only;
diff --git a/.bkit/core/engine/commands/install/doctor.test.ts b/.bkit/core/engine/commands/install/doctor.test.ts
index 43489af41..b446a7341 100644
--- a/.bkit/core/engine/commands/install/doctor.test.ts
+++ b/.bkit/core/engine/commands/install/doctor.test.ts
@@ -209,6 +209,96 @@ describe("runStatus — read-only host/provider status", () => {
       "antigravity: INSTALLED  (provider: google / model: none pinned in .agents/plugins/bkit/agents/)",
     );
   });
+
+  const writeMdAgent = (agentsRelDir: string, name: string, model: string | null): void => {
+    const dir = path.join(cwd, agentsRelDir);
+    fs.mkdirSync(dir, { recursive: true });
+    const modelLine = model === null ? "" : `model: ${model}\n`;
+    fs.writeFileSync(
+      path.join(dir, name),
+      `---\nname: ${name.replace(/\.md$/, "")}\ndescription: Test agent.\n${modelLine}effort: high\n---\n\nBody.\n`,
+      "utf-8",
+    );
+  };
+
+  it("runStatus summarizes claude agent model pins", () => {
+    fs.mkdirSync(path.join(cwd, ".claude"), { recursive: true });
+    fs.writeFileSync(
+      path.join(cwd, ".claude", "settings.json"),
+      JSON.stringify({ model: "claude-opus-4-8" }),
+      "utf-8",
+    );
+    writeMdAgent(".claude/agents", "bkit-a.md", "claude-opus-5-5");
+    writeMdAgent(".claude/agents", "bkit-b.md", "claude-opus-5-5");
+    writeMdAgent(".claude/agents", "bkit-c.md", "claude-sonnet-5");
+    writeMdAgent(".claude/agents", "bkit-d.md", null);
+    runStatus(cwd, "[bkit]");
+    expect(out()).toContain(
+      "claude:  INSTALLED  (provider: anthropic / claude-opus-4-8; models: claude-opus-5-5 (2 agents), claude-sonnet-5 (1 agent))",
+    );
+
+    logSpy.mockClear();
+    fs.rmSync(path.join(cwd, ".claude", "agents"), { recursive: true, force: true });
+    runStatus(cwd, "[bkit]");
+    expect(out()).toContain(
+      "claude:  INSTALLED  (provider: anthropic / claude-opus-4-8; model: none pinned in .claude/agents/)",
+    );
+  });
+
+  it("runStatus summarizes cursor agent model pins", () => {
+    writeMdAgent(".cursor/agents", "bkit-a.md", "cursor-grok-4.5-high");
+    writeMdAgent(".cursor/agents", "bkit-b.md", "cursor-grok-4.5-high");
+    writeMdAgent(".cursor/agents", "bkit-c.md", "cursor-composer-2");
+    writeMdAgent(".cursor/agents", "bkit-d.md", null);
+    runStatus(cwd, "[bkit]");
+    expect(out()).toContain(
+      "cursor:  INSTALLED  (provider: cursor / models: cursor-grok-4.5-high (2 agents), cursor-composer-2 (1 agent))",
+    );
+
+    logSpy.mockClear();
+    fs.rmSync(path.join(cwd, ".cursor", "agents"), { recursive: true, force: true });
+    writeMdAgent(".cursor/agents", "bkit-only.md", "cursor-grok-4.5-high");
+    runStatus(cwd, "[bkit]");
+    expect(out()).toContain("cursor:  INSTALLED  (provider: cursor / model: cursor-grok-4.5-high)");
+  });
+
+  const writeTomlAgent = (name: string, model: string | null): void => {
+    const dir = path.join(cwd, ".codex", "agents");
+    fs.mkdirSync(dir, { recursive: true });
+    const modelLine = model === null ? "" : `model = "${model}"\n`;
+    fs.writeFileSync(
+      path.join(dir, name),
+      `# <!-- bkit:managed -->\nname = "${name.replace(/\.toml$/, "")}"\ndescription = "Test agent."\n${modelLine}model_reasoning_effort = "high"\ndeveloper_instructions = """\n**Role:** Test agent.\n\nmodel = "ignored-model"\n"""\n`,
+      "utf-8",
+    );
+  };
+
+  it("runStatus summarizes codex agent model pins from toml", () => {
+    const dir = path.join(cwd, ".codex", "agents");
+    writeTomlAgent("bkit-a.toml", "gpt-6.1-sol");
+    writeTomlAgent("bkit-b.toml", "gpt-6.1-sol");
+    writeTomlAgent("bkit-c.toml", "gpt-6.1-mini");
+    // Only the `developer_instructions` text names a model here: no pin to count.
+    writeTomlAgent("bkit-d.toml", null);
+    // A frontmatter-style `.md` file in the Codex agents dir is not a Codex agent.
+    fs.writeFileSync(path.join(dir, "notes.md"), "---\nmodel: md-ignored\n---\n", "utf-8");
+    runStatus(cwd, "[bkit]");
+    const o = out();
+    expect(o).toContain(
+      "codex:   INSTALLED  (provider: openai / models: gpt-6.1-sol (2 agents), gpt-6.1-mini (1 agent))",
+    );
+    expect(o).not.toContain("ignored-model");
+    expect(o).not.toContain("md-ignored");
+
+    logSpy.mockClear();
+    fs.rmSync(dir, { recursive: true, force: true });
+    fs.mkdirSync(dir, { recursive: true });
+    writeTomlAgent("bkit-d.toml", null);
+    runStatus(cwd, "[bkit]");
+    expect(out()).toContain(
+      "codex:   INSTALLED  (provider: openai / model: none pinned in .codex/agents/)",
+    );
+  });
 });
 
 describe("readOpencodeModelPins / formatOpencodeModelPins", () => {
@@ -315,4 +405,116 @@ describe("runDoctor — antigravity host diagnostics", () => {
     expect(flagOut).toContain("agy binary: NOT FOUND");
     expect(flagOut).toMatch(/\.agents\/plugins\/bkit\/hooks\.json[^\n]*\bABSENT\b/);
   });
+
+  const mockWhich = (found: Readonly<Record<string, string>>): void => {
+    spawnSync.mockImplementation((cmd: string, args?: readonly string[]) => {
+      const name = args?.[0];
+      if (cmd === "which" && name !== undefined && Object.hasOwn(found, name)) {
+        return { status: 0, stdout: `${found[name]}\n`, stderr: "" };
+      }
+      return { status: 1, stdout: "", stderr: "" };
+    });
+  };
+
+  it("runDoctor prints claude host diagnostics when claude is installed", async () => {
+    await runDoctor(new Set(), null);
+    expect(out()).not.toContain("--- claude host diagnostics ---");
+
+    logSpy.mockClear();
+    fs.mkdirSync(path.join(cwd, ".claude", "agents"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, ".claude", "settings.json"), "{}", "utf-8");
+    mockWhich({ claude: "/usr/local/bin/claude" });
+    await runDoctor(new Set(), null);
+    const foundOut = out();
+    expect(foundOut).toContain("--- claude host diagnostics ---");
+    expect(foundOut).toContain("claude binary: FOUND (/usr/local/bin/claude)");
+    expect(foundOut).toContain(".claude/settings.json: PRESENT");
+
+    logSpy.mockClear();
+    fs.unlinkSync(path.join(cwd, ".claude", "settings.json"));
+    mockWhich({});
+    await expect(runDoctor(new Set(), null)).resolves.toBeUndefined();
+    const missingOut = out();
+    expect(missingOut).toContain("--- claude host diagnostics ---");
+    expect(missingOut).toContain("claude binary: NOT FOUND");
+    expect(missingOut).toContain(".claude/settings.json: ABSENT (run: bkit install --claude)");
+
+    logSpy.mockClear();
+    fs.rmSync(path.join(cwd, ".claude"), { recursive: true, force: true });
+    await expect(runDoctor(new Set(["claude"]), null)).resolves.toBeUndefined();
+    const flagOut = out();
+    expect(flagOut).toContain("--- claude host diagnostics ---");
+    expect(flagOut).toContain("claude binary: NOT FOUND");
+    expect(flagOut).toContain(".claude/settings.json: ABSENT (run: bkit install --claude)");
+  });
+
+  it("runDoctor prints codex host diagnostics when codex is installed", async () => {
+    await runDoctor(new Set(), null);
+    expect(out()).not.toContain("--- codex host diagnostics ---");
+
+    logSpy.mockClear();
+    fs.mkdirSync(path.join(cwd, ".codex", "agents"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, ".codex", "hooks.json"), '{"hooks":{}}', "utf-8");
+    mockWhich({ codex: "/usr/local/bin/codex" });
+    await runDoctor(new Set(), null);
+    const hooksOnlyOut = out();
+    expect(hooksOnlyOut).toContain("--- codex host diagnostics ---");
+    expect(hooksOnlyOut).toContain("codex binary: FOUND (/usr/local/bin/codex)");
+    expect(hooksOnlyOut).toContain(".codex/hooks.json: PRESENT");
+    expect(hooksOnlyOut).toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");
+
+    logSpy.mockClear();
+    fs.unlinkSync(path.join(cwd, ".codex", "hooks.json"));
+    fs.writeFileSync(path.join(cwd, ".codex", "config.toml"), 'model = "gpt-6.1-sol"\n', "utf-8");
+    mockWhich({});
+    await expect(runDoctor(new Set(), null)).resolves.toBeUndefined();
+    const configOnlyOut = out();
+    expect(configOnlyOut).toContain("--- codex host diagnostics ---");
+    expect(configOnlyOut).toContain("codex binary: NOT FOUND");
+    expect(configOnlyOut).toContain(".codex/hooks.json: ABSENT (run: bkit install --codex)");
+    expect(configOnlyOut).toContain(".codex/config.toml: PRESENT");
+
+    logSpy.mockClear();
+    fs.rmSync(path.join(cwd, ".codex"), { recursive: true, force: true });
+    await expect(runDoctor(new Set(["codex"]), null)).resolves.toBeUndefined();
+    const flagOut = out();
+    expect(flagOut).toContain("--- codex host diagnostics ---");
+    expect(flagOut).toContain(".codex/hooks.json: ABSENT (run: bkit install --codex)");
+    expect(flagOut).toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");
+  });
+
+  it("runDoctor prints cursor host diagnostics when cursor is installed", async () => {
+    await runDoctor(new Set(), null);
+    expect(out()).not.toContain("--- cursor host diagnostics ---");
+
+    logSpy.mockClear();
+    fs.mkdirSync(path.join(cwd, ".cursor", "agents"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, ".cursor", "hooks.json"), '{"hooks":{}}', "utf-8");
+    mockWhich({ agent: "/usr/local/bin/agent" });
+    await runDoctor(new Set(), null);
+    const agentOut = out();
+    expect(agentOut).toContain("--- cursor host diagnostics ---");
+    // Two separate lines: `cursor-agent binary: ...` must not satisfy the `agent binary:` check.
+    expect(agentOut).toMatch(/^\[bkit-doctor\] cursor-agent binary: NOT FOUND/m);
+    expect(agentOut).toMatch(/^\[bkit-doctor\] agent binary: FOUND \(\/usr\/local\/bin\/agent\)$/m);
+    expect(agentOut).toContain(".cursor/hooks.json: PRESENT");
+
+    logSpy.mockClear();
+    fs.unlinkSync(path.join(cwd, ".cursor", "hooks.json"));
+    mockWhich({ "cursor-agent": "/usr/local/bin/cursor-agent" });
+    await expect(runDoctor(new Set(), null)).resolves.toBeUndefined();
+    const cursorAgentOut = out();
+    expect(cursorAgentOut).toMatch(
+      /^\[bkit-doctor\] cursor-agent binary: FOUND \(\/usr\/local\/bin\/cursor-agent\)$/m,
+    );
+    expect(cursorAgentOut).toMatch(/^\[bkit-doctor\] agent binary: NOT FOUND/m);
+    expect(cursorAgentOut).toContain(".cursor/hooks.json: ABSENT (run: bkit install --cursor)");
+
+    logSpy.mockClear();
+    fs.rmSync(path.join(cwd, ".cursor"), { recursive: true, force: true });
+    await expect(runDoctor(new Set(["cursor"]), null)).resolves.toBeUndefined();
+    const flagOut = out();
+    expect(flagOut).toContain("--- cursor host diagnostics ---");
+    expect(flagOut).toContain(".cursor/hooks.json: ABSENT (run: bkit install --cursor)");
+  });
 });
diff --git a/.bkit/core/engine/commands/install/doctor.ts b/.bkit/core/engine/commands/install/doctor.ts
index 415ce5830..eab9bcd19 100644
--- a/.bkit/core/engine/commands/install/doctor.ts
+++ b/.bkit/core/engine/commands/install/doctor.ts
@@ -32,7 +32,21 @@ export interface OpencodeModelPin {
   agents: number;
 }
 
-function readAgentModelPins(agentsDir: string): OpencodeModelPin[] {
+/** `.md` agents pin `model:` in frontmatter; `.toml` agents (Codex) pin a top-level `model = "<id>"`. */
+type AgentFileKind = ".md" | ".toml";
+
+function readMdModelPin(text: string): string | undefined {
+  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
+  return fm ? parseFrontmatter(fm[1]).get("model")?.trim() : undefined;
+}
+
+/** Only the keys before `developer_instructions` are top-level, so its text never counts. */
+function readTomlModelPin(text: string): string | undefined {
+  const head = text.split(/^developer_instructions\b/m)[0];
+  return head.match(/^model\s*=\s*"([^"]*)"\s*$/m)?.[1]?.trim();
+}
+
+function readAgentModelPins(agentsDir: string, kind: AgentFileKind = ".md"): OpencodeModelPin[] {
   if (
     !fs.existsSync(agentsDir) ||
     !fs.statSync(agentsDir, { throwIfNoEntry: false })?.isDirectory()
@@ -43,15 +57,14 @@ function readAgentModelPins(agentsDir: string): OpencodeModelPin[] {
   if (!dir.ok) return [];
   const counts = new Map<string, number>();
   for (const name of dir.names) {
-    if (!name.endsWith(".md")) continue;
+    if (!name.endsWith(kind)) continue;
     const filePath = path.join(agentsDir, name);
     if (!fs.existsSync(filePath) || !fs.statSync(filePath, { throwIfNoEntry: false })?.isFile()) {
       continue;
     }
     const read = readTextFile(filePath);
     if (!read.ok) continue;
-    const fm = read.text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
-    const model = fm ? parseFrontmatter(fm[1]).get("model")?.trim() : undefined;
+    const model = kind === ".toml" ? readTomlModelPin(read.text) : readMdModelPin(read.text);
     if (model) counts.set(model, (counts.get(model) ?? 0) + 1);
   }
   return [...counts]
@@ -102,14 +115,24 @@ export function runStatus(cwd: string, logPrefix: string): void {
       if (settings.model) claudeModel = settings.model;
     }
   }
+  const claudePins = formatAgentModelPins(
+    readAgentModelPins(path.join(claudeDir, "agents")),
+    ".claude/agents",
+  );
   console.log(
-    `${logPrefix} claude:  ${claudePresent ? "INSTALLED" : "absent"}  (provider: anthropic / ${claudeModel})`,
+    `${logPrefix} claude:  ${claudePresent ? `INSTALLED  (provider: anthropic / ${claudeModel}; ${claudePins})` : `absent  (provider: anthropic / ${claudeModel})`}`,
   );
 
   // --- cursor host ---
   const cursorDir = path.join(cwd, ".cursor");
   const cursorPresent = fs.existsSync(cursorDir);
-  console.log(`${logPrefix} cursor:  ${cursorPresent ? "INSTALLED" : "absent"}`);
+  const cursorPins = formatAgentModelPins(
+    readAgentModelPins(path.join(cursorDir, "agents")),
+    ".cursor/agents",
+  );
+  console.log(
+    `${logPrefix} cursor:  ${cursorPresent ? `INSTALLED  (provider: cursor / ${cursorPins})` : "absent"}`,
+  );
 
   // --- opencode host ---
   const opencodeDir = path.join(cwd, ".opencode");
@@ -150,6 +173,10 @@ export function runStatus(cwd: string, logPrefix: string): void {
   // --- codex host ---
   const codexDir = path.join(cwd, ".codex");
   const codexPresent = fs.existsSync(codexDir);
+  const codexPins = formatAgentModelPins(
+    readAgentModelPins(path.join(codexDir, "agents"), ".toml"),
+    ".codex/agents",
+  );
 
   // --- antigravity host ---
   const antigravityPresent = detectInstalledHostModules(cwd).has("antigravity");
@@ -163,7 +190,7 @@ export function runStatus(cwd: string, logPrefix: string): void {
     : "absent (run: bkit install --opencode=<provider>)";
   console.log(`${logPrefix} opencode: ${opencodeStatus}`);
   console.log(
-    `${logPrefix} codex:   ${codexPresent ? "INSTALLED  (provider: openai)" : "absent (run: bkit install --codex)"}`,
+    `${logPrefix} codex:   ${codexPresent ? `INSTALLED  (provider: openai / ${codexPins})` : "absent (run: bkit install --codex)"}`,
   );
   const antigravityStatus = antigravityPresent
     ? `INSTALLED  (provider: google / ${antigravityModel})`
@@ -183,6 +210,15 @@ export function runStatus(cwd: string, logPrefix: string): void {
   );
 }
 
+/** The path `which` prints for `name`, or `null` when it is not on PATH. Never throws. */
+async function whichBinary(name: string): Promise<string | null> {
+  const { spawnSync } = await import("node:child_process");
+  const result = spawnSync("which", [name], { encoding: "utf-8" });
+  const found =
+    result.status === 0 && typeof result.stdout === "string" ? result.stdout.trim() : "";
+  return found.length > 0 ? found : null;
+}
+
 export async function runDoctor(
   modules: Set<ModuleFlag>,
   opencodeProvider: string | null,
@@ -309,6 +345,50 @@ export async function runDoctor(
     );
   }
 
+  // claude, codex and cursor host diagnostics: the CLI binary on PATH and each config or
+  // hook file bkit installs. Cursor's CLI ships as `cursor-agent` or `agent`, so both print.
+  const HOST_DIAGNOSTICS: readonly {
+    host: ModuleFlag;
+    binaries: readonly string[];
+    missingHint: string;
+    files: readonly string[];
+  }[] = [
+    {
+      host: "claude",
+      binaries: ["claude"],
+      missingHint: "install Claude Code or add claude to PATH",
+      files: [".claude/settings.json"],
+    },
+    {
+      host: "codex",
+      binaries: ["codex"],
+      missingHint: "install Codex CLI or add codex to PATH",
+      files: [".codex/hooks.json", ".codex/config.toml"],
+    },
+    {
+      host: "cursor",
+      binaries: ["cursor-agent", "agent"],
+      missingHint: "install Cursor CLI or add it to PATH",
+      files: [".cursor/hooks.json"],
+    },
+  ];
+  for (const diag of HOST_DIAGNOSTICS) {
+    if (!installedModules.has(diag.host) && !modules.has(diag.host)) continue;
+    console.log(`${LOG_PREFIX} --- ${diag.host} host diagnostics ---`);
+    for (const binary of diag.binaries) {
+      const found = await whichBinary(binary);
+      console.log(
+        `${LOG_PREFIX} ${binary} binary: ${found ? `FOUND (${found})` : `NOT FOUND (${diag.missingHint})`}`,
+      );
+    }
+    for (const rel of diag.files) {
+      const present = fs.existsSync(path.join(process.cwd(), rel));
+      console.log(
+        `${LOG_PREFIX} ${rel}: ${present ? "PRESENT" : `ABSENT (run: bkit install --${diag.host})`}`,
+      );
+    }
+  }
+
   // GUI-isolation check: flag any .bkit/.env keys that are set (non-empty) in the
   // file but absent or empty in process.env. This happens when the app was launched
   // via Dock/Finder (launchd) rather than from a direnv-active terminal — the env
diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index e04ae158c..6f60d4af8 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -646,6 +646,60 @@ describe("planned-test refusal and takeover", () => {
     expect(git("show", `HEAD:${FIRST.file}`)).toBe(takeoverBody.trim());
   });
 
+  /** Run 1 records the reds; `dev` then lands a change to the first test before run 2 starts. */
+  const reopenedRun = () => {
+    const started = (at: string) =>
+      JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at,
+        parentSha: git("rev-parse", "HEAD"),
+        decisionLayout: "rows",
+      });
+    redRows();
+    const rows = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+    write(STATUS, `${started("2026-11-01T04:00:00Z")}\n${rows}`);
+    git("add", "-A");
+    git("commit", "-q", "-m", "run 1");
+    write(FIRST.file, takeoverBody);
+    git("add", FIRST.file);
+    git("commit", "-q", "-m", "landed on dev");
+    fs.appendFileSync(path.join(cwd, STATUS), `${started("2026-11-02T04:00:00Z")}\n`);
+    git("add", "-A");
+    git("commit", "-q", "-m", "run 2");
+    write(
+      "logs/tests-log.md",
+      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\n## Test Log\n\nWROTE — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`\n`,
+    );
+  };
+
+  it("a later run's tests step finishes when dev changed an earlier run's planned test before the run started", () => {
+    reopenedRun();
+    const finished = bkit(
+      ...finishArgs("build-plan-tests", "bkit-build-plan-tests", "logs/tests-log.md", 2),
+    );
+    expect(finished.status, finished.stderr).toBe(0);
+    expect(git("show", `HEAD:${FIRST.file}`)).toBe(takeoverBody.trim());
+  });
+
+  it("a later run's refusal of its own edit names the run-start lines to restore", () => {
+    reopenedRun();
+    const runStartBlob = git("rev-parse", `HEAD:${FIRST.file}`);
+    write(FIRST.file, FIRST_BODY.replace("toBe(1)", "toBe(3)"));
+    write(
+      "logs/execute-log.md",
+      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Code\n\n## Execution Log\n\nDONE — TASK 2: added other\n`,
+    );
+    const refused = bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-log.md", 2),
+    );
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.problem).toContain(
+      `\`${FIRST.file}\` \`${FIRST.name}\` run-start lines are blob ${runStartBlob}`,
+    );
+    expect(refused.json.problem).toContain(`git show ${runStartBlob}`);
+  });
+
   it("the code step's refusal identifies the recorded red to restore", () => {
     openOwnerFix();
     const row = JSON.parse(fs.readFileSync(path.join(cwd, STATUS), "utf-8").trim().split("\n")[1]);
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 1bff070f5..486d3405f 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -126,8 +126,12 @@ import {
 } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
 
-/** The recorded file blob an agent can inspect while restoring one locked test. */
+/** The baseline file blob an agent can inspect while restoring one locked test. */
 function recordedTestBaseline(test: TouchedDetail): string {
+  if (test.runStart)
+    return !isGitObjectSha(test.text)
+      ? `${codeSpan(test.test)} ${codeSpan(test.name)} did not exist at this run's start commit.`
+      : `${codeSpan(test.test)} ${codeSpan(test.name)} run-start lines are blob ${test.text} (the file at this run's start commit). Inspect it with \`git show ${test.text}\`.`;
   const baseline = test.fromChange ? "recorded change" : "recorded red";
   return !isGitObjectSha(test.text)
     ? `${codeSpan(test.test)} ${codeSpan(test.name)} has no recorded file blob. Read its TASK ${test.task} red record before restoring it.`
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index aa1c15f1d..c32e2ba6c 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -7259,3 +7259,195 @@ describe("lockBaselines across build restarts", () => {
     });
   });
 });
+
+describe("touchedTests across build runs", () => {
+  const GIT_ENV = {
+    ...process.env,
+    GIT_AUTHOR_NAME: "t",
+    GIT_AUTHOR_EMAIL: "t@t",
+    GIT_COMMITTER_NAME: "t",
+    GIT_COMMITTER_EMAIL: "t@t",
+  };
+  const git = (...args: string[]) => {
+    const res = spawnSync("git", args, { cwd, env: GIT_ENV, encoding: "utf-8" });
+    expect(res.status, res.stderr).toBe(0);
+    return res.stdout.trim();
+  };
+  const TEST = "src/a.test.ts";
+  const NAME = "adds a row";
+  const STATUS = "logs/status.jsonl";
+  const body = (n: number) => `it('${NAME}', () => {\n  expect(rows()).toBe(${n});\n});\n`;
+  const started = (at: string, parentSha = git("rev-parse", "HEAD")) =>
+    JSON.stringify({
+      type: "workflow-started",
+      workflow: "build",
+      at,
+      parentSha,
+      decisionLayout: "rows",
+    });
+  const red = (at: string, n: number, name = NAME) =>
+    JSON.stringify({
+      type: "step-done",
+      workflow: "build",
+      step: "build-tests-red",
+      status: "DONE",
+      at,
+      parentSha: git("rev-parse", "HEAD"),
+      group: 1,
+      attempt: 1,
+      enforced: true,
+      artifacts: ["logs/build-tests-red-1-1.md"],
+      tests: [
+        {
+          task: 1,
+          test: TEST,
+          testName: name,
+          state: "red",
+          blob: git("hash-object", "-w", TEST),
+          block: blockHash(body(n), name),
+        },
+      ],
+    });
+  const append = (...lines: string[]) =>
+    fs.appendFileSync(path.join(cwd, STATUS), `${lines.join("\n")}\n`);
+  const commit = (message: string) => {
+    git("add", "-A");
+    git("commit", "-q", "-m", message);
+  };
+  /** Run 1 records the red of body(1); `dev` then lands body(2) before run 2 starts. */
+  const reopened = () => {
+    git("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    commit("initial");
+    append(started("2026-11-01T04:00:00Z"));
+    append(red("2026-11-01T05:00:00Z", 1));
+    commit("chore(1-x): tests-red group 1");
+    fs.writeFileSync(path.join(cwd, TEST), body(2));
+    commit("feat: landed on dev");
+    append(started("2026-11-02T04:00:00Z"));
+    commit("chore(1-x): run 2 start");
+  };
+  /** Run 1 records the red of body(1); run 2 starts at a commit this clone does not hold. */
+  const reopenedAtMissingCommit = () => {
+    git("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    commit("initial");
+    append(started("2026-11-01T04:00:00Z"));
+    append(red("2026-11-01T05:00:00Z", 1));
+    commit("chore(1-x): tests-red group 1");
+    append(started("2026-11-02T04:00:00Z", "1".repeat(40)));
+    commit("chore(1-x): run 2 start");
+  };
+
+  it("an earlier run's planned test that dev changed before this run started is not touched", () => {
+    reopened();
+    expect(touchedTests(cwd, STATUS, "build")).toEqual([]);
+  });
+
+  it("an earlier run's planned test this run then edits is touched, against its run-start lines", () => {
+    reopened();
+    const runStartBlob = git("rev-parse", `HEAD:${TEST}`);
+    fs.writeFileSync(path.join(cwd, TEST), body(3));
+    const touched = touchedTests(cwd, STATUS, "build");
+    expect(touched.map((t) => t.name)).toEqual([NAME]);
+    expect(touched[0]).toMatchObject({ task: 1, test: TEST, text: runStartBlob, runStart: true });
+  });
+
+  it("an earlier run's planned test this run puts back to its recorded red lines is touched", () => {
+    reopened();
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    expect(touchedTests(cwd, STATUS, "build").map((t) => t.name)).toEqual([NAME]);
+  });
+
+  it("within one run, a change after the red is touched even when it is committed", () => {
+    git("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    commit("initial");
+    append(started("2026-11-01T04:00:00Z"));
+    append(red("2026-11-01T05:00:00Z", 1));
+    commit("chore(1-x): tests-red group 1");
+    fs.writeFileSync(path.join(cwd, TEST), body(2));
+    commit("feat(1-x): code step");
+    expect(touchedTests(cwd, STATUS, "build").map((t) => t.name)).toEqual([NAME]);
+  });
+
+  it("within one run, a red that updated a test the run start held stays the baseline", () => {
+    git("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    commit("initial");
+    append(started("2026-11-01T04:00:00Z"));
+    fs.writeFileSync(path.join(cwd, TEST), body(2));
+    append(red("2026-11-01T05:00:00Z", 2));
+    commit("chore(1-x): tests-red group 1");
+    expect(touchedTests(cwd, STATUS, "build")).toEqual([]);
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    expect(touchedTests(cwd, STATUS, "build").map((t) => t.name)).toEqual([NAME]);
+  });
+
+  it("an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed", () => {
+    git("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    commit("initial");
+    append(started("2026-11-01T04:00:00Z"));
+    append(red("2026-11-01T05:00:00Z", 1));
+    commit("chore(1-x): tests-red group 1");
+    const redBlob = git("rev-parse", `HEAD:${TEST}`);
+    fs.writeFileSync(path.join(cwd, TEST), body(2));
+    append(
+      JSON.stringify({ type: "workflow-failed", workflow: "build", at: "2026-11-01T06:00:00Z" }),
+    );
+    commit("docs(1-x): build aborted");
+    append(started("2026-11-02T04:00:00Z"));
+    commit("chore(1-x): run 2 start");
+    const touched = touchedTests(cwd, STATUS, "build");
+    expect(touched.map((t) => t.name)).toEqual([NAME]);
+    expect(touched[0]).toMatchObject({ text: redBlob, runStart: false });
+  });
+
+  it("an unreadable run-start commit keeps the red as the baseline of an unchanged test", () => {
+    reopenedAtMissingCommit();
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    expect(touchedTests(cwd, STATUS, "build")).toEqual([]);
+  });
+
+  it("an unreadable run-start commit keeps the red as the baseline of a test this run deletes", () => {
+    reopenedAtMissingCommit();
+    const redBlob = git("rev-parse", `HEAD~1:${TEST}`);
+    fs.writeFileSync(path.join(cwd, TEST), "it('other', () => {});\n");
+    const touched = touchedTests(cwd, STATUS, "build");
+    expect(touched.map((t) => t.name)).toEqual([NAME]);
+    expect(touched[0]).toMatchObject({ text: redBlob, runStart: false });
+  });
+
+  it("a whole-file lock from an earlier run follows the file dev changed before this run started", () => {
+    const UNNAMED = "a name no line carries";
+    git("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    commit("initial");
+    append(started("2026-11-01T04:00:00Z"));
+    append(red("2026-11-01T05:00:00Z", 1, UNNAMED));
+    commit("chore(1-x): tests-red group 1");
+    fs.writeFileSync(path.join(cwd, TEST), body(2));
+    commit("feat: landed on dev");
+    append(started("2026-11-02T04:00:00Z"));
+    commit("chore(1-x): run 2 start");
+    expect(touchedTests(cwd, STATUS, "build")).toEqual([]);
+    const runStartBlob = git("rev-parse", `HEAD:${TEST}`);
+    fs.writeFileSync(path.join(cwd, TEST), body(3));
+    const touched = touchedTests(cwd, STATUS, "build");
+    expect(touched.map((t) => t.name)).toEqual([UNNAMED]);
+    expect(touched[0]).toMatchObject({ wholeFile: true, text: runStartBlob, runStart: true });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index ec7e9a011..64b93ae39 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -36,6 +36,7 @@ import {
   statusTimestamp,
   validateCiSelection,
   testRunProblem,
+  tsCompare,
   type LocalEvidenceRef,
 } from "../../ledgers/status.js";
 import {
@@ -744,6 +745,8 @@ export interface TouchedDetail extends TouchedTest {
   fromChange: boolean;
   /** True when no per-test block exists, so the whole file's blob stands in for the test. */
   wholeFile: boolean;
+  /** True when `text` is the test file at the active run's start commit, not the recorded one. */
+  runStart: boolean;
 }
 
 /** The lock's baseline for one planned test: its latest red or recorded change. */
@@ -756,6 +759,8 @@ export interface LockBaseline extends RedTest {
   text: string | null;
   /** The blob of the chain's first baseline (what `tests green` diffs against); null when unknown. */
   origin: string | null;
+  /** The `at` of the newest red row that recorded or moved this baseline. */
+  recordedAt?: string;
 }
 
 /**
@@ -770,12 +775,13 @@ export function lockBaselines(
 ): Map<string, LockBaseline> {
   const out = new Map<string, LockBaseline>();
   /** The newest blob any red recorded per test file (a later tests step's additions included). */
-  const newestBlob = new Map<string, string>();
+  const newestBlob = new Map<string, { blob: string; at: string | undefined }>();
   for (const row of rows) {
     if (row.type !== "step-done") continue;
     if (row.step === RED_STEP && typeof row.group === "number") {
+      const recordedAt = typeof row.at === "string" ? row.at : undefined;
       for (const t of redTestsOf(row)) {
-        if (isGitObjectSha(t.blob)) newestBlob.set(t.test, t.blob);
+        if (isGitObjectSha(t.blob)) newestBlob.set(t.test, { blob: t.blob, at: recordedAt });
         const key = redKey(t.task, t.test, t.testName);
         if (planned !== null && !planned.has(key)) continue;
         const earlier = out.get(key);
@@ -785,13 +791,15 @@ export function lockBaselines(
           !RED_PROVEN.has(t.state) &&
           typeof earlier.block === "string" &&
           earlier.block === t.block;
-        if (!keepsProof)
+        if (keepsProof) earlier.recordedAt = recordedAt;
+        else
           out.set(key, {
             ...t,
             reasons: earlier?.reasons ?? [],
             fromChange: false,
             text: t.blob,
             origin: t.blob,
+            recordedAt,
           });
         // A later task's entry, whatever its state and with or without `from`, is the new
         // baseline of every earlier key of another task naming the same test: the earlier
@@ -806,17 +814,19 @@ export function lockBaselines(
               fromChange: false,
               text: t.blob,
               origin: t.blob,
+              recordedAt,
             });
       }
     }
   }
   // A test no line names (block null) is locked by its whole file, against the file's newest red blob.
   for (const b of out.values()) {
-    const blob = newestBlob.get(b.test);
-    if (b.fromChange || b.block !== null || blob === undefined || b.blob === null) continue;
-    b.blob = blob;
-    b.text = blob;
-    b.origin = blob;
+    const newest = newestBlob.get(b.test);
+    if (b.fromChange || b.block !== null || newest === undefined || b.blob === null) continue;
+    b.blob = newest.blob;
+    b.text = newest.blob;
+    b.origin = newest.blob;
+    b.recordedAt = newest.at;
   }
   return out;
 }
@@ -943,7 +953,10 @@ export function plannedKeys(plan: string | undefined): Set<string> | null {
  * test whose own lines (`testBlock`) no longer hash to the recorded block. A record with no
  * block (written before per-test locking, or when no line carried the name) derives the block
  * from the recorded blob (a `changedTests` record from its `after` blob); when that holds no
- * block either, the whole file's blob is compared.
+ * block either, the whole file's blob is compared. A baseline recorded before the active run's
+ * `workflow-started` row, with no `workflow-failed` row between the two, is compared at the run's
+ * start commit instead when the test's lines (or its whole file) differ there and that commit is
+ * readable, so only this run's edits touch it.
  * Other edits to a test file are free. With `plan` (the plan's text), only tests a `TEST FIRST`
  * line still names are checked: a name the plan dropped locks nothing. Each result carries the
  * test's task, its current block and the reasons already recorded, for `finish`.
@@ -968,8 +981,37 @@ export function touchedTests(
     : fs.existsSync(path.join(top, file))
       ? path.join(top, file)
       : path.resolve(file);
-  for (const t of lockBaselines(workflowRows(statusAbs, workflow), plannedKeys(plan)).values()) {
+  const rows = workflowRows(statusAbs, workflow);
+  const start = activeRunStart(statusAbs, workflow);
+  const startSha =
+    typeof start?.parentSha === "string" &&
+    runGit(top, ["cat-file", "-e", `${start.parentSha}^{commit}`]).ok
+      ? start.parentSha
+      : undefined;
+  const failedAts = rows.filter((r) => r.type === "workflow-failed").map((r) => r.at);
+  const startFiles = new Map<string, { blob: string | null; text: string | null }>();
+  /**
+   * The test file at the active run's start commit, for a baseline recorded before that run
+   * started by a run that did not fail: a failed run's handover commits its edits, which the
+   * next run's start commit then holds.
+   */
+  const atRunStart = (t: LockBaseline) => {
+    if (startSha === undefined || typeof t.recordedAt !== "string") return undefined;
+    const recordedAt = t.recordedAt;
+    if (tsCompare(recordedAt, start?.at) >= 0) return undefined;
+    if (failedAts.some((at) => tsCompare(at, recordedAt) >= 0 && tsCompare(at, start?.at) < 0))
+      return undefined;
+    if (!startFiles.has(t.test)) {
+      const blob = git(top, ["rev-parse", "--verify", "-q", `${startSha}:${t.test}`]);
+      startFiles.set(t.test, { blob, text: blobText(top, blob) });
+    }
+    return startFiles.get(t.test);
+  };
+  for (const t of lockBaselines(rows, plannedKeys(plan)).values()) {
     const now = blockHash(textOf(t.test), t.testName);
+    const startFile = atRunStart(t);
+    let text = t.text;
+    let runStart = false;
     const hit = (wholeFile: boolean) =>
       touched.push({
         test: t.test,
@@ -977,10 +1019,11 @@ export function touchedTests(
         task: t.task,
         block: now,
         reasons: t.reasons,
-        text: t.text,
+        text,
         origin: t.origin,
         fromChange: t.fromChange,
         wholeFile,
+        runStart,
       });
     let block = t.block ?? null;
     if (block === null) block = blockHash(blobText(top, t.blob ?? t.text), t.testName);
@@ -989,9 +1032,25 @@ export function touchedTests(
         if (now !== null && t.reasons.length > 0) hit(true);
         continue;
       }
-      if (git(top, ["hash-object", "--", t.test]) !== t.blob) hit(true);
+      // A file that differs at the run start from an earlier run's red is locked at its run-start blob.
+      let blob = t.blob;
+      if (startFile !== undefined && startFile.blob !== blob) {
+        blob = startFile.blob;
+        text = startFile.blob;
+        runStart = true;
+      }
+      if (git(top, ["hash-object", "--", t.test]) !== blob) hit(true);
       continue;
     }
+    // A test whose lines differ at the run start from an earlier run's red is locked at its run-start lines.
+    if (startFile !== undefined) {
+      const startBlock = blockHash(startFile.text, t.testName);
+      if (startBlock !== block) {
+        block = startBlock;
+        text = startFile.blob;
+        runStart = true;
+      }
+    }
     if (now !== block) hit(false);
   }
   return touched;
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 8d2aa90a4..aac2821d0 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -193,3 +193,4 @@
 {"schema":3,"ts":1797460055463,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"e150116a6132c5aef86fc7d153e68be136f870c8"},"recurrenceCount":3,"lastConfirmed":1797460055463}
 {"schema":3,"ts":1797579001631,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":25,"lastConfirmed":1797579001631}
 {"schema":3,"ts":1797579297387,"kind":"friction","key":"install-skills-unverified-repo/build-install-skills","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-install-skills"},"category":"agent-rework","scope":"bkit-repo","severity":"MEDIUM","summary":"install-skills installed a skill from an unverified personal repo","description":"The install-skills agent installed `mcollina/skills@node`, which its own quality bar rejects (personal repo, guidance conflicts with the tsc build), and rewrote all of `skills-lock.json`. The guard refused its `git restore`, so the orchestrator removed the skill folders and restored the lock file by hand.","source":"orchestrator","status":"OPEN","run":{"parentSha":"f553acd1f8f5915eac4f478d54a9f7a58ba9338a"}}
+{"schema":3,"ts":1797579454676,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` \"edit tiers › a write outside the repo is refused once, then runs with no checklist\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"e05b4c2fcc990ab6a22971522c0afbce0ff6ddb9"},"recurrenceCount":3,"lastConfirmed":1797579454676}
diff --git a/.bkit/install.md b/.bkit/install.md
index 2e26ed59e..d5b6e7e70 100644
--- a/.bkit/install.md
+++ b/.bkit/install.md
@@ -471,7 +471,7 @@ Use `bkit doctor` to:
 - Surface the `bkit-version-pin-stale` advisory (installed version ahead of `.bkit/version`).
 - Preview all the advisories `bkit install` would show after install, without triggering writes.
 - Verify the environment is ready before `bkit install` on a new machine.
-- Check Antigravity host diagnostics (`agy` binary on `PATH` and `.agents/plugins/bkit/hooks.json` presence) when Antigravity is installed.
+- Check host diagnostics for every installed host, and for each host whose module flag you pass: its CLI binary on `PATH` and the presence of the config or hook files bkit installs for it.
 - Detect macOS GUI-isolation (`bkit cursor` / `bkit opencode` / `bkit antigravity`): see `.bkit/providers.md` § macOS GUI-isolation.
 
 `bkit doctor` always exits 0. When it finds advisories, it prints them in the same checklist banner format as `bkit install`. When it finds none, it prints `[bkit-doctor] No advisories found.`
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 3093fa99f..1f0e4244e 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -330,6 +330,24 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 | Manager | CLI: `agy --model gemini-4-neon-high`. App 2.0: `gemini-4-neon` at `high` thinking. |
 | Subagent delegation | Resolve the effective `model` and `effort` from `.agents/plugins/bkit/agents/<name>.md` and any explicit dispatch pin. Spawn through `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort; otherwise spawn through `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) and repeat `<model>-<effort>` in the brief (if `swarm` is unavailable, report the missing `<model>-<effort>` and leave the role pending). Never pass `Model: "pro"` to `invoke_subagent`, because `"pro"` resolves to `gemini-4-hydrogen` and downgrades `gemini-4-carbon` and `gemini-4-neon`. |
 
+**Cursor session setup:** the orchestrator runs on the session model. Subagents ignore it, because each `.cursor/agents/*.md` sets its own `model:` and `effort:`.
+
+<!-- prettier-ignore -->
+| Goal | How |
+| --- | --- |
+| Workflow model | Select the `Cursor` cell above (`cursor-grok-4.5-high`) in the Cursor chat model picker before the first prompt → `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`, `/bkit-ship`. |
+| Manager | The same `cursor-grok-4.5-high`, because Cursor sets effort in the model-ID suffix. |
+| CLI | `cursor-agent --model cursor-grok-4.5-high` or `agent --model cursor-grok-4.5-high`, whichever binary is on `PATH`. |
+
+**OpenCode session setup:** the orchestrator runs on the session model. Subagents ignore it, because each `.opencode/agents/*.md` sets its own `model:`.
+
+<!-- prettier-ignore -->
+| Goal | How |
+| --- | --- |
+| Workflow model | Pick the installed provider's cell above, prefixed with the provider: `openrouter/deepseek/deepseek-v4.1-flash-1017`, `ollama/deepseek-v4.1-flash:1017`, `opencode/deepseek-v4.1-flash` (Zen) or `opencode-go/deepseek-v4.1-flash` (Go). Select it in the OpenCode TUI model picker, or set it as the top-level `model` in `.opencode/opencode.json`, before `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`, `/bkit-ship`. |
+| Manager | The same model, because the OpenCode columns pin one model for every row. |
+| One headless run | `opencode run -m <provider>/<model> "<message>"`. The interactive `opencode` command has no model flag. |
+
 ## Design Phase
 
 <!-- prettier-ignore -->
diff --git a/.bkit/version b/.bkit/version
index 1d9c0f24b..085728921 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -206,12 +206,12 @@
     "docs/templates/bkit-audit-adoption.md": "bffde57fde4c0bf901bcff6ecf3fb6727d4bf37b282133286cea89a4c52438b2",
     ".bkit/cloud.md": "825f1ee0e09037f3323037128724ac73001487d5e85d014c6853c314fc74a51b",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
-    ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
+    ".bkit/install.md": "40e27ea41e0847f0e3f8e4725e76f7b15a0d83c51ce3911846c85b12b306000e",
     ".bkit/jsonl.md": "930f2a8266d9502fd59214ef9a511248c0029d88952262cee05ed6d20405235d",
     ".bkit/providers.md": "d56999fe93b69958be0b97fb9fd2963401cac58b008c5aca905640d4f10c60e8",
-    ".bkit/prompts.md": "108c15cf657baa4f62959b9e2353233146f9981d78cc08b2675f043f86f1e024",
+    ".bkit/prompts.md": "52b200ba59eb40a28499c842d9edca6cbe75aaaa6ef3dba358b0810eab0c84ee",
     ".bkit/trackers.md": "92e42a80742345388d0b9510e4520f44562eba1e77e715c45eacb5bfab1684a2",
-    ".bkit/workflows.md": "4102a8a08607f495038f11bf7e26b20e8ad4cd36a6de4423cb2cdb99541364ce",
+    ".bkit/workflows.md": "4acb54744eaa92e81fe404f35d5419c8bc1b579fd09f7af324cba1b8bd2db659",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 865c94d52..0f36bd7a5 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1936,7 +1936,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test; `Accept` writes a `TEST EXCEPTION`. Asked once per run. |
 
 - **The report, never the exit code:** a misspelled path, a syntax error, and an import of unwritten code all exit non-zero like a real failure; a test-name filter matching nothing exits 0 with the test skipped. Only the named test's own outcome counts, except that when no case carries the planned name and the report holds no case, or every case is non-passing with a name containing the file's stem, the file is `red-not-loaded` (per-runner commands: `docs/testing.md` § Test first): the tests step writes no source, so an import of unwritten code is the expected shape of a red.
-- **Each planned test case is locked, not its file:** `steps finish` compares every recorded planned test with its baseline and refuses any code-step change, including formatting, with exit 11. Its `problem` names the test and recorded red, gives a `git show` command, and directs the agent to restore those lines while preserving other source edits. The workflow passes that problem unchanged in one re-ask, then takes Failure Path on another refusal. Other tests, helpers and new tests in the file remain editable. A missing recorded block is derived from the stored blob, falling back to the whole file only when no block can be found.
+- **Each planned test case is locked, not its file:** `steps finish` compares every recorded planned test with its baseline and refuses any code-step change, including formatting, with exit 11. Its `problem` names the test and recorded red, gives a `git show` command, and directs the agent to restore those lines while preserving other source edits. The workflow passes that problem unchanged in one re-ask, then takes Failure Path on another refusal. Other tests, helpers and new tests in the file remain editable. A missing recorded block is derived from the stored blob, falling back to the whole file only when no block can be found. A red recorded before the active run started, with no `workflow-failed` row since, is compared with the test's lines at the active run's `workflow-started` `parentSha` when those differ and that commit is readable, and the refusal then names those run-start lines.
 - **Literal names:** a planned name must be a `<testcase name>` the repo's `bkit:test:file` writes (red and green match a case whose name equals it or ends with ` {name}`); a runner that reports one case per file means the plan names the file (per-runner commands: `docs/testing.md` § Test first). The lock finds a test by its name, so a new planned test carries its name as a literal string. A plan may name a test by its suite path as a JUnit report does (`suite > test`); red and green match that path as a suffix of the case name, and the lock finds the test by the last `>` segment when no line carries the whole path, before it tries an each-title against the whole path. A name found no way (a `${…}` template string, a table held in a variable, `@pytest.mark.parametrize`) locks the whole file. An existing test titled by an `it.each` / `test.each` / `describe.each` template (an each-title) is found by the name the runner reports, at the first title where all three hold, test lines in file order before suite lines:
   - the title is the first argument of the curried call: the text before it, spaces ignored, ends with `)(` or a backtick and `(`, on its line or, when the title opens its line, on the line before;
   - the table opens inside the test's lines: when the call's first line starts with `]`, `)`, `}` or a backtick, the lines start at the nearest earlier line of the same indent, past deeper or blank lines only;
diff --git a/DETAILS.md b/DETAILS.md
index 91c928ad3..f36e3b252 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2733 symbols · 64 files"]
+    n_bkit_core_engine_commands["commands<br/>2734 symbols · 64 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -357,7 +357,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|637| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|523| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
diff --git a/dist/commands/install/doctor.js b/dist/commands/install/doctor.js
index a79fae076..ae17c3c82 100644
--- a/dist/commands/install/doctor.js
+++ b/dist/commands/install/doctor.js
@@ -15,7 +15,16 @@ import { parseDotenv } from "../../install/cloud-env.js";
 import { detectInstalledHostModules } from "../../install/hosts.js";
 import { ANTIGRAVITY_AGENTS_DIR, ANTIGRAVITY_PLUGIN_DIR, } from "../../install/modules/antigravity.js";
 import { parseFrontmatter } from "../../render/hosts.js";
-function readAgentModelPins(agentsDir) {
+function readMdModelPin(text) {
+    const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
+    return fm ? parseFrontmatter(fm[1]).get("model")?.trim() : undefined;
+}
+/** Only the keys before `developer_instructions` are top-level, so its text never counts. */
+function readTomlModelPin(text) {
+    const head = text.split(/^developer_instructions\b/m)[0];
+    return head.match(/^model\s*=\s*"([^"]*)"\s*$/m)?.[1]?.trim();
+}
+function readAgentModelPins(agentsDir, kind = ".md") {
     if (!fs.existsSync(agentsDir) ||
         !fs.statSync(agentsDir, { throwIfNoEntry: false })?.isDirectory()) {
         return [];
@@ -25,7 +34,7 @@ function readAgentModelPins(agentsDir) {
         return [];
     const counts = new Map();
     for (const name of dir.names) {
-        if (!name.endsWith(".md"))
+        if (!name.endsWith(kind))
             continue;
         const filePath = path.join(agentsDir, name);
         if (!fs.existsSync(filePath) || !fs.statSync(filePath, { throwIfNoEntry: false })?.isFile()) {
@@ -34,8 +43,7 @@ function readAgentModelPins(agentsDir) {
         const read = readTextFile(filePath);
         if (!read.ok)
             continue;
-        const fm = read.text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
-        const model = fm ? parseFrontmatter(fm[1]).get("model")?.trim() : undefined;
+        const model = kind === ".toml" ? readTomlModelPin(read.text) : readMdModelPin(read.text);
         if (model)
             counts.set(model, (counts.get(model) ?? 0) + 1);
     }
@@ -85,11 +93,13 @@ export function runStatus(cwd, logPrefix) {
                 claudeModel = settings.model;
         }
     }
-    console.log(`${logPrefix} claude:  ${claudePresent ? "INSTALLED" : "absent"}  (provider: anthropic / ${claudeModel})`);
+    const claudePins = formatAgentModelPins(readAgentModelPins(path.join(claudeDir, "agents")), ".claude/agents");
+    console.log(`${logPrefix} claude:  ${claudePresent ? `INSTALLED  (provider: anthropic / ${claudeModel}; ${claudePins})` : `absent  (provider: anthropic / ${claudeModel})`}`);
     // --- cursor host ---
     const cursorDir = path.join(cwd, ".cursor");
     const cursorPresent = fs.existsSync(cursorDir);
-    console.log(`${logPrefix} cursor:  ${cursorPresent ? "INSTALLED" : "absent"}`);
+    const cursorPins = formatAgentModelPins(readAgentModelPins(path.join(cursorDir, "agents")), ".cursor/agents");
+    console.log(`${logPrefix} cursor:  ${cursorPresent ? `INSTALLED  (provider: cursor / ${cursorPins})` : "absent"}`);
     // --- opencode host ---
     const opencodeDir = path.join(cwd, ".opencode");
     const opencodePresent = detectInstalledHostModules(cwd).has("opencode");
@@ -131,6 +141,7 @@ export function runStatus(cwd, logPrefix) {
     // --- codex host ---
     const codexDir = path.join(cwd, ".codex");
     const codexPresent = fs.existsSync(codexDir);
+    const codexPins = formatAgentModelPins(readAgentModelPins(path.join(codexDir, "agents"), ".toml"), ".codex/agents");
     // --- antigravity host ---
     const antigravityPresent = detectInstalledHostModules(cwd).has("antigravity");
     const antigravityModel = formatAgentModelPins(readAgentModelPins(path.join(cwd, ANTIGRAVITY_AGENTS_DIR)), ANTIGRAVITY_AGENTS_DIR);
@@ -138,7 +149,7 @@ export function runStatus(cwd, logPrefix) {
         ? `INSTALLED  (${providerLabel}: ${opencodeProviderDisplay} / ${opencodeModel})`
         : "absent (run: bkit install --opencode=<provider>)";
     console.log(`${logPrefix} opencode: ${opencodeStatus}`);
-    console.log(`${logPrefix} codex:   ${codexPresent ? "INSTALLED  (provider: openai)" : "absent (run: bkit install --codex)"}`);
+    console.log(`${logPrefix} codex:   ${codexPresent ? `INSTALLED  (provider: openai / ${codexPins})` : "absent (run: bkit install --codex)"}`);
     const antigravityStatus = antigravityPresent
         ? `INSTALLED  (provider: google / ${antigravityModel})`
         : "absent (run: bkit install --antigravity)";
@@ -153,6 +164,13 @@ export function runStatus(cwd, logPrefix) {
     ].filter(Boolean);
     console.log(`${logPrefix} Installed hosts: ${installedHosts.length > 0 ? installedHosts.join(", ") : "none"}`);
 }
+/** The path `which` prints for `name`, or `null` when it is not on PATH. Never throws. */
+async function whichBinary(name) {
+    const { spawnSync } = await import("node:child_process");
+    const result = spawnSync("which", [name], { encoding: "utf-8" });
+    const found = result.status === 0 && typeof result.stdout === "string" ? result.stdout.trim() : "";
+    return found.length > 0 ? found : null;
+}
 export async function runDoctor(modules, opencodeProvider) {
     setLogPrefix("[bkit-doctor]");
     console.log(`${LOG_PREFIX} Running advisory scan (no managed-file writes)`);
@@ -250,6 +268,41 @@ export async function runDoctor(modules, opencodeProvider) {
         const hooksJsonPresent = fs.existsSync(path.join(process.cwd(), ANTIGRAVITY_PLUGIN_DIR, "hooks.json"));
         console.log(`${LOG_PREFIX} ${hooksJsonRel}: ${hooksJsonPresent ? "PRESENT" : "ABSENT (run: bkit install --antigravity)"}`);
     }
+    // claude, codex and cursor host diagnostics: the CLI binary on PATH and each config or
+    // hook file bkit installs. Cursor's CLI ships as `cursor-agent` or `agent`, so both print.
+    const HOST_DIAGNOSTICS = [
+        {
+            host: "claude",
+            binaries: ["claude"],
+            missingHint: "install Claude Code or add claude to PATH",
+            files: [".claude/settings.json"],
+        },
+        {
+            host: "codex",
+            binaries: ["codex"],
+            missingHint: "install Codex CLI or add codex to PATH",
+            files: [".codex/hooks.json", ".codex/config.toml"],
+        },
+        {
+            host: "cursor",
+            binaries: ["cursor-agent", "agent"],
+            missingHint: "install Cursor CLI or add it to PATH",
+            files: [".cursor/hooks.json"],
+        },
+    ];
+    for (const diag of HOST_DIAGNOSTICS) {
+        if (!installedModules.has(diag.host) && !modules.has(diag.host))
+            continue;
+        console.log(`${LOG_PREFIX} --- ${diag.host} host diagnostics ---`);
+        for (const binary of diag.binaries) {
+            const found = await whichBinary(binary);
+            console.log(`${LOG_PREFIX} ${binary} binary: ${found ? `FOUND (${found})` : `NOT FOUND (${diag.missingHint})`}`);
+        }
+        for (const rel of diag.files) {
+            const present = fs.existsSync(path.join(process.cwd(), rel));
+            console.log(`${LOG_PREFIX} ${rel}: ${present ? "PRESENT" : `ABSENT (run: bkit install --${diag.host})`}`);
+        }
+    }
     // GUI-isolation check: flag any .bkit/.env keys that are set (non-empty) in the
     // file but absent or empty in process.env. This happens when the app was launched
     // via Dock/Finder (launchd) rather than from a direnv-active terminal — the env
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index ba1c5397b..cac054e77 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -36,8 +36,12 @@ import { codeSpan, parsePlanBlocks } from "./plan-blocks.js";
 import { PLAN_TASKS_STEP, isGitObjectSha, managedActiveWorkflowRows, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
 import { addTakeoverTasks, PlanTickTasksError, preparePlanTick, } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
-/** The recorded file blob an agent can inspect while restoring one locked test. */
+/** The baseline file blob an agent can inspect while restoring one locked test. */
 function recordedTestBaseline(test) {
+    if (test.runStart)
+        return !isGitObjectSha(test.text)
+            ? `${codeSpan(test.test)} ${codeSpan(test.name)} did not exist at this run's start commit.`
+            : `${codeSpan(test.test)} ${codeSpan(test.name)} run-start lines are blob ${test.text} (the file at this run's start commit). Inspect it with \`git show ${test.text}\`.`;
     const baseline = test.fromChange ? "recorded change" : "recorded red";
     return !isGitObjectSha(test.text)
         ? `${codeSpan(test.test)} ${codeSpan(test.name)} has no recorded file blob. Read its TASK ${test.task} red record before restoring it.`
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index a16d19197..65fab4831 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -24,7 +24,7 @@ import { BKIT_GATE_CHANGED_SCRIPT, BKIT_LINT_FILE_SCRIPT, BKIT_TEST_FILE_SCRIPT,
 import { clampLogPath } from "../../ledgers/clamp-log.js";
 import { COMPACT_LEDGERS } from "../../ledgers/compact.js";
 import { fold, normalizeEvent } from "../../ledgers/telemetry.js";
-import { appendLine, createExclusive, statusTimestamp, validateCiSelection, testRunProblem, } from "../../ledgers/status.js";
+import { appendLine, createExclusive, statusTimestamp, validateCiSelection, testRunProblem, tsCompare, } from "../../ledgers/status.js";
 import { CommandError, EXIT, classifyLockOutcome, git, outboxRel, outboxRoot, runGit, wholeNumber, } from "../lib.js";
 import { parseJson } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
@@ -494,9 +494,10 @@ export function lockBaselines(rows, planned) {
         if (row.type !== "step-done")
             continue;
         if (row.step === RED_STEP && typeof row.group === "number") {
+            const recordedAt = typeof row.at === "string" ? row.at : undefined;
             for (const t of redTestsOf(row)) {
                 if (isGitObjectSha(t.blob))
-                    newestBlob.set(t.test, t.blob);
+                    newestBlob.set(t.test, { blob: t.blob, at: recordedAt });
                 const key = redKey(t.task, t.test, t.testName);
                 if (planned !== null && !planned.has(key))
                     continue;
@@ -506,13 +507,16 @@ export function lockBaselines(rows, planned) {
                     !RED_PROVEN.has(t.state) &&
                     typeof earlier.block === "string" &&
                     earlier.block === t.block;
-                if (!keepsProof)
+                if (keepsProof)
+                    earlier.recordedAt = recordedAt;
+                else
                     out.set(key, {
                         ...t,
                         reasons: earlier?.reasons ?? [],
                         fromChange: false,
                         text: t.blob,
                         origin: t.blob,
+                        recordedAt,
                     });
                 // A later task's entry, whatever its state and with or without `from`, is the new
                 // baseline of every earlier key of another task naming the same test: the earlier
@@ -527,18 +531,20 @@ export function lockBaselines(rows, planned) {
                             fromChange: false,
                             text: t.blob,
                             origin: t.blob,
+                            recordedAt,
                         });
             }
         }
     }
     // A test no line names (block null) is locked by its whole file, against the file's newest red blob.
     for (const b of out.values()) {
-        const blob = newestBlob.get(b.test);
-        if (b.fromChange || b.block !== null || blob === undefined || b.blob === null)
+        const newest = newestBlob.get(b.test);
+        if (b.fromChange || b.block !== null || newest === undefined || b.blob === null)
             continue;
-        b.blob = blob;
-        b.text = blob;
-        b.origin = blob;
+        b.blob = newest.blob;
+        b.text = newest.blob;
+        b.origin = newest.blob;
+        b.recordedAt = newest.at;
     }
     return out;
 }
@@ -645,7 +651,10 @@ export function plannedKeys(plan) {
  * test whose own lines (`testBlock`) no longer hash to the recorded block. A record with no
  * block (written before per-test locking, or when no line carried the name) derives the block
  * from the recorded blob (a `changedTests` record from its `after` blob); when that holds no
- * block either, the whole file's blob is compared.
+ * block either, the whole file's blob is compared. A baseline recorded before the active run's
+ * `workflow-started` row, with no `workflow-failed` row between the two, is compared at the run's
+ * start commit instead when the test's lines (or its whole file) differ there and that commit is
+ * readable, so only this run's edits touch it.
  * Other edits to a test file are free. With `plan` (the plan's text), only tests a `TEST FIRST`
  * line still names are checked: a name the plan dropped locks nothing. Each result carries the
  * test's task, its current block and the reasons already recorded, for `finish`.
@@ -665,18 +674,49 @@ export function touchedTests(top, file, workflow, plan) {
         : fs.existsSync(path.join(top, file))
             ? path.join(top, file)
             : path.resolve(file);
-    for (const t of lockBaselines(workflowRows(statusAbs, workflow), plannedKeys(plan)).values()) {
+    const rows = workflowRows(statusAbs, workflow);
+    const start = activeRunStart(statusAbs, workflow);
+    const startSha = typeof start?.parentSha === "string" &&
+        runGit(top, ["cat-file", "-e", `${start.parentSha}^{commit}`]).ok
+        ? start.parentSha
+        : undefined;
+    const failedAts = rows.filter((r) => r.type === "workflow-failed").map((r) => r.at);
+    const startFiles = new Map();
+    /**
+     * The test file at the active run's start commit, for a baseline recorded before that run
+     * started by a run that did not fail: a failed run's handover commits its edits, which the
+     * next run's start commit then holds.
+     */
+    const atRunStart = (t) => {
+        if (startSha === undefined || typeof t.recordedAt !== "string")
+            return undefined;
+        const recordedAt = t.recordedAt;
+        if (tsCompare(recordedAt, start?.at) >= 0)
+            return undefined;
+        if (failedAts.some((at) => tsCompare(at, recordedAt) >= 0 && tsCompare(at, start?.at) < 0))
+            return undefined;
+        if (!startFiles.has(t.test)) {
+            const blob = git(top, ["rev-parse", "--verify", "-q", `${startSha}:${t.test}`]);
+            startFiles.set(t.test, { blob, text: blobText(top, blob) });
+        }
+        return startFiles.get(t.test);
+    };
+    for (const t of lockBaselines(rows, plannedKeys(plan)).values()) {
         const now = blockHash(textOf(t.test), t.testName);
+        const startFile = atRunStart(t);
+        let text = t.text;
+        let runStart = false;
         const hit = (wholeFile) => touched.push({
             test: t.test,
             name: t.testName,
             task: t.task,
             block: now,
             reasons: t.reasons,
-            text: t.text,
+            text,
             origin: t.origin,
             fromChange: t.fromChange,
             wholeFile,
+            runStart,
         });
         let block = t.block ?? null;
         if (block === null)
@@ -687,10 +727,26 @@ export function touchedTests(top, file, workflow, plan) {
                     hit(true);
                 continue;
             }
-            if (git(top, ["hash-object", "--", t.test]) !== t.blob)
+            // A file that differs at the run start from an earlier run's red is locked at its run-start blob.
+            let blob = t.blob;
+            if (startFile !== undefined && startFile.blob !== blob) {
+                blob = startFile.blob;
+                text = startFile.blob;
+                runStart = true;
+            }
+            if (git(top, ["hash-object", "--", t.test]) !== blob)
                 hit(true);
             continue;
         }
+        // A test whose lines differ at the run start from an earlier run's red is locked at its run-start lines.
+        if (startFile !== undefined) {
+            const startBlock = blockHash(startFile.text, t.testName);
+            if (startBlock !== block) {
+                block = startBlock;
+                text = startFile.blob;
+                runStart = true;
+            }
+        }
         if (now !== block)
             hit(false);
     }
diff --git a/docs/capabilities.md b/docs/capabilities.md
index ed5e7a290..0fe2c6c2e 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2733 symbols · 64 files"]
+    n_bkit_core_engine_commands["commands<br/>2734 symbols · 64 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -135,7 +135,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|637| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|523| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
@@ -312,7 +312,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_summary["summary<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>11 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>36 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>162 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>163 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>39 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
@@ -394,6 +394,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_workflows -->|25| n_bkit_core_engine_commands_workflow_locks
+  n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_checks_before_index -->|23| n_bkit_core_engine_checks_before_repo
@@ -401,7 +402,6 @@ flowchart LR
   n_bkit_core_engine_checks_before_repo -->|22| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_junit -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_locks -->|22| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tests -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|22| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
@@ -428,11 +428,11 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests_base -->|18| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_opencode -->|18| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_runtime -->|16| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tests -->|16| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
@@ -466,6 +466,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_open_decision -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_commands_workflow_time_split
   n_bkit_core_engine_commands_workflow_steps -->|13| n_bkit_core_engine_ledgers_journal
+  n_bkit_core_engine_commands_workflow_tests -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_package_roots
@@ -488,7 +489,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_run_facts -->|11| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_status -->|11| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tasks -->|11| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tests -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|11| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_workflows -->|11| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_worktrees -->|11| n_bkit_core_engine_ledgers_status
