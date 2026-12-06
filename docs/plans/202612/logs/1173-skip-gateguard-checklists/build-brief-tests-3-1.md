# Brief: group 3 — Challenge round 1 findings (tests)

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
- Group 2: Prove the outside-repo shell case on every runner — done
  - TASK 6: Write the outside-repo shell target as a fixed path outside the system temp folder — done
- Group 3: Challenge round 1 findings — this group
  - TASK 7: An agent in a linked worktree runs `cp docs/x.md ../../docs/x.md` or `sed -i s/a/b/ ../../src/a.ts`, writing into the shared main checkout, and gets no output at all, because the shell check treats every path outside the worktree as scratch and the shell channel has no refuse-once behind it — open
  - TASK 8: Keep the checklist for a shell move or copy from tmp/ into a repo folder — open
  - TASK 9: Make the GateGuard row agree with the edit tier, and re-render the mirrors — done

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** An agent in a linked worktree runs `cp docs/x.md ../../docs/x.md` or `sed -i s/a/b/ ../../src/a.ts`, writing into the shared main checkout, and gets no output at all, because the shell check treats every path outside the worktree as scratch and the shell channel has no refuse-once behind it
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/guardrails-shell.js:58` · **Round:** 1
  - **DONE WHEN:** a write from a linked worktree into the main checkout of the same repository is not scratch, on the shell channel and the edit tools alike, while the main checkout's own repo-root `tmp/` stays scratch. `scratchTarget` in `.bkit/core/hooks/guardrails-shell.js` treats a target under the main checkout (the parent of the git common directory, as `protectedRoots` in `.bkit/core/hooks/guardrails-tiers.js:1142-1153` derives it) as not scratch unless it is that checkout's `tmp` folder or under it; the shell evidence carries the main checkout from the guard context (`ctx.guard.commonDir`, read beside `top` in `newEvidence` in `.bkit/core/hooks/guardrails-cmd.js:283`). `isScratchPath` in `.bkit/core/hooks/gateguard-engine.js` applies the same rule, finding the main checkout from the worktree's `.git` file and its `commondir`. `classifyShell("echo x > ../../src/a.ts", "claude", ctx)` from `<main>/.worktrees/feat` returns `tier: "edit"`; the edit tools' first write there is still refused once by `editTier`, and the retry carries the checklist. Every existing test in `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts` and `gateguard-parity.integration.test.ts` still passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict` fails on `classifyShell("echo x > ../../src/a.ts", "claude", ctx)` returning null. The test uses a temp main folder holding `.git/`, a worktree at `<main>/.worktrees/feat`, and a `ctx` with `cwd`/`root` = the worktree and `guard: { mode: "chat", location: "feature", commonDir: "<main>/.git", root: "<main>/.worktrees/feat" }`. Use a relative target, because an absolute literal under `/var/folders/` or `/tmp/` is dropped by `isQuietLiteral` whatever the fix does.
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/` fails on `isScratchPath("<main>/src/a.ts", "<main>/.worktrees/feat")` returning true. The test builds `<main>/.git/worktrees/feat/commondir` and a `<main>/.worktrees/feat/.git` file pointing at `<main>/.git/worktrees/feat`, as git writes them.

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Keep the checklist for a shell move or copy from tmp/ into a repo folder
  - **UPDATE:** `addWriterWrites` in `.bkit/core/hooks/guardrails-shell.js`: at :117-123, when the `cp` / `mv` destination is an existing folder, also pass each named source's file there (`path.join(into, path.basename(src))`) to `addEvidenceTarget`, so the evidence names the file the command creates. Today the source carried the checklist; after task 3 a `tmp/` source is dropped as scratch, and a folder destination such as `src/` is dropped by the extension filter at :51, so `mv tmp/draft.ts src/` prints nothing.
  - **DEPENDS ON:** 7
  - **DONE WHEN:** `classifyShell("mv tmp/draft.ts src/", "claude", ctx)` in a checkout with an existing `src/` folder returns `tier: "edit"` with `src/draft.ts` in `edits.targets`; `mv tmp/draft.ts tmp/old/` with an existing `tmp/old/` folder still gets no edit verdict; and every existing test in `guardrails-tiers.test.ts` and `guardrails-parity.integration.test.ts` still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file` fails on `classifyShell("mv tmp/draft.ts src/", "claude", ctx)` returning null

<!-- bkit:task 8 end -->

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
| scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 7 |
| scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/ | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 7 |
| scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 8 |
