# Brief: group 3 — Verify the Antigravity workspace alias (tests)

Plan: Serena lookups on worktrees and Antigravity Implementation Plan

## Why and what

### Context

Two defects in the shipped Serena template (#1308). Agents cannot use Serena on the code a workflow changes, because every worktree lookup is refused as an ignored path and every other lookup answers from the main checkout. Antigravity's Serena opens no project, so it offers editing tools that bypass the Edit / Write guard hooks. The fix ships a lookup-only Serena context file used on every host, allows `activate_project`, points each workflow subagent's language server at its folder, and ships Antigravity's Serena as a workspace plugin.

**Related Issues:**

- #499 — Let agents use Serena for code searches — https://github.com/cbartens/bkit/issues/499
- #1123 — Align MCP tool templates and host configs across all five hosts — https://github.com/cbartens/bkit/issues/1123
- #1282 — Ship aligned smooth-run host settings across all five hosts — https://github.com/cbartens/bkit/issues/1282

---

### Narrative

An agent working in a workflow worktree asks Serena where a symbol lives and gets the answer from the worktree's code, not from `dev`'s. Whichever host and whichever folder Serena opens, it offers lookup tools only. In Antigravity, Serena opens the repo root instead of no project. The plan also updates the "Serena is set up" tip, which names the renamed Cursor file, and adds one test for it (matrix row 6).

### Success Criteria

- A branch-only symbol resolves from the workflow worktree. Use Serena only when per-chat isolation is verified and switching is available. Otherwise use text search rooted at that worktree and verify the result on each affected host.
- On every host config bkit ships, Serena never offers an editing tool (`excluded_tools` of the template `.serena/project.yml`), whether no project, the main checkout, a worktree or a folder without `.serena/project.yml` is open.
- A chat whose Serena was switched to a worktree can switch back to the main checkout.
- Antigravity's Serena, started from the shipped workspace plugin, opens the workspace's repo root.
- `.bkit/core/.bkit/templates.md` § Serena — symbol lookup and `.bkit/core/.bkit/prompts.md` § Language-server lookups describe each host as measured.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Serena's "read the Instructions Manual" reminder after each `activate_project`, and the 467 `initial_instructions` calls in the logs | Exempt: neither defect needs it, and it only adds to the goal | A follow-up issue |
| `query_project`: needs a separately started `serena start-project-server` on fixed port 24225 plus per-worktree registration, and every worktree is named `bkit`, so names collide (test B1) | Exempt: `activate_project` meets the goal | Rejected in the issue; no follow-up |
| Removing `.worktrees/**` from `ignored_paths`: the main checkout's language server would index every open worktree | Exempt: the context-and-switch route meets the goal without it | Rejected in the issue; no follow-up |
| `agy mcp remove serena` | Exempt as a machine-local owner step | The Task 5 docs give the steps |

### Sensitive-file changes

**Sensitive-file changes:** None

## Where it fits

- Group 1: Make Serena lookup-only by context, wire it on every host and document it — done
  - TASK 1: Ship the lookup-only context and allow project switching — done
  - TASK 2: Point every host and the setup tip at the context, and ship Antigravity's Serena as a workspace plugin — done
  - TASK 3: Adopt the change in bkit's own checkout — done
  - TASK 4: Have every workflow subagent point the language server at its folder — done
  - TASK 5: Document each host as measured and re-render the mirrors — done
- Group 2: Challenge round 1 findings — done
  - TASK 6: A branch's `.serena/project.yml` runs a shell command outside every guard when a workflow subagent points Serena at its worktree — done
  - TASK 7: A subagent switches Serena into a worktree whose branch still bans `activate_project`, and the chat is locked there: every later switch is refused, so lookups for the main checkout and other worktrees answer from that branch — done
  - TASK 8: After `/bkit-build`, `/bkit-debug` or `/bkit-ship` ends, the chat's Serena is still on the worktree: later lookups in that chat answer from the feature branch without any sign, and fail once ship deletes the worktree — done
  - TASK 9: Two runs in one Cursor or OpenCode window (or one Antigravity workspace) share one Serena, so each run's worktree switch silently moves the other run's lookups onto the wrong branch — gaps carried by TASK 11 — done
  - TASK 10: Every agent can now call Serena's `get_current_config`, which lists every project registered on the machine, so consumer repo names reach the transcript and then tracked logs — done
- Group 3: Verify the Antigravity workspace alias — this group
  - TASK 11: Check the exact workspace server name and preserve every other launch byte — open

## The work

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Check the exact workspace server name and preserve every other launch byte
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: takes over the Task 3 copy assertion for the workspace plugin.
  - **DONE WHEN:** The test verifies that the template has exactly one server named `serena` and the adopted plugin has exactly one named `serena_ws`. It checks the existing `ADOPTED` policy and compares the full launch configuration byte for byte after replacing only that exact key once. Preserve all other copy and ignore assertions. Leave the host settings, registrations, trust and launcher untouched.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies` fails on the existing byte-identity requirement for the explicitly renamed workspace server and must still reject any other key or launch-byte difference

<!-- bkit:task 11 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| bkit's own `scripts/serena/` copies, `.serena/project.yml` and `.agents/plugins/bkit-serena/` match the templates | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 3 |
| adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 11 |

### Planned tests that already exist

- TASK 11 `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies` — exists at `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1113`; update that test in place: add expectations, never remove or loosen one

## Deviations

1B-a, 2B-a, 3B-b. Measure each host first. Where switching is unavailable or isolation is unverified, use text search in the correct worktree and verify that fallback on each affected host.
