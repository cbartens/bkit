Enforced: true
Verdict: null
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1308-serena-lookups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "the shipped Serena context bans every editing tool and allows project switching" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "the template project.yml does not ban activate_project" | red | passed |
| 2 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary" | red | passed |
| 2 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "Antigravity Serena ships as a workspace plugin" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena tip names the Cursor snippet and the Antigravity workspace plugin" | red | passed |
| 3 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies" | red | passed |
| 3 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "every template has an entry, and every entry is a template" | red | passed |
| 3 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Serena setup leaves workflow worktrees untrusted and explains command execution" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "the engine skips a target that excludes activate_project and explains the worktree search fallback" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "every workflow that points the language server at the worktree points it back at the repo root before it ends" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "workflows switch only with verified per-chat isolation and otherwise search the target worktree" | red | passed |
| 9 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary" | red | passed |
| 9 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "Antigravity Serena ships as a workspace plugin" | red | passed |
| 9 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command" | red | passed |
| 10 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "the shipped Serena context bans get_current_config" | red | passed |
| 11 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies" | updated | passed |
| 12 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "the locked Serena context sets single_project false so project.yml cannot override its excluded tools" | red | passed |
| 13 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools" | red | passed |
| 14 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Antigravity Serena setup warns against keeping an unrestricted global serena and names agy mcp remove serena" | red | passed |
| 14 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "template and repo project.yml exclude get_current_config" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd" | red | passed |
| 15 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Serena setup warns about wildcard trust defaults and ls_base_cmd" | red | passed |
| 16 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "every workflow handover and stop exit after switching restores the language server to the repo root" | red | passed |
| 21 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary" | updated | passed |
| 22 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "every workflow handover and stop exit after switching restores the language server to the repo root" | taken-over | passed |
| 23 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "bkit's own workflow, prompt and rules text sits exactly at the committed ceilings" | red | passed |
| 17 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena tip stays quiet when an Antigravity workspace plugin registers serena under the serena_ws alias without a global config" | red | passed |
| 18 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "bkit-serena-mcp.sh starts Serena for a non-TypeScript project without node or npm and tolerates unset HOME" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "serena-check refuses targets outside the repository and project.yml with non-empty initial_prompt" | red | passed |
| 20 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "workflow restoration and switch context forbid quoting registered project names on activation failure" | red | passed |
| 24 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "bkit's own workflow, prompt and rules text sits exactly at the committed ceilings" | red | passed |

## Gaps

- Task 2 `delete-still-referenced` — DELETE `.bkit/templates/scripts/serena/bkit-serena.antigravity.json` is still referenced as `bkit-serena.antigravity`: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1153`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1156`, `docs/plans/202611/1123-align-mcp-tool-plan.md:160`, `docs/plans/202611/1123-align-mcp-tool-plan.md:182`, `docs/plans/202611/1123-align-mcp-tool-plan.md:315`, and 8 more — Fixable: null — log: TASK 2: delete-still-referenced — Fixable: null
- Task 3 `delete-still-referenced` — DELETE `scripts/serena/bkit-serena.antigravity.json` is still referenced as `bkit-serena.antigravity`: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1153`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1156`, `docs/plans/202611/1123-align-mcp-tool-plan.md:160`, `docs/plans/202611/1123-align-mcp-tool-plan.md:182`, `docs/plans/202611/1123-align-mcp-tool-plan.md:318`, and 5 more — Fixable: null — log: TASK 3: delete-still-referenced — Fixable: null

## Updated tests

- Task 11 `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies" — an existing test the tests step changed since `b5595d575`; the update may add expectations, never remove or loosen one. not additive: a line of the test was removed or changed — read the diff for an expectation removed or loosened

  ```diff
     it("adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies", () => {
       for (const rel of [
         "scripts/serena/bkit-serena-mcp.sh",
         "scripts/serena/bkit-serena.mcp.json",
         "scripts/serena/bkit-serena.codex.toml",
         "scripts/serena/bkit-serena.opencode.json",
  -      "scripts/serena/bkit-serena.antigravity.json",
  +      "scripts/serena/bkit-serena.context.yml",
  +      "scripts/serena/bkit-serena.cursor.json",
  +      ".agents/plugins/bkit-serena/plugin.json",
       ]) {
         expect(ADOPTED[rel], rel).toEqual(identical);
         expect(fs.existsSync(path.join(repo, rel)), rel).toBe(true);
         expect(fs.existsSync(path.join(templatesRoot, rel)), rel).toBe(true);
         expect(fs.readFileSync(path.join(repo, rel), "utf-8"), rel).toBe(
           fs.readFileSync(path.join(templatesRoot, rel), "utf-8"),
         );
       }
   
  +    const workspaceConfig = ".agents/plugins/bkit-serena/mcp_config.json";
  +    expect(ADOPTED[workspaceConfig]).toEqual({
  +      status: "adopted",
  +      edits: [
  +        {
  +          kind: "adapt",
  +          what: "distinguish the workspace server from an existing global Serena",
  +          fill: '"serena": {',
  +          with: '"serena_ws": {',
  +        },
  +      ],
  +    });
  +    expect(fs.existsSync(path.join(repo, workspaceConfig))).toBe(true);
  +    expect(fs.existsSync(path.join(templatesRoot, workspaceConfig))).toBe(true);
  +    const templateConfig = fs.readFileSync(path.join(templatesRoot, workspaceConfig), "utf-8");
  +    const adoptedConfig = fs.readFileSync(path.join(repo, workspaceConfig), "utf-8");
  +    expect(Object.keys(JSON.parse(templateConfig).mcpServers)).toEqual(["serena"]);
  +    expect(Object.keys(JSON.parse(adoptedConfig).mcpServers)).toEqual(["serena_ws"]);
  +    expect(countOf(templateConfig, '"serena": {')).toBe(1);
  +    expect(countOf(adoptedConfig, '"serena_ws": {')).toBe(1);
  +    expect(adoptedConfig).toBe(templateConfig.replace('"serena": {', '"serena_ws": {'));
  +
  +    expect(fs.existsSync(path.join(repo, "scripts/serena/bkit-serena.antigravity.json"))).toBe(
  +      false,
  +    );
  +    expect(ADOPTED["scripts/serena/bkit-serena.antigravity.json"]).toBeUndefined();
  +
       const serena = parseYamlText(
         fs.readFileSync(path.join(repo, ".serena/project.yml"), "utf-8"),
  -    ) as { ignored_paths: string[] };
  +    ) as { ignored_paths: string[]; excluded_tools: string[] };
  +    expect(serena.excluded_tools).not.toContain("activate_project");
       expect(serena.ignored_paths).toEqual(
         expect.arrayContaining([".codex/**", ".agents/plugins/**", ".bkit/core/.agents/**"]),
       );
   
       const graphifyLines = fs
         .readFileSync(path.join(repo, ".graphifyignore"), "utf-8")
         .split("\n")
         .map((line) => line.trim());
       expect(graphifyLines).toEqual(
         expect.arrayContaining([".agents/plugins/", ".bkit/core/.agents/"]),
       );
   
       const vale = fs.readFileSync(path.join(repo, ".vale.ini"), "utf-8");
       expect(vale).toContain("[**/.agents/plugins/**/skills/**/*.md]");
   
       const renovate = fs.readFileSync(path.join(repo, ".github/renovate.json5"), "utf-8");
       expect(renovate).toMatch(/ignorePaths:\s*\[[\s\S]*?"\.agents\/plugins\/bkit\/\*\*"/);
     });
  ```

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

- Task 9 `.bkit/core/engine/audits/templates/templates-content.test.ts` "ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary" — taken over from Task 2; recorded `red` after the rewrite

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
   
  -    const claude = JSON.parse(fs.readFileSync(claudePath, "utf-8")) as {
  -      mcpServers: { serena: { type: string; command: string; args: string[] } };
  -    };
  -    expect(claude.mcpServers.serena).toEqual({
  +    const claude = JSON.parse(fs.readFileSync(claudePath, "utf-8")).mcpServers.serena;
  +    expect(claude).toEqual({
         type: "stdio",
         command: "${CLAUDE_PROJECT_DIR:-.}/scripts/serena/bkit-serena-mcp.sh",
  -      args: [
  -        "start-mcp-server",
  -        "--context",
  -        "${CLAUDE_PROJECT_DIR:-.}/scripts/serena/bkit-serena.context.yml",
  -        "--project-from-cwd",
  -      ],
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
  -    expect(codex.args.join(" ")).toContain("git rev-parse --show-toplevel");
  -    expect(codex.args.join(" ")).toContain("scripts/serena/bkit-serena.context.yml");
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
  -    expect(antigravityRaw, "plugin configs do not expand ${...} variables").not.toContain("${");
  -    expect(antigravityRaw).toContain("git rev-parse --show-toplevel");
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
  +    );
  +    const env = { HOME: homeDir, PATH: "/usr/bin:/bin" };
  +    const context = path.join(root, "scripts/serena/bkit-serena.context.yml");
  +    const policy = parseYamlText(fs.readFileSync(context, "utf-8")) as {
  +      single_project: boolean;
  +      excluded_tools: string[];
       };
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
  -    // A git repo whose start folder sits below the root: the lookups must hand serena the root's context file.
  -    const repoRoot = fs.realpathSync(fs.mkdtempSync(path.join(scratch, "repo-")));
  -    const init = spawnSync("git", ["init", "-q", repoRoot], {
  -      encoding: "utf-8",
  -      env: restrictedEnv,
  -    });
  -    expect(init.status, init.stderr).toBe(0);
  -    const startDir = path.join(repoRoot, "packages", "app");
  -    fs.mkdirSync(startDir, { recursive: true });
  -    const contextPath = path.join(repoRoot, "scripts", "serena", "bkit-serena.context.yml");
  -
  -    const expectContextRun = (run: { status: number | null; stdout: string; stderr: string }) => {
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
  +    );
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
         expect(run.status, run.stderr).toBe(0);
  -      expect(run.stdout.trim().split("\n").slice(0, 4)).toEqual([
  -        stubSerena,
  +      const lines = run.stdout.trim().split("\n");
  +      expect(lines.slice(0, 5)).toEqual([
  +        path.join(bin, "node"),
  +        path.join(bin, "npm"),
  +        stub,
           "start-mcp-server",
           "--context",
  -        contextPath,
         ]);
  -      expect(run.stdout).toContain("--project-from-cwd");
  -    };
  -
  -    const claudeArgs = claude.mcpServers.serena.args.map((arg) =>
  -      arg.replace("${CLAUDE_PROJECT_DIR:-.}", repoRoot),
  -    );
  -    expectContextRun(
  -      spawnSync("/bin/bash", [wrapperPath, ...claudeArgs], {
  -        cwd: startDir,
  -        encoding: "utf-8",
  -        env: restrictedEnv,
  -      }),
  -    );
  -
  -    expectContextRun(
  -      spawnSync(codex.command!, codex.args, {
  -        cwd: startDir,
  -        encoding: "utf-8",
  -        env: restrictedEnv,
  -      }),
  -    );
  -
  -    expectContextRun(
  -      spawnSync(opencode.mcp.serena.command[0]!, opencode.mcp.serena.command.slice(1), {
  -        cwd: startDir,
  -        encoding: "utf-8",
  -        env: restrictedEnv,
  -      }),
  -    );
  -
  -    expectContextRun(
  -      spawnSync(antigravity.mcpServers.serena.command, antigravity.mcpServers.serena.args, {
  -        cwd: startDir,
  -        encoding: "utf-8",
  -        env: restrictedEnv,
  -      }),
  -    );
  -
  -    expectContextRun(
  -      spawnSync(cursor.mcpServers.serena.command, cursor.mcpServers.serena.args, {
  -        cwd: startDir,
  -        encoding: "utf-8",
  -        env: restrictedEnv,
  -      }),
  -    );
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

- Task 9 `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "Antigravity Serena ships as a workspace plugin" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
     it("Antigravity Serena ships as a workspace plugin", () => {
       vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
       const templateDir = path.join(
         pkgRoot,
         ".bkit",
         "templates",
         ".agents",
         "plugins",
         "bkit-serena",
       );
       const manifest = JSON.parse(
         fs.readFileSync(path.join(templateDir, "plugin.json"), "utf-8"),
       ) as {
         name: string;
         description?: string;
       };
       expect(manifest.name).toBe("bkit-serena");
       expect(manifest.description?.length).toBeGreaterThan(0);
   
       const rawConfig = fs.readFileSync(path.join(templateDir, "mcp_config.json"), "utf-8");
       expect(rawConfig, "Antigravity plugin configs do not expand ${...} variables").not.toContain(
         "${",
       );
  -    expect(rawConfig).toContain("bkit-serena.context.yml");
  +    expect(rawConfig).toContain("bkit-serena-mcp.sh");
   
       const consumer = fs.mkdtempSync(path.join(scratch, "plugin-consumer-"));
       const pluginDir = path.join(consumer, ".agents", "plugins", "bkit-serena");
       fs.mkdirSync(pluginDir, { recursive: true });
       fs.copyFileSync(path.join(templateDir, "plugin.json"), path.join(pluginDir, "plugin.json"));
       fs.copyFileSync(
         path.join(templateDir, "mcp_config.json"),
         path.join(pluginDir, "mcp_config.json"),
       );
       fs.mkdirSync(path.join(consumer, ".agents", "plugins", "bkit"), { recursive: true });
       fs.writeFileSync(
         path.join(consumer, ".agents", "plugins", "bkit", "plugin.json"),
         '{"name":"bkit"}\n',
         "utf-8",
       );
       fs.writeFileSync(
         path.join(consumer, ".agents", "context.md"),
         "<!-- bkit:start -->\n<!-- bkit:end -->\n<!-- mcp-servers:start -->\nserena\n<!-- mcp-servers:end -->\n",
         "utf-8",
       );
   
       expect(listMcpServers(consumer)).toEqual([
         { file: ".agents/plugins/bkit-serena/mcp_config.json", name: "serena", url: null },
       ]);
       expect(listAntigravityGlobalMcpServers()).toEqual([]);
       expect(missingMcpHosts(consumer, "serena")).toEqual([]);
     });
  ```

- Task 9 `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command" — taken over from Task 3; recorded `red` after the rewrite

  ```diff
     it("live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command", () => {
       const live = JSON.parse(
         fs.readFileSync(path.join(pkgRoot, ".cursor", "mcp.json"), "utf-8"),
       ) as { mcpServers: { serena: { command: string; args: string[] } } };
       const snippet = JSON.parse(
         fs.readFileSync(
           path.join(pkgRoot, ".bkit", "templates", "scripts", "serena", "bkit-serena.cursor.json"),
           "utf-8",
         ),
       ) as { mcpServers: { serena: { command: string; args: string[] } } };
   
       expect(live.mcpServers.serena.command).toBe("/bin/bash");
  -    expect(live.mcpServers.serena.args.join(" ")).toContain("/usr/local/bin/serena");
  -    expect(live.mcpServers.serena.args.join(" ")).toContain("bkit-serena.context.yml");
  +    expect(live.mcpServers.serena.args.join(" ")).toContain("bkit-serena-mcp.sh");
  +    expect(live.mcpServers.serena.args.join(" ")).not.toContain("start-mcp-server");
       expect(live.mcpServers.serena).toEqual(snippet.mcpServers.serena);
     });
  ```

- Task 11 `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies" — taken over from Task 3; recorded `updated` after the rewrite

  ```diff
     it("adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies", () => {
       for (const rel of [
         "scripts/serena/bkit-serena-mcp.sh",
         "scripts/serena/bkit-serena.mcp.json",
         "scripts/serena/bkit-serena.codex.toml",
         "scripts/serena/bkit-serena.opencode.json",
         "scripts/serena/bkit-serena.context.yml",
         "scripts/serena/bkit-serena.cursor.json",
         ".agents/plugins/bkit-serena/plugin.json",
  -      ".agents/plugins/bkit-serena/mcp_config.json",
       ]) {
         expect(ADOPTED[rel], rel).toEqual(identical);
         expect(fs.existsSync(path.join(repo, rel)), rel).toBe(true);
         expect(fs.existsSync(path.join(templatesRoot, rel)), rel).toBe(true);
         expect(fs.readFileSync(path.join(repo, rel), "utf-8"), rel).toBe(
           fs.readFileSync(path.join(templatesRoot, rel), "utf-8"),
         );
       }
   
  +    const workspaceConfig = ".agents/plugins/bkit-serena/mcp_config.json";
  +    expect(ADOPTED[workspaceConfig]).toEqual({
  +      status: "adopted",
  +      edits: [
  +        {
  +          kind: "adapt",
  +          what: "distinguish the workspace server from an existing global Serena",
  +          fill: '"serena": {',
  +          with: '"serena_ws": {',
  +        },
  +      ],
  +    });
  +    expect(fs.existsSync(path.join(repo, workspaceConfig))).toBe(true);
  +    expect(fs.existsSync(path.join(templatesRoot, workspaceConfig))).toBe(true);
  +    const templateConfig = fs.readFileSync(path.join(templatesRoot, workspaceConfig), "utf-8");
  +    const adoptedConfig = fs.readFileSync(path.join(repo, workspaceConfig), "utf-8");
  +    expect(Object.keys(JSON.parse(templateConfig).mcpServers)).toEqual(["serena"]);
  +    expect(Object.keys(JSON.parse(adoptedConfig).mcpServers)).toEqual(["serena_ws"]);
  +    expect(countOf(templateConfig, '"serena": {')).toBe(1);
  +    expect(countOf(adoptedConfig, '"serena_ws": {')).toBe(1);
  +    expect(adoptedConfig).toBe(templateConfig.replace('"serena": {', '"serena_ws": {'));
  +
       expect(fs.existsSync(path.join(repo, "scripts/serena/bkit-serena.antigravity.json"))).toBe(
         false,
       );
       expect(ADOPTED["scripts/serena/bkit-serena.antigravity.json"]).toBeUndefined();
   
       const serena = parseYamlText(
         fs.readFileSync(path.join(repo, ".serena/project.yml"), "utf-8"),
       ) as { ignored_paths: string[]; excluded_tools: string[] };
       expect(serena.excluded_tools).not.toContain("activate_project");
       expect(serena.ignored_paths).toEqual(
         expect.arrayContaining([".codex/**", ".agents/plugins/**", ".bkit/core/.agents/**"]),
       );
   
       const graphifyLines = fs
         .readFileSync(path.join(repo, ".graphifyignore"), "utf-8")
         .split("\n")
         .map((line) => line.trim());
       expect(graphifyLines).toEqual(
         expect.arrayContaining([".agents/plugins/", ".bkit/core/.agents/"]),
       );
   
       const vale = fs.readFileSync(path.join(repo, ".vale.ini"), "utf-8");
       expect(vale).toContain("[**/.agents/plugins/**/skills/**/*.md]");
   
       const renovate = fs.readFileSync(path.join(repo, ".github/renovate.json5"), "utf-8");
       expect(renovate).toMatch(/ignorePaths:\s*\[[\s\S]*?"\.agents\/plugins\/bkit\/\*\*"/);
     });
  ```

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

- Task 24 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "bkit's own workflow, prompt and rules text sits exactly at the committed ceilings" — taken over from Task 23; recorded `red` after the rewrite

  ```diff
     it("bkit's own workflow, prompt and rules text sits exactly at the committed ceilings", () => {
       const r = spawnSync("node", [SCRIPT, "check"], { encoding: "utf-8", cwd: path.resolve(".") });
       const out = `${r.stdout}${r.stderr}`;
       expect(out).not.toContain("update --reason");
       expect(out).not.toMatch(/^prompts: \d+ words is above the ceiling/m);
       expect(out).not.toMatch(/^rules: \d+ words is above the ceiling/m);
       expect(out).not.toMatch(/^workflows: \d+ words is above the ceiling/m);
       expect(r.status, out).toBe(0);
       expect(r.stdout).toContain("[bkit:text:ceiling] ok");
     });
  ```

