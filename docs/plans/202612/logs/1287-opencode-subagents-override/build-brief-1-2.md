# Brief: group 1 — Preserve inherited permissions and deny reply submissions

Plan: OpenCode permission inheritance and reply protection Implementation Plan

## Why and what

### Context

Generated OpenCode agent tool grants override project permissions. Permission-reply submissions also need a shared hard denial. The latest Q20 C scope in `build-input-1.md` supersedes older wording: preserve inspection and ordinary API use.

Plan caps (`bkit.workflows.plan.tasks`): 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task. This plan uses one group, three tasks and eight TEST FIRST tests.

### Narrative

An owner runs bkit subagents with project permissions intact. Agents cannot submit permission replies through the named CLI or HTTP routes, while ordinary API requests and permission inspection remain available.

### Success Criteria

1. `opencodeToolsBlock` and `applyOpencodeAgent` emit only omitted built-in tools as `false`, never tool grants. The built-in set is `read`, `write`, `edit`, `grep`, `glob`, `bash`, `webfetch`, `websearch`. Declaring all eight omits the entire `tools:` block.
2. Scratch `opencode --standalone debug agents` inspection shows no generated trailing `shell * allow` or `read * allow` rule after project rules, including on `bkit-build-plan-verify`. Project read and shell asks and denies survive; omitted editing tools remain denied.
3. Shared guardrails on all five hosts hard-deny submitting permission replies through `opencode api` and `curl` / `wget` to `/api/session/*/permission/*/reply`. Ordinary API requests and read-only permission inspection keep their existing classification.
4. Generated OpenCode `permission.bash` patterns distinguish reply submissions from inspection. Matching tests, provider documentation, `dist/` and the approved generated copies agree with the sources.
5. Verification uses inert command strings and isolated scratch configuration only. If the distinction cannot be represented, or regeneration changes unrelated permissions or files, stop for review before broadening scope.

### Out of Scope

Leaves out custom per-agent MCP restriction (already unenforced on Codex/Antigravity).

No generic API block, new approval service or attempt to catch deliberate evasions.

No broad API or inspection denial, permission changes outside approval, other host edits or new service.

### Sensitive-file changes

**Sensitive-file changes:**
- `.bkit/core/engine/render/hosts.ts` — Update `opencodeToolsBlock` and `applyOpencodeAgent` to disable only omitted built-ins. Preserve absent declarations, omit empty blocks and emit no grants.
- `.bkit/core/hooks/guardrails-deny.js` — Add `opencode-permission-reply` to deny only permission reply submissions through `opencode api` and HTTP submissions through `curl` or `wget` to `/api/session/*/permission/*/reply`.
- `.bkit/core/engine/install/shell-permissions.ts` — Map that rule to OpenCode `permission.bash` only. Preserve existing ordering, base entries and other hosts’ permission settings.
- `dist/render/hosts.js` — Compile the OpenCode renderer change.
- `dist/install/shell-permissions.js` — Compile the OpenCode shell permission change.
- `.opencode/agents/bkit-audit-generate.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-build-challenge-1.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-challenge-2.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-install-skills.md` — Replace grants with `false` only for `edit`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-convert.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-current.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-gaps-remediate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-tasks.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-tests.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-verify.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-debug-abort-handover.md` — Replace grants with `false` only for `grep`, `glob`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-debug-failure-diagnose.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-debug-failure-remediate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-debug-failure-reproduce.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-debug-failure-soak.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-brainstorm-ideate-1.md` — Replace grants with `false` only for `edit`, `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-brainstorm-ideate-2.md` — Replace grants with `false` only for `edit`, `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-brainstorm-ideate-3.md` — Replace grants with `false` only for `edit`, `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-generate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-organise.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-review-1.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-review-2.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-spike.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-update.md` — Replace grants with `false` only for `write`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-generate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-review-1.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-review-2.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-scope-check.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-update.md` — Replace grants with `false` only for `write`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-ship-conflict-resolve.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-ship-deferred-sweep.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-ship-update-docs.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-compress-markdown.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-decisions.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-deferrals.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-documentation.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-failures.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-knowledge.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-roadmap.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-tracker.md` — Replace grants with `false` only for `write`, `edit`, `webfetch`, `websearch`.
- `.opencode/opencode.json` — Regenerate only the submission denials in `permission.bash`.
- `.claude/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.codex/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.cursor/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.opencode/plugin/bkit-guardrails.js` — Regenerate the shared permission reply rule only.
- `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.bkit/core/.bkit/providers.md` — Document inherited OpenCode permissions and the submission-only denial.
- `.bkit/providers.md` — Mirror the provider guide changes.
- `.bkit/version` — Refresh only changed existing `canonicalHashes` values for the 40 listed agents, OpenCode config, Claude, Codex, Cursor and OpenCode hooks, and provider mirror. Add no keys.

## Where it fits

- Group 1: Preserve inherited permissions and deny reply submissions — this group
  - TASK 1: Switch OpenCode agent rendering to disable-only tools — open
  - TASK 2: Hard-deny permission-reply submissions in shared hooks and OpenCode shell patterns — open
  - TASK 3: Prove five-host parity, document behavior and regenerate approved artifacts — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Switch OpenCode agent rendering to disable-only tools
  - **READ:** `docs/architecture.md`: canonical render sources and mirror boundaries.
  - **READ:** `docs/technology.md`: build output and test conventions.
  - **READ:** `docs/security.md`: inherited host permissions and owner authority.
  - **READ:** `docs/testing.md`: inert fixtures and local integration boundaries.
  - **UPDATE:** `.bkit/core/engine/render/hosts.ts`: change `opencodeToolsBlock` and `applyOpencodeAgent` to compute omitted tools from the eight built-ins; emit only `false`, omit an empty block, and preserve omitted-field behavior. Emit no MCP grants.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: update affected true-grant expectations, cover array forms and fix broken renderer tests.
  - **DONE WHEN:** Both named tests and the renderer suite pass; no rendered OpenCode agent tool field grants `true`, and all-built-ins agents omit `tools:`.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `opencodeToolsBlock emits false for omitted built-in tools and never emits true` fails on generated grants overriding inherited restrictions instead of disabling omitted built-ins.
    - `.bkit/core/engine/render/hosts.test.ts` `applyOpencodeAgent omits tools block when all built-in tools are declared` fails on an unnecessary tools block granting all built-ins; also covers missing tools without narrowing them.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Hard-deny permission-reply submissions in shared hooks and OpenCode shell patterns
  - **READ:** `docs/security.md`: preserve owner-only refusals and ordinary permission inspection.
  - **READ:** `docs/testing.md`: assert classifier decisions and generated pattern behavior with inert inputs.
  - **UPDATE:** `.bkit/core/hooks/guardrails-deny.js`: add `opencode-permission-reply` to `shellDenyTable` / `SHELL_DENY_TABLE`, matching CLI and curl/wget HTTP reply submissions only. Preserve ordinary API requests and read-only inspection.
  - **UPDATE:** `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`: render submission-only OpenCode denies from the shared row; preserve base entries, order and other host generators. Stop if another protected file or broader denial is required.
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: add inert submission and inspection fixtures, repeated-denial checks, and fix affected tests.
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.test.ts`: test actual generated patterns against reply and inspection strings, ordinary requests and existing base rules; fix affected tests.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The three named tests and both affected suites pass; CLI and HTTP submissions are hard-denied on every call, inspection and ordinary requests retain their prior classification, and unrelated generated permission lists are unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `opencode api permission reply calls are hard-denied` fails on CLI and curl/wget submission fixtures being allowed, including repeated calls.
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `read-only permission inspection and other opencode api reads stay allowed` fails on the reply rule lacking the discriminating contract or denying inspection and ordinary requests; couple its positive controls to the same reply-denial fixture table.
    - `.bkit/core/engine/install/shell-permissions.test.ts` `buildOpencodeShellPermissions denies opencode api permission replies` fails on generated entries missing submission denies; the same test verifies inspection, ordinary requests, base rules and other host outputs stay unchanged.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Prove five-host parity, document behavior and regenerate approved artifacts
  - **READ:** `docs/architecture.md`: regenerate from worktree sources and inspect the scratch consumer footprint.
  - **READ:** `docs/technology.md`: build this worktree's dist output.
  - **READ:** `docs/security.md`: preserve existing owner-only refusal behavior.
  - **READ:** `docs/testing.md`: actual rendered hooks, isolated fixtures and OpenCode coverage.
  - **READ:** `.bkit/authoring.md`: All Agent-Read Files, Docs and Before You Save for the provider guide.
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: extend the real rendered five-host harness with inert reply and inspection fixtures; add scratch rendered-agent/configuration checks without mocking the rendering or hook boundary. Never execute the represented requests. Fix broken parity tests.
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: document disable-only OpenCode inheritance and submission-only denial in the existing Guardrails and subagent guidance; retain owner-only refusal behavior and eliminate duplicate wording.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** All three named integration tests pass across five rendered host hooks and real scratch files. Build with `pnpm build`, then preview `pnpm tsx .bkit/core/engine/cli.ts upgrade` from this worktree in isolation before refreshing only approved outputs. No generated agent tool field grants true. Read-only scratch `opencode --standalone debug agents` shows zero trailing shell/read wildcard allows on `bkit-build-plan-verify` after project asks/denies, while omitted editing tools remain denied. The provider mirror and approved dist/hooks/config/version hashes match sources; unexpected deltas stop the task.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host hard-denies opencode api permission self-approval` fails on rendered hooks accepting inert CLI or curl/wget reply submissions before Task 2 lands.
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host preserves permission inspection and ordinary opencode api requests` fails on missing submission discrimination or changed inspection/request decisions; pair negative controls with denied submissions in the same rendered-host table.
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `scratch OpenCode agents preserve project permission rules without generated allows` fails on rendered scratch agents introducing true grants after project asks/denies or failing to disable omitted editing tools.

<!-- bkit:task 3 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Disable-only agent tools | `.bkit/core/engine/render/hosts.ts` | `rg --files .bkit/core/engine/render`; `rg -n -m 8 'opencodeToolsBlock\|applyOpencodeAgent\|tools:'` on hosts source/tests; read both functions | `opencodeToolsBlock`, `applyOpencodeAgent`; native boolean tools map | EXTEND | Change the existing transform, not its callers. Task 1. |
| Renderer regression coverage | `.bkit/core/engine/render/hosts.test.ts` | Same symbol search; read existing OpenCode cases | Existing Vitest renderer suite | EXTEND | Replace affected grant expectations and cover omitted tools. Task 1. |
| Shared reply denial | `.bkit/core/hooks/guardrails-deny.js` | `rg -n -m 12 'SHELL_DENY\|shellDenyTable'` on hook source; read table | `shellDenyTable` / `SHELL_DENY_TABLE` | EXTEND | Add one shared rule and its runtime matching in this file. Task 2. |
| Generated reply-submission denials | `.bkit/core/engine/install/shell-permissions.ts` | `rg -n -m 12 'buildOpencodeShell\|permission'` on generator; read OpenCode builder and row dispatch | `buildOpencodeShellPermissions`, existing shared-table loading and native permission globs | EXTEND | Extend only the OpenCode representation; retain other host outputs. Task 2. |

Reuse Inventory rows left out: 4; Architecture entries left out: 0 — read them in docs/plans/202612/1287-opencode-subagents-override-plan.md § Reuse Inventory and § Architecture & Component Changes.
