# Brief: group 1 — Scratch files get no GateGuard text (tests)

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

- Group 1: Scratch files get no GateGuard text — this group
  - TASK 1: Tell a scratch path from a repo path — open
  - TASK 2: Skip every checklist for a scratch path on all five hosts — open
  - TASK 3: Leave scratch targets out of the shell-edit evidence — open
  - TASK 4: Document which paths get no checklist — done
  - TASK 5: Re-render the installed mirrors and prove the change in a fresh consumer — done

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Tell a scratch path from a repo path
  - **UPDATE:** `editTier` in `.bkit/core/hooks/gateguard-engine.js`: at :420-435, move its repo-relative resolution (root from `editRepoRoot`, real paths from `editRealPath`, `rel`) into one helper that returns `{ abs, rel }` or null, and call it from `editTier` so both use the same resolution
  - **CREATE:** `isScratchPath(filePath, cwd)` in `.bkit/core/hooks/gateguard-engine.js`: true when a repository is found above `cwd` (an empty or missing `cwd` means `process.cwd()`, as in `editTier`) and the real path is outside it, or `rel` is `tmp` or starts with `tmp/`; false otherwise, including when no repository is found
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: load `gateguard-engine.js` with `loadParts` and add the four `scratch ›` unit tests, each building its repository as a temp folder holding a `.git` folder
  - **DONE WHEN:** the four `isScratchPath` unit tests pass, and the existing `edit tiers ›` tests in `guardrails-tiers.test.ts` and `gateguard-parity.integration.test.ts` still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder` fails on `isScratchPath` not being defined
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath is true for a path outside the repository` fails on `isScratchPath` not being defined
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory` fails on `isScratchPath` not being defined
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it` fails on `isScratchPath` not being defined

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Skip every checklist for a scratch path on all five hosts
  - **UPDATE:** `prepareAdvice` in `.bkit/core/hooks/gateguard-engine.js`: at :241, return null when `isScratchPath(filePath, cwd)` is true, before the dedup check, so no block is built or recorded. Every host reaches the checklist only through `prepareAdvice`: Claude and Cursor through `firstTouchAdvice` in `.bkit/core/hooks/gateguard-edit-payload.js`, Codex in `.bkit/core/.codex/hooks/bkit-gateguard.cjs`, Antigravity in `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs`, OpenCode through `bkitGateguard` and `advisoryFor` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`, and shell per-file blocks through `shellTargetBlocks`. The host files need no edit.
  - **READ:** `editTierGate` in `.bkit/core/hooks/gateguard-engine.js`: at :454, it returns null after the outside-repo refusal is spent, which hands the call to the checklist; that stays as it is
  - **UPDATE:** `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`: rename `edit tiers › a write outside the repo is refused once` (:1597) to `edit tiers › a write outside the repo is refused once, then runs with no checklist`, expect `[true, false, false, false]` on every host and an empty advisory on the second call; add the `scratch ›` tests inside `inEditTierRepo` (:1475)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a `tmp/` write and an outside-repo retry print no GateGuard text on all five rendered hosts, and every other test in `gateguard-parity.integration.test.ts` still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does` fails on "First edit to" and "New file" appearing for `tmp/notes.md` and `tmp/new.md`
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts` fails on the docs, agent-read and quality-gate config blocks appearing for `tmp/docs/guide.md`, `tmp/.bkit/notes.md` and `tmp/tsconfig.json`
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host` fails on the first touch of `tmp/notes.md` being denied
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a write outside the repo is refused once, then runs with no checklist` fails on the retry carrying "First edit to" (and Antigravity denying it a second time)
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `scratch › a Codex patch with a tmp/ target and a repo target advises only the repo target` fails on `tmp/notes.md` getting a "First edit to" block (use `codexPatch` (:792) inside `inEditTierRepo`)

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Leave scratch targets out of the shell-edit evidence
  - **UPDATE:** `addEvidenceTarget` in `.bkit/core/hooks/guardrails-shell.js`: at :37, when the guard found a checkout (`st.top`, set by `newEvidence` from `checkoutTop` in `.bkit/core/hooks/guardrails-cmd.js`), drop a target whose real path (`realPathOf`) lies outside `realPathOf(st.top)`, or is its `tmp` folder or under it (the same rule as `isScratchPath`). Put the check after the `cwd === null` uncertainty and before the directory and character checks, so a computed or unresolved target still counts as uncertainty and a `tmp/` folder named by a formatter is dropped. A command with only scratch targets then has no evidence, so `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js` (:1410) returns null and `composeAdvice` in `.bkit/core/hooks/guardrails-advice.js` (:41) prints nothing.
  - **READ:** `shellEditAdvisory` in `.bkit/core/hooks/guardrails-shell.js`: at :431, its text and body stay unchanged, because #1172 rewords them
  - **READ:** `shellEditTargets` in `.bkit/core/hooks/guardrails-shell.js`: with `addWritten`, `st.written` keeps every path, so the ledger and live-file hard denies are unchanged
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: add a checkout context beside `guardedCtx` (:491) whose `guard` carries `commonDir` and `root`, and the three `scratch ›` shell tests
  - **UPDATE:** `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`: add the shell test, with a `git init` repository under `GENERATED` as in `shell advice › a shell edit from a subfolder acknowledges the file the edit tools name` (:1643) and `runShellHost` over `SHELL_HOSTS`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the four shell tests pass, and every existing test in `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts` and `gateguard-parity.integration.test.ts` still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout` fails on `classifyShell` returning `tier: "edit"` for `echo x > tmp/notes.md`, `echo x > /opt/bkit-scratch/notes.ts` and `prettier --write tmp/`
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write naming a repo file and a tmp/ file lists only the repo file` fails on `edits.targets` holding `tmp/b.md`
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target` fails on `edits.targets` holding `tmp/a.md`
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts` fails on "edits files through the shell" and "First edit to" appearing for `echo x > tmp/notes.md`

<!-- bkit:task 3 end -->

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
