# Brief: group 1 — Antigravity token-safety advice

Plan: Protect the GitHub token in the Antigravity setup advice Implementation Plan

## Why and what

### Context

Issue [#1318](https://github.com/cbartens/bkit/issues/1318): the `tracker-setup-github` advisory's Antigravity route says to run `agy mcp add`, which writes the GitHub token in plain text to `~/.gemini/config/mcp_config.json`, with no `chmod 600` and no `${BKIT_GH_TOKEN:?}` guard.
`.bkit/core/.bkit/providers.md` § MCP config asymmetry — GitHub tracker already gives the safe steps (the issue cites `:637-645`; on this branch they sit at `:678-689`).

### Narrative

When GitHub tracker setup is missing, `bkit check` prints a `tracker-setup-github` advisory (`.bkit/core/engine/checks/after/github.ts:104`). Its Antigravity route tells the user to run `agy mcp add`, which writes the GitHub token in plain text to `~/.gemini/config/mcp_config.json`. The advice has no `chmod 600` step, so the file keeps the default permissions, and no `${BKIT_GH_TOKEN:?}` guard, so an empty variable silently writes an empty `Bearer` header.

`.bkit/core/.bkit/providers.md` (`:637-645`) already gives the safe steps; the advisory does not carry them.

### Success Criteria

- The Antigravity part of the advisory gives the token-safety steps inline: prefer the Marketplace plugin sign-in; else `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, noting the file holds the token in plain text.
- The other hosts' advice is unchanged.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `BKIT_GH_TOKEN` unset when the user runs the advised command | The shell stops with an error instead of writing an empty token |
| Host is not Antigravity | Advisory text unchanged |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `buildTrackerSetupAdvisory > tracker-setup-github action gives the Antigravity token-safety steps inline` | unit | `.bkit/core/engine/checks/after/github.test.ts` | 1 |

### Out of Scope

None

## Where it fits

- Group 1: Antigravity token-safety advice — this group
  - TASK 1: Inline the safe Antigravity steps in the advisory — open

### Skills to read

- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Inline the safe Antigravity steps in the advisory
  - **UPDATE:** `buildTrackerSetupAdvisory` in `.bkit/core/engine/checks/after/github.ts`: the Antigravity clause of the `tracker-setup-github` `action` gives the token-safety steps inline
  - **UPDATE:** `.bkit/core/engine/checks/after/github.test.ts`: the planned test, inside `describe("buildTrackerSetupAdvisory")`
  - **UPDATE:** `dist/checks/after/github.js`: rebuilt by `pnpm build`, never hand-edited
  - **READ:** `.bkit/core/.bkit/providers.md`: `:678-689`, the safe steps and the exact `agy mcp add` command
  - **READ:** `docs/security.md`: § Trust boundaries and § Secrets
  - **READ:** `docs/testing.md`: § Test first
  - **DONE WHEN:** the Antigravity clause names the Marketplace plugin sign-in first (where offered); else the `agy mcp add` command of `providers.md` (both `--header` values, `github`, the URL) with the `Authorization` header in double quotes holding `${BKIT_GH_TOKEN:?}`; then `chmod 600 ~/.gemini/config/mcp_config.json`; and says that file holds the token in plain text. The action wording before the Antigravity clause and the other three advisories are unchanged. The planned test and `tracker-setup-github action names every host's MCP config` pass, and `dist/checks/after/github.js` carries the same text.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/github.test.ts` `buildTrackerSetupAdvisory > tracker-setup-github action gives the Antigravity token-safety steps inline` fails on the action text lacking "chmod 600" and the "BKIT_GH_TOKEN:?" guard

<!-- bkit:task 1 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Antigravity token-safety steps in the `tracker-setup-github` advisory | `.bkit/core/engine/checks/after/github.ts` | `grep -rIl 'agy mcp add'`, `grep -rIl 'tracker-setup-github'`, `grep -n 'agy' docs/capabilities.md`; built-in: POSIX `${VAR:?}` parameter expansion; current practice: the steps in `.bkit/core/.bkit/providers.md` | `buildTrackerSetupAdvisory` — names `agy mcp add`, lacks the sign-in preference, guard, `chmod 600` and plain-text note; `providers.md` — has the steps, the advisory does not carry them | EXTEND | Rewrite the Antigravity clause of the existing `action` string. |

## Deviations

Allowed files: `.bkit/core/engine/checks/after/github.ts`, `.bkit/core/engine/checks/after/github.test.ts`, `dist/`, docs that describe this advice, the ledgers in `docs/*.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Anything else, and any other protected file: stop and report the file, the exact change and the reason.
