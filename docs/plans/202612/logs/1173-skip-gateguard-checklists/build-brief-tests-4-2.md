# Brief: group 4 — Challenge round 2 findings (tests)

Plan: Skip GateGuard checklists for scratch files Implementation Plan

## Why and what

### Context & Goals

An agent that writes a scratch file, either in the repo-root `tmp/` folder that the **Tmp files** rule names or in a system temp folder, gets no GateGuard checklist and no shell-edit advisory for it. Every other file still gets them, and an outside-repo write is still refused once. Source: #1173 (finding A5 of #1012), scope from the owner's decisions of 2026-12-06.

**Related Issues:**

- #1173 — Skip GateGuard checklists for scratch files — https://github.com/cbartens/bkit/issues/1173
- #1012 — Project goals audit — https://github.com/cbartens/bkit/issues/1012
- #1172 — Word agent instructions as what to do, not how a cheat would act — https://github.com/cbartens/bkit/issues/1172 (builds after this; both touch `.bkit/core/hooks/guardrails-shell.js`)
- #1143 — Guard: refuse once instead of asking; manager reviews retries — https://github.com/cbartens/bkit/issues/1143

### Narrative

An agent that writes a scratch file under the repo-root `tmp/`, or in a system temp folder, gets no GateGuard checklist and no shell-edit advisory for it. Any other file outside the repository keeps both, and an outside-repo write is still refused once.

### Success Criteria

- On all five hosts (Claude, Cursor, Codex, Antigravity, OpenCode), an edit or write to a file under the repo-root `tmp/` prints no GateGuard text: no "First edit", "New file", docs, agent-read or gate-config block. GateGuard never denies such a write, in the default advisory mode or with `BKIT_GATEGUARD=deny`.
- On all five hosts, the first edit or write to a file outside the repository is still refused once. For a file in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`), the identical retry runs with no checklist and later calls are silent; for any other file outside the repository, the retry carries the checklist as today.
- On the four hosts with the shell-edit advisory (Claude, Cursor, Codex, Antigravity), a shell command whose every write target is under `tmp/` or in a system temp folder prints no shell-edit advisory and no per-file checklist. A command writing any other path outside the repository, the main checkout of a linked worktree and an enclosing repository included, still prints the advisory. A command that also names a repo file still prints the advisory and lists only the repo files. A command with a target that cannot be determined still prints the advisory.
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
- Group 3: Challenge round 1 findings — done
  - TASK 7: An agent in a linked worktree runs `cp docs/x.md ../../docs/x.md` or `sed -i s/a/b/ ../../src/a.ts`, writing into the shared main checkout, and gets no output at all, because the shell check treats every path outside the worktree as scratch and the shell channel has no refuse-once behind it — done
  - TASK 8: Keep the checklist for a shell move or copy from tmp/ into a repo folder — done
  - TASK 9: Make the GateGuard row agree with the edit tier, and re-render the mirrors — done
- Group 4: Challenge round 2 findings — this group
  - TASK 10: An agent whose working directory is a scratch consumer it made with `git init` under the repo-root `tmp/` runs `sed -i s/a/b/ ../../src/a.ts`, or edits `<repo>/src/a.ts` with the edit tools, and gets no shell advisory and no checklist, because the nearest `.git` makes the real project count as outside the repository — open

## The work

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** An agent whose working directory is a scratch consumer it made with `git init` under the repo-root `tmp/` runs `sed -i s/a/b/ ../../src/a.ts`, or edits `<repo>/src/a.ts` with the edit tools, and gets no shell advisory and no checklist, because the nearest `.git` makes the real project count as outside the repository
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/guardrails-shell.js:46` · **Round:** 2
  - **UPDATE:** `isScratchPath` in `.bkit/core/hooks/gateguard-engine.js`: a path is scratch only when it is the repo-root `tmp` folder of the repository above `cwd` or under it, or when its real path is a system temp folder or under one: `os.tmpdir()`, `/tmp` and `/private/tmp`, each compared as a real path. Every other path outside the repository is not scratch. Delete `editMainCheckout` and its `commondir` read; nothing else calls it.
  - **UPDATE:** `scratchTarget` in `.bkit/core/hooks/guardrails-shell.js`: the same rule, with its own copy of the temp-folder list, because the file is spliced into OpenCode without `gateguard-engine.js`. Drop the `main` parameter and its special case. Delete `mainCheckout` in `.bkit/core/hooks/guardrails-cmd.js` and the `main` field of `newEvidence`, which nothing else reads.
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: add a fixture helper that makes each test's folder under the repo-root `tmp/` (a unique folder per test, removed after the test), so a path outside the fixture repository is not in a system temp folder. Build `linkedWorktree` and the fixtures of the new tests below with it, so `scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict` keeps passing once the main-checkout special case is gone (its assertions stay). The three earlier tests this task takes over keep their names, because a takeover matches a test by its exact name; the main checkout's `tmp/` test is renamed in one commit after the workflow's last step. Make every test change with the edit tool, never with a heredoc, `cat >>` or `sed`.
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the `Shell-as-edit-channel` row, the `GateGuard` row and § GateGuard "What it advises" say that only the repo-root `tmp/` and the system temp folders are scratch, and that any other path outside the repository keeps its checklist and shell-edit advisory, the edit tools still refusing its first write once. Drop the linked-worktree sentence task 9 added: the main checkout is now covered by the general rule.
  - **UPDATE:** `.bkit/providers.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade` (run once, after the code commit's formatter has run on the hook sources), together with the rendered hooks (`.claude/hooks/`, `.cursor/hooks/`, `.codex/hooks/`, `.agents/plugins/bkit/hooks/`, `.opencode/plugin/`)
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply and § Before You Save, for `providers.md`
  - **DEPENDS ON:** 7, 8, 9
  - **DONE WHEN:** the owner's direction (Q1 = Fix now, option C, `build-decision-1-3.md`) holds on both channels: only the repo-root `tmp/` and the system temp folders are scratch. From a scratch consumer at `<outer>/tmp/consumer`, `classifyShell("sed -i s/a/b/ ../../src/a.ts", "claude", ctx)` returns `tier: "edit"`, and `isScratchPath("<outer>/src/a.ts", "<outer>/tmp/consumer")` is false. From a linked worktree, the main checkout's files and its `tmp/` are both not scratch. A shell write to `/opt/bkit-scratch/notes.ts`, `prettier --write ..` from the repository root, and a write into another worktree beside the main checkout each keep the edit verdict. A file under `os.tmpdir()` outside the repository is scratch. On all five hosts, a first write outside the repository and outside the system temp folders is refused once, and its retry carries the checklist. `editMainCheckout`, `mainCheckout` and every `commondir` read added by this change are gone (`git grep -n commondir -- .bkit/core/hooks/` shows only the lines present at `d437ec4c5`). `bkit check` reports no drift, and every existing test in `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts`, `gateguard-parity.integration.test.ts` and `gateguard-dogfood.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict` fails on `classifyShell("sed -i s/a/b/ ../../src/a.ts", "claude", ctx)` returning null. The test builds `<outer>/.git/`, `<outer>/src/` and `<outer>/tmp/consumer/.git/` with the repo-root `tmp/` fixture helper, with a `ctx` whose `cwd`/`root` = the consumer and `guard: { mode: "chat", location: "main", commonDir: "<consumer>/.git", root: "<consumer>" }`.
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository` fails on `isScratchPath("<outer>/src/a.ts", "<outer>/tmp/consumer")` returning true.
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder` fails on `isScratchPath("<fixture>/elsewhere/notes.md", "<fixture>/repo")` returning true, with `<fixture>` from the repo-root `tmp/` fixture helper; the same test asserts a file under `os.tmpdir()` is true.
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict` fails on `classifyShell("echo x > /opt/bkit-scratch/notes.ts", "claude", ctx)` returning null in a checkout. The same test asserts `prettier --write ..` from the repository root and `echo x > ../y/src/a.ts` from a worktree at `<fixture>/x` whose main checkout is `<fixture>/main` (a sibling worktree `<fixture>/y`) both return `tier: "edit"`.
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/` (taken over from task 7) fails on `isScratchPath("<main>/tmp/notes.md", "<main>/.worktrees/feat")` returning true: the test now asserts false for both the main-checkout file and the main checkout's `tmp/`, with the worktree built by the repo-root `tmp/` fixture helper.
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout` (taken over from task 6): its outside-repository target `/opt/bkit-scratch/notes.ts` becomes a file under `os.tmpdir()`, and the `/opt` case moves to `scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict`. It may pass before the code change; the verifier judges its diff.
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath is true for a path outside the repository` (taken over from task 1): its outside paths become a file under `os.tmpdir()` (the absolute path and the relative `../tmpdir/notes.md` from the scratch repository), because `<tmp>/elsewhere` is not in a system temp folder on macOS once only temp folders count. It may pass before the code change; the verifier judges its diff.
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist` fails on the retry's advisory on each host carrying no "First edit to" or "New file" text. The outside folder is made under the repo-root `tmp/`, outside the test's scratch repository, and removed afterwards. The first call is refused once with today's edit-tier text, and the blocked sequence per host is the one each host gave before this change at `d437ec4c5`.

<!-- bkit:task 10 end -->

### Earlier tasks this group depends on

- TASK 7 (group 3, done): An agent in a linked worktree runs `cp docs/x.md ../../docs/x.md` or `sed -i s/a/b/ ../../src/a.ts`, writing into the shared main checkout, and gets no output at all, because the shell check treats every path outside the worktree as scratch and the shell channel has no refuse-once behind it
- TASK 8 (group 3, done): Keep the checklist for a shell move or copy from tmp/ into a repo folder — `.bkit/core/hooks/guardrails-shell.js`
- TASK 9 (group 3, done): Make the GateGuard row agree with the edit tier, and re-render the mirrors — `.bkit/core/.bkit/providers.md`, `.bkit/providers.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `isScratchPath` is true for a path under the repo-root `tmp/`, from the root and from a subfolder | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| `isScratchPath` is true for a path outside the repository | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| `isScratchPath` is false for `src/tmp/`, a root file named `tmp-notes.md`, and any path with no repository above the working directory | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| `isScratchPath` compares real paths, so a symlinked spelling of the repository is not outside it | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| An edit or create under the repo-root `tmp/` gets no checklist on all five hosts, while `src/tmp/` still does | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 2 |
| A docs, agent-read or gate-config path under `tmp/` gets no advisory on all five hosts | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 2 |
| `BKIT_GATEGUARD=deny` does not deny a `tmp/` write on any host | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 2 |
| A write outside the repo is refused once, then runs with no checklist, on all five hosts | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 2 |
| A Codex patch with a `tmp/` target and a repo target advises only the repo target | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 2 |
| A shell write whose every target is under `tmp/` or outside the repository gets no edit verdict in a checkout, and keeps it when no checkout is found | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| A shell write naming a repo file and a `tmp/` file lists only the repo file | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| A computed target beside a `tmp/` target keeps the edit verdict with the `unresolved-target` reason and no `tmp/` target | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| A shell write to `tmp/` in a git repository prints no advisory and no checklist on the four shell hosts, while a write to `src/` still does | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 3 |
| A shell write whose every target is under `tmp/` or outside the repository gets no edit verdict in a checkout, with the outside target at `/opt/bkit-scratch/notes.ts` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |
| scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 7 |
| scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/ | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 7 |
| scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 8 |
| scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 10 |
| scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 10 |
| scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 10 |
| scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 10 |
| scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/ (taken over: asserts false for both) | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 10 |
| scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout (taken over: outside target under `os.tmpdir()`) | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 10 |
| scratch › isScratchPath is true for a path outside the repository (taken over: outside path under `os.tmpdir()`) | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 10 |
| edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 10 |

### Planned tests that already exist

- TASK 10 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict` — exists at `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1109`; update that test in place: add expectations, never remove or loosen one
- TASK 10 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository` — exists at `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1133`; update that test in place: add expectations, never remove or loosen one
- TASK 10 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder` — exists at `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1145`; update that test in place: add expectations, never remove or loosen one
- TASK 10 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict` — exists at `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1156`; update that test in place: add expectations, never remove or loosen one
- TASK 10 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist` — exists at `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1614`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 10 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/` — taken over from TASK 7; rewrite that test case so it fails until this task's code exists
- TASK 10 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout` — taken over from TASK 6; rewrite that test case so it fails until this task's code exists
- TASK 10 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath is true for a path outside the repository` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
