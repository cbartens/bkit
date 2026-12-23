# Brief: group 3 — Planned tests the build took over (tests)

Plan: Let the owner answer from any chat through the host's Allow prompt Implementation Plan

## Why and what

### Context

Issue #1234 (child of #260, milestone v6.4). The owner must be able to answer an owner-only question from any chat (manager, worker, terminal). Today Claude's safety check refuses `bkit decisions apply --by=owner` from the manager, and bkit's guard hard-refuses every `--by=owner` call in a managed run. The change: every `--by=owner` call goes through the host's own Allow prompt, and the owner's tap is the consent. The revised issue also folds in a guard fix: `"$B" decisions apply --by=owner` (bkit called through a shell variable) must get the same verdict as the literal `bkit` form (failures row `guard-decisions-apply-owner-variable-bypass`). The symlink half of that fix was dropped by the owner on 2026-12-18.

**Related Issues:**

- #1234 — Let the owner answer from any chat through the host's Allow prompt (open) — https://github.com/cbartens/bkit/issues/1234
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/260
- #1073 — `/bkit-manage` with PR landing (open; lands after this issue) — https://github.com/cbartens/bkit/issues/1073
- #1283 — Feature: Close five-host parity gaps and gate them pre-release (open) — https://github.com/cbartens/bkit/issues/1283
- #1094 — Manage: v6.4 milestone (open; carried the owner's 2026-12-18 answers) — https://github.com/cbartens/bkit/issues/1094
- #1143 — Guard: refuse instead of ask (open; its Q3, answered A on 2026-12-19, puts the exemption of this issue's own ask rows from `bkit check` into this change) — https://github.com/cbartens/bkit/issues/1143

---

### Narrative

The owner types an answer in the manager chat, a worker chat or a terminal, and the agent runs `bkit decisions apply --by=owner`. The host shows one Allow prompt, the owner taps Allow (on the desktop or on the phone through Remote Control), and the `decision-answer` row is written with `by: owner`. The guard no longer refuses the call in a managed run on Claude Code and Cursor, and it treats `"$B" decisions apply --by=owner` the same as the literal `bkit` form. Codex and OpenCode keep the managed-run refusal until a verification run under the permission settings managed runs use shows that host prompts or refuses; each host that fails keeps the refusal (owner's direction, 2026-12-19).

### Success Criteria

- On Claude desktop in `auto` mode, the manager runs `bkit decisions apply --by=owner` after the owner typed the answer in the manager chat. The owner sees an Allow prompt, taps Allow, and the `decision-answer` row is written with `by: owner`. The same works from the phone through Remote Control.
- During a managed run, the guard no longer hard-refuses `--by=owner` on a host that prompts; it returns `ask` (Claude Code, Cursor). On Codex and OpenCode it leaves the prompt to the host's own permission row only where a verification run under the managed-run permission settings showed the host prompts or refuses; a host that fails or is not run keeps the refusal. The result per host is recorded in `.bkit/core/.bkit/providers.md` § Guardrails.
- The guard treats `"$B" decisions apply --by=owner` (bkit called through a shell variable) the same as `bkit decisions apply --by=owner`, on all five hosts.
- `bkit install` and `bkit upgrade` write the `--by=owner` ask row into each prompting host's permission file (Claude `permissions.ask`, Codex `prefix_rule` with `decision = "prompt"`, OpenCode `permission.bash` `"ask"`), and `bkit check` reports drift when it is missing.
- `.bkit/providers.md` § Guardrails and § Permissions / auto-approve state the row and the proof per host.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Changing who may answer owner-only questions or which questions are owner-only | `Exempt`: this issue changes how the answer is recorded, not who answers | #1153 |
| The manager prompt's wording | `Exempt`: updated in #260's prompt comment once this lands | #260 prompt comment |
| Writing the managed-run marker | `Exempt`: this issue should land before it | #1073 |
| A guard against a symlink to the bkit CLI | `Exempt`: a planted link is a deliberate bypass (owner, 2026-12-18) | none |

### Sensitive-file changes

**Sensitive-file changes:** APPROVED by the owner on 2026-12-18 (via the #1094 manager, "all as recommended", [comment 7840505572](https://github.com/cbartens/bkit/issues/1234#issuecomment-7840505572); the plan revision that dropped the symlink case was requested by the owner the same day). The reworded `guardrails-tiers.js` entry below (Codex and OpenCode keep the refusal until Task 3's verification passes, and a passing host goes onto a new list separate from `PROMPTING_HOSTS`) was APPROVED by the owner on 2026-12-19 (via the #1094 manager, "confirm both as recommended"). The list as approved:

## Where it fits

- Group 1: Owner answers go through the host's Allow prompt — done
  - TASK 1: The guard asks instead of refusing `--by=owner`, and reads the variable form — done
  - TASK 2: Install writes the `--by=owner` ask row into each prompting host's permission file — done
  - TASK 3: Verify Codex and OpenCode prompt under the managed-run settings, and lift the refusal only on a host that passes — done
  - TASK 4: Docs and decision row — done
  - TASK 5: Rebuild, regenerate the mirrors and dogfood — done
- Group 2: Keep the deny rows winning, and keep bkit's own rows out of `bkit check` — done
  - TASK 6: The OpenCode `--by=owner` ask globs no longer override a deny glob — done
  - TASK 7: `bkit check` does not report bkit's own `--by=owner` rows as the repo's ask rules — done
- Group 3: Planned tests the build took over — this group
  - TASK 8: Take over `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` from TASK 2 — open

## The work

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Take over `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` from TASK 2
  - **DEPENDS ON:** 7
  - **DONE WHEN:** `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` fails until TASK 7's code exists: build-plan-tasks in group 2 changed the recorded planned test from TASK 2 at blob def079b3c9ed5440c410b0d563630b1571dc2293

<!-- bkit:task 8 end -->

### Earlier tasks this group depends on

- TASK 7 (group 2, done): `bkit check` does not report bkit's own `--by=owner` rows as the repo's ask rules — `.bkit/core/engine/checks/after/host-permissions.ts`, `.bkit/core/.bkit/providers.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Claude settings carry the `--by=owner` ask rows for the bare, path and `cli.js` forms, in both flag spellings | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| Codex rules carry a `prompt` prefix rule and OpenCode an `"ask"` bash row for `--by=owner` | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| The rendered OpenCode config still denies `sudo bkit decisions apply --by=owner` (OpenCode takes the last matching glob) | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 6 |
| Take over the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs from TASK 2 | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 8 |

### Planned tests taken over from earlier tasks

- TASK 8 `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
