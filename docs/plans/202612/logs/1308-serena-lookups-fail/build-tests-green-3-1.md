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
| 11 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies" | updated | passed |

## Gaps

None.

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


## Taken over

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

