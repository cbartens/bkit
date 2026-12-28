Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1308-serena-lookups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 21 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary" | updated | passed |
| 22 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "every workflow handover and stop exit after switching restores the language server to the repo root" | taken-over | passed |
| 23 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "bkit's own workflow, prompt and rules text sits exactly at the committed ceilings" | red | passed |

## Gaps

None.

## Updated tests

- Task 21 `.bkit/core/engine/audits/templates/templates-content.test.ts` "ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary" — an existing test the tests step changed since `b5595d575`; the update may add expectations, never remove or loosen one. not additive: a line of the test was removed or changed — read the diff for an expectation removed or loosened

  ```diff
     it("ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary", () => {
       const serenaDir = path.resolve(".bkit/templates/scripts/serena");
       const claudePath = path.join(serenaDir, "bkit-serena.mcp.json");
       const codexPath = path.join(serenaDir, "bkit-serena.codex.toml");
       const opencodePath = path.join(serenaDir, "bkit-serena.opencode.json");
  -    const antigravityPath = path.join(serenaDir, "bkit-serena.antigravity.json");
  +    const antigravityPath = path.resolve(
  +      ".bkit/templates/.agents/plugins/bkit-serena/mcp_config.json",
  +    );
       const wrapperPath = path.join(serenaDir, "bkit-serena-mcp.sh");
   
       const templatesDoc = fs.readFileSync(path.join(getBkitDocsRoot(), "templates.md"), "utf-8");
       const cursorBullet =
         /^\s*- Cursor: merge `mcpServers\.serena` from `scripts\/serena\/([^`]+)`.*into `\.cursor\/mcp\.json`/m.exec(
           templatesDoc,
         );
       expect(cursorBullet, "templates.md § Serena names the Cursor snippet").not.toBeNull();
  +    expect(cursorBullet![1]).toBe("bkit-serena.cursor.json");
       const cursorPath = path.join(serenaDir, cursorBullet![1]!);
   
       expect(fs.existsSync(claudePath)).toBe(true);
       expect(fs.existsSync(codexPath)).toBe(true);
       expect(fs.existsSync(opencodePath)).toBe(true);
       expect(fs.existsSync(antigravityPath)).toBe(true);
       expect(fs.existsSync(cursorPath)).toBe(true);
       expect(fs.existsSync(wrapperPath)).toBe(true);
   
  -    const claude = JSON.parse(fs.readFileSync(claudePath, "utf-8")) as {
  -      mcpServers: { serena: { type: string; command: string; args: string[] } };
  -    };
  -    expect(claude.mcpServers.serena).toEqual({
  +    const claude = JSON.parse(fs.readFileSync(claudePath, "utf-8")).mcpServers.serena;
  +    expect(claude).toEqual({
         type: "stdio",
         command: "${CLAUDE_PROJECT_DIR:-.}/scripts/serena/bkit-serena-mcp.sh",
  -      args: ["start-mcp-server", "--context", "claude-code", "--project-from-cwd"],
  +      args: expect.any(Array),
       });
  -
       const codexRaw = fs.readFileSync(codexPath, "utf-8");
       expect(codexRaw).toMatch(/^#.*Example/m);
       expect(codexRaw).toMatch(/bkit install does not write this file/);
       const codex = parseCodexSerenaSnippet(codexRaw);
       expect(codex.hasTable).toBe(true);
  -    expect(codex.command).toBe("/bin/bash");
  -    expect(codex.args[0]).toBe("-c");
       expect(codex.approvalMode).toBe("approve");
  -    expect(codex.args.join(" ")).toContain("$HOME/.local/bin/serena");
  -    expect(codex.args.join(" ")).toContain("/usr/local/bin/serena");
  -    expect(codex.args.join(" ")).toContain("serena");
  -
  -    const opencode = JSON.parse(fs.readFileSync(opencodePath, "utf-8")) as {
  -      mcp: { serena: { type: string; command: string[] } };
  -    };
  -    expect(opencode.mcp.serena.type).toBe("local");
  -    expect(opencode.mcp.serena.command[0]).toBe("/bin/bash");
  -    expect(opencode.mcp.serena.command[1]).toBe("-c");
  -    expect(opencode.mcp.serena.command.join(" ")).toContain("$HOME/.local/bin/serena");
  -    expect(opencode.mcp.serena.command.join(" ")).toContain("/usr/local/bin/serena");
  -
  -    const antigravityRaw = fs.readFileSync(antigravityPath, "utf-8");
  -    expect(antigravityRaw).not.toContain("CLAUDE_PROJECT_DIR");
  -    const antigravity = JSON.parse(antigravityRaw) as {
  -      mcpServers: { serena: { command: string; args: string[] } };
  -    };
  -    expect(antigravity.mcpServers.serena.command).toBe("/bin/bash");
  -    expect(antigravity.mcpServers.serena.args[0]).toBe("-c");
  -    expect(antigravity.mcpServers.serena.args.join(" ")).toContain("$HOME/.local/bin/serena");
  -    expect(antigravity.mcpServers.serena.args.join(" ")).toContain("/usr/local/bin/serena");
  -
  -    const cursorRaw = fs.readFileSync(cursorPath, "utf-8");
  -    expect(cursorRaw).not.toContain("CLAUDE_PROJECT_DIR");
  -    const cursor = JSON.parse(cursorRaw) as {
  -      mcpServers: { serena: { type?: string; command: string; args: string[] } };
  -    };
  -    expect([undefined, "stdio"]).toContain(cursor.mcpServers.serena.type);
  -    expect(cursor.mcpServers.serena.command).toBe("/bin/bash");
  -    expect(cursor.mcpServers.serena.args[0]).toBe("-c");
  -    expect(cursor.mcpServers.serena.args.join(" ")).toContain("$HOME/.local/bin/serena");
  -    expect(cursor.mcpServers.serena.args.join(" ")).toContain("/usr/local/bin/serena");
  -
  -    const homeDir = fs.mkdtempSync(path.join(scratch, "home-"));
  -    const stubBinDir = path.join(homeDir, ".local", "bin");
  -    fs.mkdirSync(stubBinDir, { recursive: true });
  -    const stubSerena = path.join(stubBinDir, "serena");
  -    fs.writeFileSync(stubSerena, '#!/bin/sh\nprintf "%s\\n" "$0" "$@"\n', { mode: 0o755 });
  -
  -    const restrictedEnv = { HOME: homeDir, PATH: "/usr/bin:/bin" };
  -
  -    const claudeRun = spawnSync("/bin/bash", [wrapperPath, ...claude.mcpServers.serena.args], {
  -      cwd: homeDir,
  -      encoding: "utf-8",
  -      env: restrictedEnv,
  -    });
  -    expect(claudeRun.status, claudeRun.stderr).toBe(0);
  -    expect(claudeRun.stdout.trim().split("\n")).toEqual([
  -      stubSerena,
  -      "start-mcp-server",
  -      "--context",
  -      "claude-code",
  -      "--project-from-cwd",
  -    ]);
  -
  -    const codexRun = spawnSync(codex.command!, codex.args, {
  -      cwd: homeDir,
  -      encoding: "utf-8",
  -      env: restrictedEnv,
  -    });
  -    expect(codexRun.status, codexRun.stderr).toBe(0);
  -    expect(codexRun.stdout.trim().split("\n")).toEqual([
  -      stubSerena,
  -      "start-mcp-server",
  -      "--context",
  -      "codex",
  -      "--project-from-cwd",
  -    ]);
  -
  -    const opencodeRun = spawnSync(
  -      opencode.mcp.serena.command[0]!,
  -      opencode.mcp.serena.command.slice(1),
  -      {
  -        cwd: homeDir,
  -        encoding: "utf-8",
  -        env: restrictedEnv,
  -      },
  +    const opencode = JSON.parse(fs.readFileSync(opencodePath, "utf-8")).mcp.serena;
  +    expect(opencode.type).toBe("local");
  +    const homeDir = fs.realpathSync(fs.mkdtempSync(path.join(scratch, "home with spaces-")));
  +    const root = path.join(homeDir, "repo");
  +    const plugin = path.join(root, ".agents/plugins/bkit-serena");
  +    fs.mkdirSync(plugin, { recursive: true });
  +    fs.cpSync(serenaDir, path.join(root, "scripts/serena"), { recursive: true });
  +    fs.mkdirSync(path.join(root, ".serena"));
  +    fs.copyFileSync(".bkit/templates/.serena/project.yml", path.join(root, ".serena/project.yml"));
  +    expect(spawnSync("git", ["init", "-q", root]).status).toBe(0);
  +    const stub = path.join(homeDir, ".local/bin/serena");
  +    const bin = path.join(homeDir, ".local/share/fnm/aliases/default/bin");
  +    fs.mkdirSync(path.dirname(stub), { recursive: true });
  +    fs.mkdirSync(bin, { recursive: true });
  +    for (const tool of ["node", "npm"]) {
  +      fs.writeFileSync(path.join(bin, tool), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
  +    }
  +    fs.writeFileSync(
  +      stub,
  +      '#!/bin/sh\ncommand -v node\ncommand -v npm\nprintf "%s\\n" "$0" "$@"\n',
  +      { mode: 0o755 },
       );
  -    expect(opencodeRun.status, opencodeRun.stderr).toBe(0);
  -    expect(opencodeRun.stdout.trim().split("\n")).toEqual([
  -      stubSerena,
  -      "start-mcp-server",
  -      "--context",
  -      "ide",
  -      "--project-from-cwd",
  -    ]);
  -
  -    const antigravityRun = spawnSync(
  -      antigravity.mcpServers.serena.command,
  -      antigravity.mcpServers.serena.args,
  -      {
  -        cwd: homeDir,
  -        encoding: "utf-8",
  -        env: restrictedEnv,
  -      },
  +    const env = { HOME: homeDir, PATH: "/usr/bin:/bin" };
  +    const context = path.join(root, "scripts/serena/bkit-serena.context.yml");
  +    const policy = parseYamlText(fs.readFileSync(context, "utf-8")) as {
  +      single_project: boolean;
  +      excluded_tools: string[];
  +    };
  +    const project = parseYamlText(
  +      fs.readFileSync(path.join(root, ".serena/project.yml"), "utf-8"),
  +    ) as { excluded_tools: string[] };
  +    expect(policy.single_project).toBe(false);
  +    expect(policy.excluded_tools).toEqual(
  +      expect.arrayContaining([
  +        ...project.excluded_tools,
  +        "get_current_config",
  +        "read_memory",
  +        "list_memories",
  +        "read_file",
  +        "list_dir",
  +        "find_file",
  +        "search_for_pattern",
  +      ]),
       );
  -    expect(antigravityRun.status, antigravityRun.stderr).toBe(0);
  -    expect(antigravityRun.stdout.trim().split("\n")).toEqual([
  -      stubSerena,
  -      "start-mcp-server",
  -      "--context",
  -      "ide",
  -      "--project-from-cwd",
  -    ]);
  -
  -    const cursorRun = spawnSync(cursor.mcpServers.serena.command, cursor.mcpServers.serena.args, {
  -      cwd: homeDir,
  -      encoding: "utf-8",
  -      env: restrictedEnv,
  -    });
  -    expect(cursorRun.status, cursorRun.stderr).toBe(0);
  -    expect(cursorRun.stdout.trim().split("\n")).toEqual([
  -      stubSerena,
  -      "start-mcp-server",
  -      "--context",
  -      "ide",
  -      "--project-from-cwd",
  -    ]);
  +    const script = fs.readFileSync(wrapperPath, "utf-8");
  +    expect(script).toContain("$HOME/.local/bin/serena");
  +    expect(script).toContain("/usr/local/bin/serena");
  +    const commands: string[][] = [[codex.command!, ...codex.args], opencode.command];
  +    for (const file of [antigravityPath, cursorPath]) {
  +      const raw = fs.readFileSync(file, "utf-8");
  +      expect(raw).not.toContain("CLAUDE_PROJECT_DIR");
  +      const entry = JSON.parse(raw).mcpServers.serena;
  +      expect([undefined, "stdio"]).toContain(entry.type);
  +      commands.push([entry.command, ...entry.args]);
  +    }
  +    expect(fs.readFileSync(antigravityPath, "utf-8")).not.toContain("${");
  +    for (const command of commands) expect(command.slice(0, 2)).toEqual(["/bin/bash", "-c"]);
  +    commands.push([claude.command.replace("${CLAUDE_PROJECT_DIR:-.}", root), ...claude.args]);
  +    const selectedContexts: string[] = [];
  +    for (const [index, command] of commands.entries()) {
  +      const [cmd, ...args] = command;
  +      const run = spawnSync(cmd!, args, { cwd: plugin, env, encoding: "utf-8" });
  +      expect(run.status, run.stderr).toBe(0);
  +      const lines = run.stdout.trim().split("\n");
  +      expect(lines.slice(0, 5)).toEqual([
  +        path.join(bin, "node"),
  +        path.join(bin, "npm"),
  +        stub,
  +        "start-mcp-server",
  +        "--context",
  +      ]);
  +      const selected = lines[5]!;
  +      expect(path.isAbsolute(selected)).toBe(true);
  +      expect(selected.startsWith(root + path.sep)).toBe(true);
  +      expect(lines.slice(6)).toEqual(["--project", root]);
  +      const selectedPolicy = parseYamlText(fs.readFileSync(selected, "utf-8")) as {
  +        single_project: boolean;
  +        excluded_tools: string[];
  +      };
  +      const isolated = [true, false, false, false, true][index]!;
  +      expect(selectedPolicy.single_project).toBe(false);
  +      expect(selectedPolicy.excluded_tools).toEqual(
  +        expect.arrayContaining([
  +          ...project.excluded_tools,
  +          "get_current_config",
  +          "read_memory",
  +          "list_memories",
  +          "read_file",
  +          "list_dir",
  +          "find_file",
  +          "search_for_pattern",
  +        ]),
  +      );
  +      expect(selectedPolicy.excluded_tools.includes("activate_project")).toBe(!isolated);
  +      selectedContexts.push(selected);
  +    }
  +    for (const selected of new Set(selectedContexts)) fs.unlinkSync(selected);
  +    for (const [cmd, ...args] of commands) {
  +      const run = spawnSync(cmd!, args, { cwd: plugin, env, encoding: "utf-8" });
  +      expect(run.status).not.toBe(0);
  +      expect(run.stdout).toBe("");
  +    }
     });
  ```


## Taken over

- Task 21 `.bkit/core/engine/audits/templates/templates-content.test.ts` "ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary" — taken over from Task 9; recorded `updated` after the rewrite

  ```diff
     it("ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary", () => {
       const serenaDir = path.resolve(".bkit/templates/scripts/serena");
       const claudePath = path.join(serenaDir, "bkit-serena.mcp.json");
       const codexPath = path.join(serenaDir, "bkit-serena.codex.toml");
       const opencodePath = path.join(serenaDir, "bkit-serena.opencode.json");
       const antigravityPath = path.resolve(
         ".bkit/templates/.agents/plugins/bkit-serena/mcp_config.json",
       );
       const wrapperPath = path.join(serenaDir, "bkit-serena-mcp.sh");
   
       const templatesDoc = fs.readFileSync(path.join(getBkitDocsRoot(), "templates.md"), "utf-8");
       const cursorBullet =
         /^\s*- Cursor: merge `mcpServers\.serena` from `scripts\/serena\/([^`]+)`.*into `\.cursor\/mcp\.json`/m.exec(
           templatesDoc,
         );
       expect(cursorBullet, "templates.md § Serena names the Cursor snippet").not.toBeNull();
       expect(cursorBullet![1]).toBe("bkit-serena.cursor.json");
       const cursorPath = path.join(serenaDir, cursorBullet![1]!);
   
       expect(fs.existsSync(claudePath)).toBe(true);
       expect(fs.existsSync(codexPath)).toBe(true);
       expect(fs.existsSync(opencodePath)).toBe(true);
       expect(fs.existsSync(antigravityPath)).toBe(true);
       expect(fs.existsSync(cursorPath)).toBe(true);
       expect(fs.existsSync(wrapperPath)).toBe(true);
   
       const claude = JSON.parse(fs.readFileSync(claudePath, "utf-8")).mcpServers.serena;
       expect(claude).toEqual({
         type: "stdio",
         command: "${CLAUDE_PROJECT_DIR:-.}/scripts/serena/bkit-serena-mcp.sh",
         args: expect.any(Array),
       });
       const codexRaw = fs.readFileSync(codexPath, "utf-8");
       expect(codexRaw).toMatch(/^#.*Example/m);
       expect(codexRaw).toMatch(/bkit install does not write this file/);
       const codex = parseCodexSerenaSnippet(codexRaw);
       expect(codex.hasTable).toBe(true);
       expect(codex.approvalMode).toBe("approve");
       const opencode = JSON.parse(fs.readFileSync(opencodePath, "utf-8")).mcp.serena;
       expect(opencode.type).toBe("local");
       const homeDir = fs.realpathSync(fs.mkdtempSync(path.join(scratch, "home with spaces-")));
       const root = path.join(homeDir, "repo");
       const plugin = path.join(root, ".agents/plugins/bkit-serena");
       fs.mkdirSync(plugin, { recursive: true });
       fs.cpSync(serenaDir, path.join(root, "scripts/serena"), { recursive: true });
       fs.mkdirSync(path.join(root, ".serena"));
       fs.copyFileSync(".bkit/templates/.serena/project.yml", path.join(root, ".serena/project.yml"));
       expect(spawnSync("git", ["init", "-q", root]).status).toBe(0);
       const stub = path.join(homeDir, ".local/bin/serena");
       const bin = path.join(homeDir, ".local/share/fnm/aliases/default/bin");
       fs.mkdirSync(path.dirname(stub), { recursive: true });
       fs.mkdirSync(bin, { recursive: true });
       for (const tool of ["node", "npm"]) {
         fs.writeFileSync(path.join(bin, tool), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
       }
       fs.writeFileSync(
         stub,
         '#!/bin/sh\ncommand -v node\ncommand -v npm\nprintf "%s\\n" "$0" "$@"\n',
         { mode: 0o755 },
       );
       const env = { HOME: homeDir, PATH: "/usr/bin:/bin" };
       const context = path.join(root, "scripts/serena/bkit-serena.context.yml");
       const policy = parseYamlText(fs.readFileSync(context, "utf-8")) as {
         single_project: boolean;
         excluded_tools: string[];
       };
       const project = parseYamlText(
         fs.readFileSync(path.join(root, ".serena/project.yml"), "utf-8"),
       ) as { excluded_tools: string[] };
       expect(policy.single_project).toBe(false);
       expect(policy.excluded_tools).toEqual(
         expect.arrayContaining([
           ...project.excluded_tools,
           "get_current_config",
           "read_memory",
           "list_memories",
           "read_file",
           "list_dir",
           "find_file",
           "search_for_pattern",
         ]),
       );
       const script = fs.readFileSync(wrapperPath, "utf-8");
       expect(script).toContain("$HOME/.local/bin/serena");
       expect(script).toContain("/usr/local/bin/serena");
       const commands: string[][] = [[codex.command!, ...codex.args], opencode.command];
       for (const file of [antigravityPath, cursorPath]) {
         const raw = fs.readFileSync(file, "utf-8");
         expect(raw).not.toContain("CLAUDE_PROJECT_DIR");
         const entry = JSON.parse(raw).mcpServers.serena;
         expect([undefined, "stdio"]).toContain(entry.type);
         commands.push([entry.command, ...entry.args]);
       }
       expect(fs.readFileSync(antigravityPath, "utf-8")).not.toContain("${");
       for (const command of commands) expect(command.slice(0, 2)).toEqual(["/bin/bash", "-c"]);
       commands.push([claude.command.replace("${CLAUDE_PROJECT_DIR:-.}", root), ...claude.args]);
       const selectedContexts: string[] = [];
       for (const [index, command] of commands.entries()) {
         const [cmd, ...args] = command;
         const run = spawnSync(cmd!, args, { cwd: plugin, env, encoding: "utf-8" });
         expect(run.status, run.stderr).toBe(0);
         const lines = run.stdout.trim().split("\n");
         expect(lines.slice(0, 5)).toEqual([
           path.join(bin, "node"),
           path.join(bin, "npm"),
           stub,
           "start-mcp-server",
           "--context",
         ]);
         const selected = lines[5]!;
         expect(path.isAbsolute(selected)).toBe(true);
         expect(selected.startsWith(root + path.sep)).toBe(true);
         expect(lines.slice(6)).toEqual(["--project", root]);
         const selectedPolicy = parseYamlText(fs.readFileSync(selected, "utf-8")) as {
           single_project: boolean;
           excluded_tools: string[];
         };
         const isolated = [true, false, false, false, true][index]!;
  -      expect(selectedPolicy.single_project).toBe(!isolated);
  +      expect(selectedPolicy.single_project).toBe(false);
         expect(selectedPolicy.excluded_tools).toEqual(
           expect.arrayContaining([
             ...project.excluded_tools,
             "get_current_config",
             "read_memory",
             "list_memories",
             "read_file",
             "list_dir",
             "find_file",
             "search_for_pattern",
           ]),
         );
         expect(selectedPolicy.excluded_tools.includes("activate_project")).toBe(!isolated);
         selectedContexts.push(selected);
       }
       for (const selected of new Set(selectedContexts)) fs.unlinkSync(selected);
       for (const [cmd, ...args] of commands) {
         const run = spawnSync(cmd!, args, { cwd: plugin, env, encoding: "utf-8" });
         expect(run.status).not.toBe(0);
         expect(run.stdout).toBe("");
       }
     });
  ```

- Task 22 `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "every workflow handover and stop exit after switching restores the language server to the repo root" — taken over from Task 16; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("every workflow handover and stop exit after switching restores the language server to the repo root", () => {
       const restoreClause = "**If** this chat switched projects → **Restore `{REPO_ROOT}`**.";
   
       const build = read("bkit-build");
       const decisionPause = build
         .split("## 🤖 Decision Pause")[1]!
         .split("### 🔒 Gate — Decision Pause")[0]!;
       const buildStep7 = decisionPause.split("\n7. ")[1]!;
       expect(buildStep7, "bkit-build Decision Pause step 7").toContain(restoreClause);
   
       const debug = read("bkit-debug");
       const loopQuestion = debug
         .split("## 🤖 Loop Question")[1]!
         .split("### 🔒 Gate — Loop Question")[0]!;
       const debugStep5 = loopQuestion.split("\n5. ")[1]!;
       expect(debugStep5, "bkit-debug Loop Question step 5").toContain(restoreClause);
   
       const debugStep2 = debug
         .split("## 🤖 Step 2 — Worktree Setup")[1]!
         .split("### 🔒 Gate 2 — Worktree Setup")[0]!;
       const ciStopMatch = /\*\*If\*\* the answer is `Stop`[^\n]*/.exec(debugStep2);
       expect(ciStopMatch, "bkit-debug Step 2 sub-step 4 Stop").not.toBeNull();
       expect(ciStopMatch![0], "bkit-debug Step 2 sub-step 4 Stop").toContain("Restore `{REPO_ROOT}`");
   
       const ship = read("bkit-ship");
       const mergeQuestion = ship
         .split("## 🤖 Merge Question")[1]!
         .split("### 🔒 Gate — Merge Question")[0]!;
       const shipStep3 = mergeQuestion.split("\n3. ")[1]!;
       expect(shipStep3, "bkit-ship Merge Question step 3").toContain(restoreClause);
  +
  +    for (const name of workflows) {
  +      const failurePath = read(name).split("## 🤖 Failure Path")[1]!.split("\n## ")[0]!;
  +      expect(failurePath, `${name} Failure Path`).toContain(restoreClause);
  +    }
     });
  ```

