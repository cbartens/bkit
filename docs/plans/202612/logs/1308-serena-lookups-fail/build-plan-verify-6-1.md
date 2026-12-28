Verdict: FAIL
Failures: 1
Fixable: false
Tasks: 17, 18, 19
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Test-first audit (`build-tests-green-6-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 4 Group 6 `TEST FIRST` tests ran red and passed).
- Decisions checked: `build-decision-1-5.md` (`Fix now` for Tasks 17–20; no gap accepted) and `build-decision-1-6.md` (owner Q5 approved raising the `workflows` word ceiling from 59325 to 59357 for Task 16 only; no owner decision approves raising it further to 59412).
- Satisfied:
  - **TASK 17** — `.bkit/core/engine/checks/tips/catalogue.ts` (`hasAntigravitySerenaPlugin`, `missingSerenaHosts`) and rebuilt `dist/checks/tips/catalogue.js` (`pnpm bkit:check:dist` exit 0) treat an enabled Antigravity workspace plugin registering a `serena` alias (such as `serena_ws` in `.agents/plugins/bkit-serena/mcp_config.json`) as wired while still respecting disabled plugins/entries via `listMcpServers`; verified by `catalogue.test.ts` (102/102 passed) and live `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG="" node dist/cli.js tips` staying quiet on `serena`.
  - **TASK 18** — `.bkit/templates/scripts/serena/bkit-serena-mcp.sh` and byte-identical `scripts/serena/bkit-serena-mcp.sh` guard `HOME` with `${HOME:+...}` + `[ -n ... ]`, still prepend a discovered `node`/`npm` directory when present, and exit 127 on missing `node`/`npm` only when `.serena/project.yml` (or `.serena/project.local.yml`) configures a Node-backed language server (`typescript`, `typescript_vts`, `angular`, `svelte`); verified by `templates-content.test.ts` (149/149 passed) and 8 live probes (python without node, unset/empty `HOME`, all 4 Node-backed servers without node, and fnm discovery).
  - **TASK 19** — `serenaWorktreeCheck` in `.bkit/core/engine/commands/workflow/worktrees.ts` (receiving `ctx.cwd` from `worktreesCommand`) and rebuilt `dist/commands/workflow/worktrees.js` (`pnpm bkit:check:dist` exit 0) verify via `git rev-parse --path-format=absolute --git-common-dir` and `fs.realpathSync` that `target` resolves to the current repo's main checkout or a linked worktree under `.worktrees/` and refuse non-empty `initial_prompt` (inline, block, multiline); verified by `worktrees.test.ts` (136/136 passed) and 11 live probes against `dist/commands/workflow/worktrees.js` (main checkout, linked worktree, outside dir, path traversal, escaping symlink, non-worktree `.worktrees/` dir, nested independent git repo, and `initial_prompt` variants).
- Unsatisfied:
  - **TASK 20** — Content, mirrors, and tests are complete: `.bkit/templates/scripts/serena/bkit-serena.context.yml` and byte-identical `scripts/serena/bkit-serena.context.yml` require a verified existing absolute path for `activate_project` and forbid quoting Serena's `Existing project names` list or other checkouts' paths on switch or restoration failure; `.bkit/instructions.md` (`workflow-lookup-return-failure`), all five workflow sources, host mirrors (`node dist/cli.js check`: 0 writes), and render snapshots match (`language-server-switch.test.ts` 4/4, `trackers.test.ts` 110/110, `dogfood-templates.test.ts` 90/90, `instructions.test.ts` 150/150, `instructions.ts` exit 0). However, `pnpm bkit:text:ceiling check` exits 1 (`workflows`: 59412 words vs ceiling 59357, +55 words from Task 20) with `scripts/gate/bkit-text-ceiling.json` unchanged (sensitive gate file, owner-only raise).

## Identified Gaps Log

TASK 20: `scripts/gate/bkit-text-ceiling.json` — Task 20 adds 55 required workflow words (+11 each in `bkit-build.md`, `bkit-debug.md`, `bkit-design.md`, `bkit-plan.md`, `bkit-ship.md`), pushing `workflows` to 59412 vs ceiling 59357 (`pnpm bkit:text:ceiling check` exits 1) with `scripts/gate/bkit-text-ceiling.json` unchanged; raising the ceiling is owner-only (`pnpm bkit:text:ceiling update --reason`) and whether to raise the ceiling vs compress 55 words of unrelated workflow prose is an unmade choice — Fixable: false
