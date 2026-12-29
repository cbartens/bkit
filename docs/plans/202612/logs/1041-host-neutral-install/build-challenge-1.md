Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An Antigravity consumer keeps a plugin at `.agents/plugins/github work/` whose header drops `projects`. The board-sync advisory names `.agents/plugins/githubwork/mcp_config.json`, a file that does not exist, and a second folder `githubwork` collapses onto the same name
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/github.ts:217` · **Goal:** in · **Confidence:** proven · **Evidence:** The Task 6 fix runs every omitting file through `stripUnsafeTipPath` (`github.ts:217`). That function deletes whitespace, `[]()*<>`, quotes and backticks outright (`detect.ts:513-515`), so a legitimate folder name loses characters rather than being shown safely. A `tsx` probe on the worktree code (Antigravity sentinel `.agents/plugins/bkit/plugin.json`, board URL set, plugin header `context,issues`) gave these results. `github work` → `.agents/plugins/githubwork/mcp_config.json`, `github (work)` → the same path, `team's-github` → `.agents/plugins/teams-github/mcp_config.json`, `[draft] github` → `.agents/plugins/draftgithub/mcp_config.json`. `fs.existsSync` was false for every named path. Success Criterion 2 and the Narrative require the advisory to name "the host file at fault", and `.bkit/core/.bkit/install.md:267` documents the omitting file as "named in the advisory". An agent acting on `.bkit/advisories.md` either finds no such file, or creates a new folder without a `plugin.json`, which `antigravityPluginMcpMaps` (`detect.ts:550-574`) never reads, so the advisory keeps firing. The input is an ordinary folder name, so this can happen by accident. It is LOW because the toolset finding itself still fires, and the action text still names `.agents/plugins/<name>/mcp_config.json` in general. The `mcp-scope` tip (`catalogue.ts:284`) renders plugin paths the same way, but that code predates this change.
  - **DONE WHEN:** For a plugin folder whose name holds a character that `stripUnsafeTipPath` removes, the board-sync `detect` text either names a path that leads to the real folder, or says that the folder name was withheld. One way to do this is to replace each removed character with `?`, so the named path still matches the real folder as a glob. A folder whose name differs from another only by removed characters (`a b` and `ab`) does not render as the same path. The Task 6 test `buildGithubProjectAdvisory > strips control characters and backticks from a plugin folder name it names` still passes: no line break, ANSI escape, backtick or `**Action:**` text from a folder name reaches `detect`.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory > does not name a nonexistent path for a plugin folder with a space` fails on `detect` containing `.agents/plugins/githubwork/mcp_config.json` for an enabled plugin folder `github work` whose `X-MCP-Toolsets` is `context,issues`
    - `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory > names two plugin folders that differ only by a space as two different paths` fails on `detect` naming `.agents/plugins/ab/mcp_config.json` twice for plugin folders `a b` and `ab` that both omit `projects`

<!-- bkit:task 1 end -->
