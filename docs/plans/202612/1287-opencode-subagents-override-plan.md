# OpenCode permission inheritance and reply protection Implementation Plan

> [!CAUTION]
> **Purpose:** Define the three scoped changes and their tests.
> **Rules:** Follow the runbook in order. Keep owner confirmation unchecked until the workflow records a human answer in this chat.

## Context

Generated OpenCode agent tool grants override project permissions. Permission-reply submissions also need a shared hard denial. The latest Q20 C scope in `build-input-1.md` supersedes older wording: preserve inspection and ordinary API use.

Plan caps (`bkit.workflows.plan.tasks`): 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task. This plan uses one group, five tasks and ten TEST FIRST tests.

## Narrative

An owner runs bkit subagents with project permissions intact. Agents cannot submit permission replies through the named CLI or HTTP routes, while ordinary API requests and permission inspection remain available.

## Success Criteria

1. `opencodeToolsBlock` and `applyOpencodeAgent` emit only omitted built-in tools as `false`, never tool grants. `write` and `edit` are `false` only when both are omitted, because OpenCode blocks both tools when either one is `false`. The built-in set is `read`, `write`, `edit`, `grep`, `glob`, `bash`, `webfetch`, `websearch`. Declaring all eight omits the entire `tools:` block.
2. Scratch `opencode --standalone debug agents` inspection shows no generated trailing `shell * allow` or `read * allow` rule after project rules, including on `bkit-build-plan-verify`. Project read and shell asks and denies survive; `write` and `edit` remain denied for agents that omit both.
3. Shared guardrails on all five hosts hard-deny submitting permission replies through `opencode api` and `curl` / `wget` to `/api/session/*/permission/*/reply`. Ordinary API requests and read-only permission inspection keep their existing classification.
4. Generated OpenCode `permission.bash` patterns distinguish reply submissions from inspection. Matching tests, provider documentation, `dist/` and the approved generated copies agree with the sources.
5. Verification uses inert command strings and isolated scratch configuration only. If the distinction cannot be represented, or regeneration changes unrelated permissions or files, stop for review before broadening scope.
6. The two hand-written release agents in `.opencode/agents/` grant no tool either, and disable exactly the built-in tools that their `.claude/agents/` masters omit.

## Process Sketch

- **WHEN** an OpenCode agent is rendered → omitted built-in tools are disabled and project permissions remain inherited.
- **WHEN** a hook receives a permission-reply submission string → it denies the call on every host.
- **WHEN** a hook receives an ordinary request or inspection string → the new rule does not match; existing rules still apply.
- **IF** a host pattern cannot preserve inspection → stop before changing that pattern.

## Concrete Example

A prompt declaring `Read` and `Bash` renders `write: false` and `edit: false`, with neither `read: true` nor `bash: true`. A prompt declaring only one of `Write` and `Edit` renders neither `write: false` nor `edit: false`. Inert fixtures submit a CLI reply string and HTTP reply strings to the local classifier, receiving hard denials. Inspection fixtures retain their previous classification. No fixture executes the represented command.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Read-only prompt allowing Read and Bash | Disable omitted built-ins, including both `write` and `edit`; inherit project read and bash rules. |
| Exactly one of Write and Edit declared | Emit neither `write: false` nor `edit: false`. OpenCode then offers both tools, and the project's own rules still decide. |
| All eight built-ins declared | Omit the whole tools block. |
| Inline tools array or declared MCP tools | Preserve parsing; emit no MCP or built-in `true` grants. Custom MCP restriction remains outside scope. |
| No declared tools | Preserve the existing omitted-field behavior. |
| A release agent that the generator does not write | Its `tools` block equals what the generator would write for its Claude master. |
| CLI permission-reply submission | Hard deny, including repeated calls. |
| HTTP reply submission through curl or wget | Hard deny through shared hooks. |
| Read-only inspection, including GET on a permission route | The new denial does not match. |
| Ordinary API request | The new denial does not match. |
| Existing owner-only refusal on a host unable to prompt | Preserve it. |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Disable omitted built-ins without any true grants, including inline arrays and MCP declarations | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| Omit tools when all built-ins are declared; preserve missing-field behavior | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| Hard-deny CLI and HTTP permission-reply submissions on repeated calls | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| Preserve read-only permission inspection and ordinary API requests | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| Generated OpenCode deny globs reject reply submissions and preserve inspection, other API requests and base rules | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| Every rendered host hook rejects the inert CLI and curl/wget reply strings | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Every rendered host hook preserves ordinary request and inspection classifications | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Scratch rendered agents retain project asks and denies without trailing generated allows | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| The hand-written OpenCode release agents disable what their Claude masters omit and grant nothing | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| Disable `write` and `edit` only when both are omitted; emit neither entry when one or both are declared | Unit | `.bkit/core/engine/render/hosts.test.ts` | 5 |

## Out of Scope

Leaves out custom per-agent MCP restriction (already unenforced on Codex/Antigravity).

No generic API block, new approval service or attempt to catch deliberate evasions.

No broad API or inspection denial, permission changes outside approval, other host edits or new service.

## Breaking Changes & Naming Review

No consumer-facing name or API changes. Keep the shared rule id `opencode-permission-reply`.

**Sensitive-file changes:**

- `.bkit/core/engine/render/hosts.ts` — Update `opencodeToolsBlock` and `applyOpencodeAgent` to disable only omitted built-ins. Preserve absent declarations, omit empty blocks and emit no grants. In `opencodeToolsBlock`, disable `write` and `edit` only when both are omitted, approved by the owner on 2 January 2027 with "Q151 A" ([details](https://github.com/cbartens/bkit/issues/1287#issuecomment-8303577294)).
- `.bkit/core/hooks/guardrails-deny.js` — Add `opencode-permission-reply` to deny only permission reply submissions through `opencode api` and HTTP submissions through `curl` or `wget` to `/api/session/*/permission/*/reply`.
  - A `curl` or `wget` post to another address that carries the full web address of a permission reply as a separate word, such as the value of `-e` or `-d`, is always refused too, approved by the manager, 2 January 2027, step 2 ([question](https://github.com/cbartens/bkit/issues/1287#issuecomment-8308016812)).
- `.bkit/core/engine/install/shell-permissions.ts` — Map that rule to OpenCode `permission.bash` only. Preserve existing ordering, base entries and other hosts’ permission settings.
- `dist/render/hosts.js` — Compile the OpenCode renderer change, including the `write` and `edit` rule (owner: "Q151 A").
- `dist/install/shell-permissions.js` — Compile the OpenCode shell permission change.
- `.opencode/agents/bkit-audit-generate.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-build-challenge-1.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-challenge-2.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-install-skills.md` — Replace grants with `false` only for `webfetch`, `websearch`; the line `edit: false` goes (owner: "Q151 A").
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
- `.opencode/agents/bkit-design-brainstorm-ideate-1.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`; the line `edit: false` goes (owner: "Q151 A").
- `.opencode/agents/bkit-design-brainstorm-ideate-2.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`; the line `edit: false` goes (owner: "Q151 A").
- `.opencode/agents/bkit-design-brainstorm-ideate-3.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`; the line `edit: false` goes (owner: "Q151 A").
- `.opencode/agents/bkit-design-generate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-organise.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-review-1.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-review-2.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-spike.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-update.md` — Replace grants with `false` only for `webfetch`, `websearch`; the line `write: false` goes (owner: "Q151 A").
- `.opencode/agents/bkit-plan-generate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-review-1.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-review-2.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-scope-check.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-update.md` — Replace grants with `false` only for `webfetch`, `websearch`; the line `write: false` goes (owner: "Q151 A").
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
- The next five files, and the three fingerprints of the first three in `.bkit/version`, approved by the owner on 2 January 2027 with "Q147 B" ([details](https://github.com/cbartens/bkit/issues/1287#issuecomment-8302877454)):
  - `.opencode/agents/bkit-build-plan-gaps-remediate-raised.md` — Replace grants with `false` only for `webfetch`, `websearch`.
  - `.opencode/agents/bkit-build-test-proof.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
  - `.opencode/agents/bkit-debug-failure-diagnose-raised.md` — Remove the `tools` block because all eight built-ins are declared.
  - `.opencode/agents/utility-new-release.md` — By hand: replace grants with `false` only for `grep`, `glob`, `webfetch`, `websearch`.
  - `.opencode/agents/utility-pre-release-check.md` — By hand: replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/opencode.json` — Regenerate only the submission denials in `permission.bash`.
- `.claude/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.codex/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.cursor/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.opencode/plugin/bkit-guardrails.js` — Regenerate the shared permission reply rule only.
- `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.bkit/core/.bkit/providers.md` — Document inherited OpenCode permissions, the submission-only denial and the `write` and `edit` rule (owner: "Q151 A").
- `.bkit/providers.md` — Mirror the provider guide changes.
- `.bkit/version` — Refresh only changed existing `canonicalHashes` values for the 43 listed agents that the generator writes, OpenCode config, Claude, Codex, Cursor and OpenCode hooks, and provider mirror. Add no keys. Refresh the hashes of the six agents above that lose a line once more (owner: "Q151 A").
- The next three changes, approved by the manager, 2 January 2027, step 1, rule `Keep current` ([question](https://github.com/cbartens/bkit/issues/1287#issuecomment-8307954386)):
  - `.bkit/core/.bkit/prompts.md` — Replace line 140 only: OpenCode's `tools` map holds only `false` entries for built-in tools and names no MCP tool.
  - `.bkit/prompts.md` — Mirror that line.
  - `.bkit/version` — Refresh the existing hash of `.bkit/prompts.md`.

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Alternative Approaches & Recommendations

1. Smallest fix (verbatim suggestion): Emit only `<omitted-tool>: false` in `opencodeToolsBlock` and add one `opencode-permission-reply` row to `SHELL_DENY_TABLE` + `buildOpencodeShellPermissions`. Leaves out custom per-agent MCP restriction (already unenforced on Codex/Antigravity).
   Adopt this shape with Q20 C's submission-only restriction. It serves `Quality code out` and `Build on the host` without adding a service or changing unrelated permissions.
2. How it was found (verbatim): Observed live during the [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) OpenCode `v2.6.5` field tests on 2026-12-20 (`bkit-build-plan-verify` ran `--by=owner` silently; `Build` manager self-approved a worker's pending permission request via `opencode api post /api/session/.../permission/.../reply`).
3. Owner-choice suggestion (verbatim): Generate only the disabled tool entries. Restrict the new shared denial and OpenCode shell patterns to submitting permission replies through the named CLI and HTTP routes. Keep ordinary API requests and read-only permission inspection available. Show those cases in the same parity tests and scratch agent check. Keep the existing owner-only refusal where the host cannot reach an owner. Stop before broadening a pattern if it cannot distinguish those cases. No generic API block, new approval service or attempt to catch deliberate evasions.

## Open Questions & Assumptions

- [check this first] Verify locally that the installed OpenCode inspection command remains read-only and accepts the stated arguments before scratch inspection. Do not start sessions or send requests.
- [check this first] The shared denial table is consumed by other host permission generators. Verify the new row leaves those configurations unchanged; stop before any additional protected edit.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | `docs/architecture.md` § Package boundaries, Consumer Integration Model, File placement | Covered | Extend canonical render and hook sources; regenerate approved copies. |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` § Stack, Build & Output, Conventions | Covered | Use existing TypeScript, shared JavaScript hooks and Vitest. No dependency changes. |
| Security | `docs/security.md` | Yes | `docs/security.md` § Trust boundaries, Authorization, Input validation | Covered | Keep host permission ownership and existing owner-only refusals. No new service or credentials. |
| Testing | `docs/testing.md` | Yes | `docs/testing.md` § Stack, Tiers this project has, Test data, Which tier does a behaviour need?, OpenCode host test coverage | Covered | Use inert unit fixtures and real rendered local hooks/config files. The scratch debug check is inspection only. |
| Providers | `.bkit/providers.md` | Yes | `.bkit/core/.bkit/providers.md` § Guardrails, Hooks; source located via `.agents/docs.md` | Partial | Update only disable-only rendering and reply-submission behavior in the canonical provider guide; regenerate its mirror. |
| Database | `docs/data-schema.md` | No — no stored-format change | None | Not applicable | None. |
| UI | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Deployment | `docs/deployments.md` | No — no release or CI change | None | Not applicable | None. |
| Observability | `docs/observability.md` | No — existing guard denial advice suffices | None | Not applicable | Keep the existing denial reporting contract. |

## Reuse Inventory

Searches used filtered file discovery, capped symbol matches and reads of the matching implementations. `docs/capabilities.md` lists the existing install and render modules; `docs/areas.md` identifies the host-adaptation responsibility. Existing repo practice supplies all capabilities; no framework or dependency is introduced.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Disable-only agent tools | `.bkit/core/engine/render/hosts.ts` | `rg --files .bkit/core/engine/render`; `rg -n -m 8 'opencodeToolsBlock\|applyOpencodeAgent\|tools:'` on hosts source/tests; read both functions | `opencodeToolsBlock`, `applyOpencodeAgent`; native boolean tools map | EXTEND | Change the existing transform, not its callers. Task 1. |
| Renderer regression coverage | `.bkit/core/engine/render/hosts.test.ts` | Same symbol search; read existing OpenCode cases | Existing Vitest renderer suite | EXTEND | Replace affected grant expectations and cover omitted tools. Task 1. |
| Shared reply denial | `.bkit/core/hooks/guardrails-deny.js` | `rg -n -m 12 'SHELL_DENY\|shellDenyTable'` on hook source; read table | `shellDenyTable` / `SHELL_DENY_TABLE` | EXTEND | Add one shared rule and its runtime matching in this file. Task 2. |
| Generated reply-submission denials | `.bkit/core/engine/install/shell-permissions.ts` | `rg -n -m 12 'buildOpencodeShell\|permission'` on generator; read OpenCode builder and row dispatch | `buildOpencodeShellPermissions`, existing shared-table loading and native permission globs | EXTEND | Extend only the OpenCode representation; retain other host outputs. Task 2. |
| Classifier coverage | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | Capped `it(` and permission searches; read hard-tier tests and `tiersOf` | Existing in-process classifier fixtures | EXTEND | Test only inert command strings. Task 2. |
| Generated glob coverage | `.bkit/core/engine/install/shell-permissions.test.ts` | Capped builder search; read generated-pattern parity test | Existing generated pattern evaluator | EXTEND | Check submissions and preservation cases against actual generated entries. Task 2. |
| Rendered hook and scratch configuration proof | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | Capped hook/permission search; read hook subprocess adapters and OpenCode harness | Existing five-host fixture harness | EXTEND | Run actual rendered hooks locally and inspect generated scratch agent/config artifacts. Task 3. |
| Provider guidance | `.bkit/core/.bkit/providers.md` | `rg -n -m 8 '^##\|^###\|OpenCode\|Subagents\|Guardrails'`; read Guardrails and Hooks | Canonical host catalog | EXTEND | State inheritance and submission-only denial once in the relevant sections. Task 3. |

## Architecture & Component Changes

**Ledger rows:** None.

- [MODIFY] `.bkit/core/engine/render/hosts.ts`: emit only disabled built-ins; retain existing model, effort and body transforms.
- [MODIFY] `.bkit/core/hooks/guardrails-deny.js`: shared submission-only denial with existing advice semantics.
- [MODIFY] `.bkit/core/engine/install/shell-permissions.ts`: OpenCode submission-only patterns with existing base ordering and other hosts preserved.
- [MODIFY] The four existing test files in the matrix and `.bkit/core/.bkit/providers.md`: matching evidence and guidance.
- Regenerate `dist/`, managed OpenCode agents/configuration, five guardrails copies, provider mirror and matching version hashes from this worktree only. Preview the diff in isolation; stop on any unrelated or unapproved protected delta.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Preserve inherited permissions and deny reply submissions

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Switch OpenCode agent rendering to disable-only tools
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
  - **DONE WHEN:** All three named integration tests pass across five rendered host hooks and real scratch files. Build with `pnpm build`, then preview `pnpm tsx .bkit/core/engine/cli.ts upgrade` from this worktree in isolation before refreshing only approved outputs. No generated agent tool field grants true. Read-only scratch `opencode --standalone debug agents` shows zero trailing shell/read wildcard allows on `bkit-build-plan-verify` after project asks/denies, while omitted editing tools remain denied. The provider mirror and approved dist/hooks/config/version hashes match sources; unexpected deltas stop the task. Live check 1 (`docs/plans/202612/logs/1287-opencode-subagents-override/manager-live-check-1.md`) passed for the override itself: no generated allow follows the project's rules. It also found that six agents lose file writing, which Task 5 fixes. Run no second live check without the owner's word.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host hard-denies opencode api permission self-approval` fails on rendered hooks accepting inert CLI or curl/wget reply submissions before Task 2 lands.
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host preserves permission inspection and ordinary opencode api requests` fails on missing submission discrimination or changed inspection/request decisions; pair negative controls with denied submissions in the same rendered-host table.
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `scratch OpenCode agents preserve project permission rules without generated allows` fails on rendered scratch agents introducing true grants after project asks/denies or failing to disable omitted editing tools.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Remove the tool grants from the two hand-written OpenCode release agents
  - **READ:** `docs/testing.md`: unit test placement and repository files as test input.
  - **UPDATE:** `.opencode/agents/utility-new-release.md`: by hand, replace the lines of the `tools` block with `grep: false`, `glob: false`, `webfetch: false` and `websearch: false`; change nothing else.
  - **UPDATE:** `.opencode/agents/utility-pre-release-check.md`: by hand, replace the lines of the `tools` block with `webfetch: false` and `websearch: false`; change nothing else.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: add the named test below.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The named test passes, and the diff of the two agent files against `origin/dev` shows only their `tools` blocks. Their `.claude/agents/` and `.codex/agents/` copies are unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `the hand-written OpenCode release agents disable what their Claude masters omit` fails on `read: true` and the other grants in both files, where the `tools` block must equal `opencodeToolsBlock` of the matching `.claude/agents/` file.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Disable `write` and `edit` only when an agent omits both
  - **READ:** `docs/plans/202612/logs/1287-opencode-subagents-override/manager-live-check-1.md`: § Surprise, the six agents and the cause.
  - **READ:** `docs/technology.md`: build this worktree's dist output.
  - **READ:** `docs/testing.md`: unit test placement and inert fixtures.
  - **READ:** `.bkit/authoring.md`: All Agent-Read Files, Docs and Before You Save for the provider guide.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: add the named test below. Change the existing test `rewrites the tools block to opencode's object map (not the Claude array)`, which declares Edit without Write, to expect no `write: false`.
  - **UPDATE:** `opencodeToolsBlock` in `.bkit/core/engine/render/hosts.ts`: emit `write: false` and `edit: false` only when the prompt declares neither tool. This narrows Task 1's rule; every other built-in keeps it. Update the function's comment to match.
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: state this rule and its cause in the `tools` row that describes the OpenCode entries.
  - **DEPENDS ON:** 1, 3
  - **DONE WHEN:** The named test and the renderer suite pass. Build with `pnpm build`, then preview `pnpm tsx .bkit/core/engine/cli.ts upgrade` from this worktree in isolation before refreshing the outputs.
    - In `.opencode/agents/`, `bkit-build-install-skills.md` and `bkit-design-brainstorm-ideate-1.md`, `-2.md` and `-3.md` lose only the line `edit: false`; `bkit-design-update.md` and `bkit-plan-update.md` lose only the line `write: false`. All six keep the file permission they need: none has a `write: false` or `edit: false` line.
    - Agents that need neither tool still have both switched off: `bkit-utility-update-tracker.md` is unchanged, with `write: false` and `edit: false`.
    - The other generated changes are `dist/render/hosts.js`, the mirror `.bkit/providers.md`, and the hashes of the six agents and that mirror in `.bkit/version`. Any other change stops the task.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `opencodeToolsBlock disables write and edit only when both are omitted` fails on `edit: false` for a prompt that declares only Write and on `write: false` for one that declares only Edit; the same test expects both entries when neither is declared and no entry for either when both are.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

## Verification Plan

Record all group tests before implementation so the Task 3 parity failures precede Task 2's fix. Run matching unit and integration suites and required local gates. Inspect source-to-generated diffs and the scratch consumer footprint. No real API requests, permission replies, model sessions, offensive probing or evasion testing. Use the worktree's source CLI and built output for generation; never use the main checkout's executable to render here. Stop before any extra protected edit or branch landing.

## Rollback Strategy

Code-only — revert the change with its generated artifacts together.
