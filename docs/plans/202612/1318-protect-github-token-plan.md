# Protect the GitHub token in the Antigravity setup advice Implementation Plan

## Context

Issue [#1318](https://github.com/cbartens/bkit/issues/1318): the `tracker-setup-github` advisory's Antigravity route says to run `agy mcp add`, which writes the GitHub token in plain text to `~/.gemini/config/mcp_config.json`, with no `chmod 600` and no `${BKIT_GH_TOKEN:?}` guard.
`.bkit/core/.bkit/providers.md` § MCP config asymmetry — GitHub tracker already gives the safe steps (the issue cites `:637-645`; on this branch they sit at `:678-689`).

## Narrative

When GitHub tracker setup is missing, `bkit check` prints a `tracker-setup-github` advisory (`.bkit/core/engine/checks/after/github.ts:104`). Its Antigravity route tells the user to run `agy mcp add`, which writes the GitHub token in plain text to `~/.gemini/config/mcp_config.json`. The advice has no `chmod 600` step, so the file keeps the default permissions, and no `${BKIT_GH_TOKEN:?}` guard, so an empty variable silently writes an empty `Bearer` header.

`.bkit/core/.bkit/providers.md` (`:637-645`) already gives the safe steps; the advisory does not carry them.

## Success Criteria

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

## Out of Scope

None

## Breaking Changes & Naming Review

None

**Sensitive-file changes:** `.bkit/core/engine/checks/after/github.ts` (and its built copy `dist/checks/after/github.js`): the Antigravity part of the `tracker-setup-github` advice names the Marketplace plugin sign-in first, then `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, and says that the file holds the token in plain text. Advice text only.

## Open Questions & Assumptions

- None.
- **Assumption [check this first]:** the advisory `action` is one string that every host's user reads, so "Host is not Antigravity → Advisory text unchanged" means the wording about the other hosts stays byte-for-byte and only the Antigravity clause changes. If it means a non-Antigravity install must not see the new clause, the action needs a host condition that this plan does not add.

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** rewrite only the Antigravity clause at the end of the existing `action` string, using the steps `providers.md` already gives. It leaves out a host-conditional action, and the `argv` exposure and token rotation notes in `providers.md`. It gives up brevity: users of every host read the longer clause. Deciding step: `Decision order` 6 (fewest moving parts once built).
  - How it was found (suggestion, verbatim): "Out-of-goal build challenge finding during [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041); raised again by the 202612 deferrals audit."
  - Owner choice (suggestion, verbatim): "Answered: Q2 A Accept (with the protected edit in the correction below), by owner, 2026-12-29 12:56 UTC. Q3 A Push the branch only, by owner, 2026-12-29 12:55 UTC"
  - Owner choice Q2 A as corrected (suggestion, verbatim): "**Accept, and approve this one protected edit.** In `.bkit/core/engine/checks/after/github.ts`, the setup advice for Antigravity names the plugin sign-in first, then `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`. The built copy in `dist/` changes with it. It is advice text only. No check gets looser, and the advice for the other hosts stays the same."
- **Point to `providers.md` instead of giving the steps inline (rejected):** the issue asks for the steps inline. Deciding step: `Decision order` 1.
- **Separate proposal, not in this plan:** the `gh-mcp` setup tip in `.bkit/core/engine/checks/tips/catalogue.ts` (`:398-400`) also names `agy mcp add` without the safe steps. It is outside this issue's scope (`Scope discipline`); goal `Quality code out`.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md`, engine and `dist/` rows | covered | None |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, Build & Output, Conventions | covered | None |
| Security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Secrets | partial | No rule on the permissions of a user's MCP config file. Use `.bkit/core/.bkit/providers.md` § MCP config asymmetry — GitHub tracker. No doc change. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Which tier does a behaviour need?, § Test first | covered | None |
| Host differences | `.bkit/core/.bkit/providers.md` | yes | § MCP config asymmetry — GitHub tracker (`:674-689`) | covered | Already gives the safe steps, so no doc change. |
| Earlier decisions | `docs/decisions.jsonl` | yes | key `1041-tracker-setup-github-action-names-every-host` | covered | Keep every host's MCP config file named in the action. |
| Data schema | `docs/data-schema.md` | no — no database | none | none | None |
| Design | `docs/design.md` | no — no UI | none | none | None |
| Observability | `docs/observability.md` | no — no logging change | none | none | None |
| Deployments | `docs/deployments.md` | no — no release or CI change | none | none | None |
| Noise | `docs/noise.md` | no — no signal change | none | none | None |
| Setup | `docs/setup.md` | no — no local setup change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Antigravity token-safety steps in the `tracker-setup-github` advisory | `.bkit/core/engine/checks/after/github.ts` | `grep -rIl 'agy mcp add'`, `grep -rIl 'tracker-setup-github'`, `grep -n 'agy' docs/capabilities.md`; built-in: POSIX `${VAR:?}` parameter expansion; current practice: the steps in `.bkit/core/.bkit/providers.md` | `buildTrackerSetupAdvisory` — names `agy mcp add`, lacks the sign-in preference, guard, `chmod 600` and plain-text note; `providers.md` — has the steps, the advisory does not carry them | EXTEND | Rewrite the Antigravity clause of the existing `action` string. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Antigravity token-safety advice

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

<!-- bkit:group 1 end -->
