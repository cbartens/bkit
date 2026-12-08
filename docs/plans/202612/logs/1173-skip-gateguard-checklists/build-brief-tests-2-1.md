# Brief: group 2 — Prove the outside-repo shell case on every runner (tests)

Plan: Skip GateGuard checklists for scratch files Implementation Plan

## Why and what

### Context & Goals

An agent that writes a scratch file, either in the repo-root `tmp/` folder that the **Tmp files** rule names or outside the repository, gets no GateGuard checklist and no shell-edit advisory for it. Every file a pre-edit gate covers still gets them, and an outside-repo write is still refused once. Source: #1173 (finding A5 of #1012), scope from the owner's decision of 2026-12-06.

**Related Issues:**

- #1173 — Skip GateGuard checklists for scratch files — https://github.com/cbartens/bkit/issues/1173
- #1012 — Project goals audit — https://github.com/cbartens/bkit/issues/1012
- #1172 — Word agent instructions as what to do, not how a cheat would act — https://github.com/cbartens/bkit/issues/1172 (builds after this; both touch `.bkit/core/hooks/guardrails-shell.js`)
- #1143 — Guard: refuse once instead of asking; manager reviews retries — https://github.com/cbartens/bkit/issues/1143

### Narrative

An agent that writes a scratch file under the repo-root `tmp/`, or outside the repository, gets no GateGuard checklist and no shell-edit advisory for it. An outside-repo write is still refused once.

### Success Criteria

- On all five hosts (Claude, Cursor, Codex, Antigravity, OpenCode), an edit or write to a file under the repo-root `tmp/` prints no GateGuard text: no "First edit", "New file", docs, agent-read or gate-config block. GateGuard never denies such a write, in the default advisory mode or with `BKIT_GATEGUARD=deny`.
- On all five hosts, the first edit or write to a file outside the repository is still refused once. The identical retry runs with no checklist, and later calls are silent.
- On the four hosts with the shell-edit advisory (Claude, Cursor, Codex, Antigravity), a shell command whose every write target is under `tmp/` or outside the repository prints no shell-edit advisory and no per-file checklist. A command that also names a repo file still prints the advisory and lists only the repo files. A command with a target that cannot be determined still prints the advisory.
- Every other path keeps today's output: a nested `src/tmp/` folder, a repo-root file whose name only starts with `tmp`, and any path when no repository is found above the working directory.
- `.bkit/providers.md` and `.bkit/prompts.md` state which paths get no checklist, and the installed hook mirrors carry the change with `bkit check` reporting no drift.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| A configurable scratch folder | The **Tmp files** rule names one folder. | None |
| Any change to the outside-repo refuse-once | `editTier`, `editTierAdvice` and `editTierGate` keep their tiers and text. | #1143 |
| The shell-edit advisory's wording | Only when it shows changes here. | #1172 |
| The ledger and live-file hard denies on shell writes, and the `isQuietLiteral` list | They read `st.written`, which this change does not touch. | None |
| OpenCode's shell plugin | It has no shell-edit advisory today. | None |

## Where it fits

- Group 1: Scratch files get no GateGuard text — done
  - TASK 1: Tell a scratch path from a repo path — done
  - TASK 2: Skip every checklist for a scratch path on all five hosts — done
  - TASK 3: Leave scratch targets out of the shell-edit evidence — done
  - TASK 4: Document which paths get no checklist — done
  - TASK 5: Re-render the installed mirrors and prove the change in a fresh consumer — done
- Group 2: Prove the outside-repo shell case on every runner — this group
  - TASK 6: Write the outside-repo shell target as a fixed path outside the system temp folder — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Write the outside-repo shell target as a fixed path outside the system temp folder
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: in `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout`, set the outside-repository target to the literal `/opt/bkit-scratch/notes.ts` instead of a path under `os.tmpdir()`. On Linux `os.tmpdir()` is `/tmp`, which `isQuietLiteral` already silences, so a path there passes without `scratchTarget`. A missing path resolves through `realPathOf` as written. Make the change with the edit tool, never with a heredoc, `cat >>` or `sed`.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** the test writes `echo x > /opt/bkit-scratch/notes.ts`, and it and every other test in `guardrails-tiers.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout` fails on `classifyShell` returning `tier: "edit"` for `echo x > /opt/bkit-scratch/notes.ts` when the `scratchTarget` check in `addEvidenceTarget` is absent

<!-- bkit:task 6 end -->

### Earlier tasks this group depends on

- TASK 3 (group 1, done): Leave scratch targets out of the shell-edit evidence — `.bkit/core/hooks/guardrails-shell.js`, `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`, `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `isScratchPath` is true for a path under the repo-root `tmp/`, from the root and from a subfolder | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| `isScratchPath` is true for a path outside the repository | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| `isScratchPath` is false for `src/tmp/`, a root file named `tmp-notes.md`, and any path with no repository above the working directory | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| `isScratchPath` compares real paths, so a symlinked spelling of the repository is not outside it | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| A shell write whose every target is under `tmp/` or outside the repository gets no edit verdict in a checkout, and keeps it when no checkout is found | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| A shell write naming a repo file and a `tmp/` file lists only the repo file | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| A computed target beside a `tmp/` target keeps the edit verdict with the `unresolved-target` reason and no `tmp/` target | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| A shell write whose every target is under `tmp/` or outside the repository gets no edit verdict in a checkout, with the outside target at `/opt/bkit-scratch/notes.ts` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |

### Planned tests taken over from earlier tasks

- TASK 6 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout` — taken over from TASK 3; rewrite that test case so it fails until this task's code exists
