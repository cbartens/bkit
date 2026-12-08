# Skip GateGuard checklists for scratch files Implementation Plan

## Context & Goals

An agent that writes a scratch file, either in the repo-root `tmp/` folder that the **Tmp files** rule names or in a system temp folder, gets no GateGuard checklist and no shell-edit advisory for it. Every other file still gets them, and an outside-repo write is still refused once. Source: #1173 (finding A5 of #1012), scope from the owner's decisions of 2026-12-06.

**Related Issues:**

- #1173 — Skip GateGuard checklists for scratch files — https://github.com/cbartens/bkit/issues/1173
- #1012 — Project goals audit — https://github.com/cbartens/bkit/issues/1012
- #1172 — Word agent instructions as what to do, not how a cheat would act — https://github.com/cbartens/bkit/issues/1172 (builds after this; both touch `.bkit/core/hooks/guardrails-shell.js`)
- #1143 — Guard: refuse once instead of asking; manager reviews retries — https://github.com/cbartens/bkit/issues/1143

## Acceptance Scenario

### Narrative

An agent that writes a scratch file under the repo-root `tmp/`, or in a system temp folder, gets no GateGuard checklist and no shell-edit advisory for it. Any other file outside the repository keeps both, and an outside-repo write is still refused once.

### Success Criteria

- On all five hosts (Claude, Cursor, Codex, Antigravity, OpenCode), an edit or write to a file under the repo-root `tmp/` prints no GateGuard text: no "First edit", "New file", docs, agent-read or gate-config block. GateGuard never denies such a write, in the default advisory mode or with `BKIT_GATEGUARD=deny`.
- On all five hosts, the first edit or write to a file outside the repository is still refused once. For a file in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`), the identical retry runs with no checklist and later calls are silent; for any other file outside the repository, the retry carries the checklist as today.
- On the four hosts with the shell-edit advisory (Claude, Cursor, Codex, Antigravity), a shell command whose every write target is under `tmp/` or in a system temp folder prints no shell-edit advisory and no per-file checklist. A command writing any other path outside the repository, the main checkout of a linked worktree and an enclosing repository included, still prints the advisory. A command that also names a repo file still prints the advisory and lists only the repo files. A command with a target that cannot be determined still prints the advisory.
- Every other path keeps today's output: a nested `src/tmp/` folder, a repo-root file whose name only starts with `tmp`, and any path when no repository is found above the working directory.
- `.bkit/providers.md` and `.bkit/prompts.md` state which paths get no checklist, and the installed hook mirrors carry the change with `bkit check` reporting no drift.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Edit of an existing `tmp/notes.md`, or Write of a new `tmp/new.md` | No checklist and no deny, on all five hosts. |
| `tmp/docs/guide.md`, `tmp/.bkit/notes.md` or `tmp/tsconfig.json` | No docs, agent-read or gate-config advisory either, because those ride on the checklist. |
| `BKIT_GATEGUARD=deny` and a write to `tmp/notes.md` | The call is not denied. |
| `src/tmp/notes.ts` | The first-edit checklist prints as today: only the repo-root `tmp/` is scratch. |
| A repo-root file named `tmp-notes.md` | The checklist prints as today. |
| `../tmp/notes.md` written with the working directory in `docs/` | No checklist: the path resolves to the repo-root `tmp/`. |
| A repo file reached through a symlinked spelling of the repository (macOS `/var` and `/private/var`) | The checklist prints as today: real paths are compared, so the file is not treated as outside the repository. |
| First write to a file outside the repository | Refused once with today's edit-tier text. |
| Identical retry of that outside-repo write, to a file in a system temp folder | Runs with no checklist; Antigravity no longer adds a second one-time deny for the checklist. |
| Identical retry of an outside-repo write anywhere else (`/opt/...`, an enclosing repository, the main checkout from a worktree) | Carries the checklist as today. |
| A scratch consumer made with `git init` under the repo-root `tmp/` writing `../../src/a.ts` | Shell advisory and checklist as today: the enclosing repository is not a temp folder. |
| `prettier --write ..` from the repository root | The advisory prints with its "Some targets cannot be determined" line. |
| No `.git` above the working directory | Today's behaviour: the checklist prints, because no repo-root `tmp/` exists and `editTier` gives no tier. |
| A linked worktree writing its own `tmp/` | No checklist: the repository root is the worktree's top folder. |
| A Codex patch that updates both `tmp/notes.md` and `src/a.ts` | Only `src/a.ts` gets a checklist. |
| Shell `echo x > tmp/notes.md` in a git checkout | No advisory and no per-file checklist. |
| Shell write to a file in a system temp folder outside the repository | No advisory and no per-file checklist. |
| Shell write to any other absolute path outside the repository, such as `echo x > /opt/bkit-scratch/notes.ts` | The advisory prints and names the absolute target. |
| Shell command writing `src/a.ts` and `tmp/b.md` | The advisory prints and its target list names only `src/a.ts`; only `src/a.ts` gets a per-file checklist. |
| Shell write to a computed target (`> "$OUT.md"`, `> tmp/$NAME.md`) | The advisory prints with its "Some targets cannot be determined" line. |
| Shell write to `tmp/` when the guard found no git checkout | The advisory prints as today. |
| Shell write to a ledger or a live hook or permission file | Hard deny as today: that check reads `st.written`, which this change does not touch. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`. `Task` is the one runbook task that lands the row's test.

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
| A write in a system temp folder is refused once, then runs with no checklist, on all five hosts | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 2 |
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
| scratch › isScratchPath from a linked worktree is false for a main-checkout file and for the main checkout's tmp/ (taken over from task 7's name, renamed after the build) | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 10 |
| scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout (taken over: outside target under `os.tmpdir()`) | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 10 |
| scratch › isScratchPath is true for a path outside the repository (taken over: outside path under `os.tmpdir()`) | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 10 |
| edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 10 |

## Breaking Changes & Naming Review

- New helper `isScratchPath(filePath, cwd)` in `.bkit/core/hooks/gateguard-engine.js`, plus the shared repo-relative resolution helper that `editTier` and `isScratchPath` both call (the build names it).
- No rename or removal. `ev.targets` from `shellEditTargets` no longer lists scratch targets when a checkout is found; its only readers are `hasEditEvidence` and `composeAdvice`.
- Consumers get the change through `bkit upgrade`, which re-renders the managed hook blocks; no migration is needed.

## Open Questions & Assumptions

- **No repository above the working directory:** no exemption; the checklists print as today. There is no repo-root `tmp/` to point at, and `editTier` already gives no tier in that case.
- **Which `tmp/`:** only the repository root's `tmp/` folder counts. A nested `src/tmp/` and a root file whose name starts with `tmp` do not.
- **Which paths are scratch:** only the repo-root `tmp/` of the repository above the working directory, and the system temp folders `os.tmpdir()`, `/tmp` and `/private/tmp`, compared as real paths. Every other path outside the repository keeps its checklist and shell-edit advisory (owner, Q1 = Fix now with option C, `build-decision-1-3.md`, task 10). That covers the main checkout of a linked worktree and its `tmp/` (owner, Q1 = Fix now, `build-decision-1-2.md`, task 7), a repository that encloses a scratch consumer under its `tmp/`, a sibling worktree, and a parent folder named as a target.
- **Linked worktrees:** the repository root is the nearest folder holding `.git`, so a worktree's own `tmp/` is scratch.
- **Test fixtures outside temp:** the hook tests build their repositories under `os.tmpdir()`, where every path is scratch. Tests that need a path outside the repository but not in a temp folder build their fixtures under the repo-root `tmp/` instead, one folder per test, removed afterwards (manager's pick, 2026-12-06).
- **Challenge round 1 follow-ups:** tasks 8 and 9 were added by the manager in recommendation mode (2026-12-06) as defects of this change's own work; they are not owner answers.
- **Two checks, one rule:** the shell side keeps its own check in `guardrails-shell.js`, because that file is spliced into OpenCode's guardrails plugin without `gateguard-engine.js`. It applies the rule only when the guard found a checkout (`st.top`). Both checks are pinned by unit tests in the same test file.
- **Mixed shell commands:** scratch targets are left out of the advisory's target list, not just out of its trigger.
- **`prompts.md` row:** the `GateGuard` row in `.bkit/core/.bkit/prompts.md` § Hook-injected text states the same trigger, so it changes too.
- **System temp literals:** `isQuietLiteral` in `guardrails-shell.js` already silences shell writes to `/tmp/`, `/private/tmp/`, `/var/folders/` and `/var/tmp/` outside the root; it stays.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| A configurable scratch folder | The **Tmp files** rule names one folder. | None |
| Any change to the outside-repo refuse-once | `editTier`, `editTierAdvice` and `editTierGate` keep their tiers and text. | #1143 |
| The shell-edit advisory's wording | Only when it shows changes here. | #1172 |
| The ledger and live-file hard denies on shell writes, and the `isQuietLiteral` list | They read `st.written`, which this change does not touch. | None |
| OpenCode's shell plugin | It has no shell-edit advisory today. | None |

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | no — hook logic stays in the existing hook files; no new component or file | `docs/architecture.md` (headings read) | covered | None. |
| technology | `docs/technology.md` | no — no new framework, library or convention | `docs/technology.md` (headings read) | covered | None. |
| security | `docs/security.md` | yes — the change narrows an advisory, not a deny | `docs/security.md` § Shell-Edit Inspection (GateGuard hooks) | covered | The section describes the hard denies, which stay unchanged (they read `st.written`); no edit needed. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Which tier does a behaviour need? and § Repository test patterns (hook-suite temp folder) | covered | Unit tier for the pure helpers, Integration tier for the rendered hosts, as the matrix states. |
| providers | `.bkit/providers.md` | yes | `.bkit/core/.bkit/providers.md` (source of the rendered file; edited in task 4) | covered | Task 4 carries the update. |
| prompts | `.bkit/prompts.md` | yes | `.bkit/core/.bkit/prompts.md` § Hook-injected text (source; edited in task 4) | covered | Task 4 carries the update. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Repo-relative path resolution shared by `editTier` and the scratch check | `.bkit/core/hooks/gateguard-engine.js` | symbol overview of `editTier`, `editRepoRoot`, `editRealPath` | `editTier` in `.bkit/core/hooks/gateguard-engine.js` — already resolves the repo root and real paths, but inline | EXTEND | Move its repo-relative resolution into one helper that `editTier` and `isScratchPath` both call. |
| `isScratchPath` verdict | `.bkit/core/hooks/gateguard-engine.js` | `grep -n -e isScratchPath -e scratch .bkit/core/hooks/gateguard-engine.js .bkit/core/hooks/guardrails-shell.js` (no hits); `grep -n "tmp/" .bkit/core/hooks/gateguard-engine.js` found no `tmp/` exemption | None — no function tells a scratch path from a repo path | NEW | (a) the searches find no candidate; the function lives in the existing file beside `editTier`, so no new file. |
| Skip the checklist for a scratch path | `.bkit/core/hooks/gateguard-engine.js` | references to `prepareAdvice`; hosts reach the checklist only through it (`gateguard-edit-payload.js`, `.codex/hooks/bkit-gateguard.cjs`, `.agents/plugins/bkit/hooks/bkit-gateguard.cjs`, `.opencode/plugin/bkit-gateguard.js`) | `prepareAdvice` in `.bkit/core/hooks/gateguard-engine.js` — the single choke point for all five hosts | EXTEND | One early return in `prepareAdvice` covers every host; the host files need no edit. |
| Drop scratch targets from the shell-edit evidence | `.bkit/core/hooks/guardrails-shell.js` | `grep -n "addEvidenceTarget\|realPathOf\|isQuietLiteral" .bkit/core/hooks/*.js`; references to `classifyShell` and `composeAdvice` | `addEvidenceTarget` in `.bkit/core/hooks/guardrails-shell.js` — builds `ev.targets`, missing a location check | EXTEND | Filter in `addEvidenceTarget`; `classifyShell` and `composeAdvice` then print nothing for an empty evidence set. Cannot call `isScratchPath` because the file is spliced into OpenCode without `gateguard-engine.js`. |
| State which paths get no checklist | `.bkit/core/.bkit/providers.md` | `grep -n "GateGuard" .bkit/core/.bkit/providers.md .bkit/core/.bkit/prompts.md` | the `Shell-as-edit-channel` and `GateGuard` rows and § GateGuard "What it advises" in `providers.md`; the `GateGuard` row in `prompts.md` | EXTEND | Add the exception to the existing rows and list; no new doc. |
| Carry the change into the installed mirrors | `.bkit/core/.bkit/prompts.md` | `bkit upgrade` re-renders managed hook blocks and `.bkit/*.md` (`.agents/rules.md` § Install to mirror) | the existing `upgrade` command | EXTEND | Run the existing command once; no new tooling. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Scratch files get no GateGuard text

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Tell a scratch path from a repo path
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

- [x] **TASK 2:** Skip every checklist for a scratch path on all five hosts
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

- [x] **TASK 3:** Leave scratch targets out of the shell-edit evidence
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
<!-- bkit:task 4 start -->

- [x] **TASK 4:** Document which paths get no checklist
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the `Shell-as-edit-channel` row (:291) and the `GateGuard` row (:292) of the guard table say that targets under the repo-root `tmp/` and outside the repository get nothing; the § GateGuard "What it advises" list (:412-419) gains one bullet saying a file under the repo-root `tmp/` or outside the repository gets no checklist from the edit tools or the shell, and that an outside-repo write is still refused once by the edit tier
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `GateGuard` row of § Hook-injected text (:448) names the same exception in its "Fires on" cell
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply and § Before You Save, for both files
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** both files describe the scratch exception in the same terms as the code, and nothing else in them changes
  - **TEST FIRST:** n/a — docs only; the behaviour is pinned by the tests of tasks 2 and 3 (owner confirmed n/a, 6 December 2026)

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** Re-render the installed mirrors and prove the change in a fresh consumer
  - **UPDATE:** `.bkit/providers.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade` (run once) so it carries task 4, together with `.bkit/prompts.md` and the rendered hooks (`.claude/hooks/`, `.cursor/hooks/`, `.codex/hooks/`, `.agents/plugins/bkit/hooks/`, `.opencode/plugin/`) that carry tasks 1 to 3
  - **READ:** `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts`: the dogfood check that must pass
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `bkit check` reports no drift; `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts` passes; and after `pnpm build` and `node dist/cli.js install --claude` in a fresh `git init` folder, piping a `Write` payload for `tmp/notes.md` into that folder's `.claude/hooks/bkit-gateguard.cjs` prints nothing while one for `src/notes.ts` prints "New file". No engine `.ts` file changes, so `dist/` has nothing to commit.
  - **TEST FIRST:** n/a — mirror re-render and dogfood check; the behaviour is pinned by the tests of tasks 2 and 3 (owner confirmed n/a, 6 December 2026)

<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->
<!-- bkit:group 2 start -->

### TASK GROUP 2: Prove the outside-repo shell case on every runner

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Write the outside-repo shell target as a fixed path outside the system temp folder
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: in `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout`, set the outside-repository target to the literal `/opt/bkit-scratch/notes.ts` instead of a path under `os.tmpdir()`. On Linux `os.tmpdir()` is `/tmp`, which `isQuietLiteral` already silences, so a path there passes without `scratchTarget`. A missing path resolves through `realPathOf` as written. Make the change with the edit tool, never with a heredoc, `cat >>` or `sed`.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** the test writes `echo x > /opt/bkit-scratch/notes.ts`, and it and every other test in `guardrails-tiers.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout` fails on `classifyShell` returning `tier: "edit"` for `echo x > /opt/bkit-scratch/notes.ts` when the `scratchTarget` check in `addEvidenceTarget` is absent

<!-- bkit:task 6 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** An agent in a linked worktree runs `cp docs/x.md ../../docs/x.md` or `sed -i s/a/b/ ../../src/a.ts`, writing into the shared main checkout, and gets no output at all, because the shell check treats every path outside the worktree as scratch and the shell channel has no refuse-once behind it
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/guardrails-shell.js:58` · **Round:** 1
  - **DONE WHEN:** a write from a linked worktree into the main checkout of the same repository is not scratch, on the shell channel and the edit tools alike, while the main checkout's own repo-root `tmp/` stays scratch. `scratchTarget` in `.bkit/core/hooks/guardrails-shell.js` treats a target under the main checkout (the parent of the git common directory, as `protectedRoots` in `.bkit/core/hooks/guardrails-tiers.js:1142-1153` derives it) as not scratch unless it is that checkout's `tmp` folder or under it; the shell evidence carries the main checkout from the guard context (`ctx.guard.commonDir`, read beside `top` in `newEvidence` in `.bkit/core/hooks/guardrails-cmd.js:283`). `isScratchPath` in `.bkit/core/hooks/gateguard-engine.js` applies the same rule, finding the main checkout from the worktree's `.git` file and its `commondir`. `classifyShell("echo x > ../../src/a.ts", "claude", ctx)` from `<main>/.worktrees/feat` returns `tier: "edit"`; the edit tools' first write there is still refused once by `editTier`, and the retry carries the checklist. Every existing test in `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts` and `gateguard-parity.integration.test.ts` still passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict` fails on `classifyShell("echo x > ../../src/a.ts", "claude", ctx)` returning null. The test uses a temp main folder holding `.git/`, a worktree at `<main>/.worktrees/feat`, and a `ctx` with `cwd`/`root` = the worktree and `guard: { mode: "chat", location: "feature", commonDir: "<main>/.git", root: "<main>/.worktrees/feat" }`. Use a relative target, because an absolute literal under `/var/folders/` or `/tmp/` is dropped by `isQuietLiteral` whatever the fix does.
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/` fails on `isScratchPath("<main>/src/a.ts", "<main>/.worktrees/feat")` returning true. The test builds `<main>/.git/worktrees/feat/commondir` and a `<main>/.worktrees/feat/.git` file pointing at `<main>/.git/worktrees/feat`, as git writes them.

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** Keep the checklist for a shell move or copy from tmp/ into a repo folder
  - **UPDATE:** `addWriterWrites` in `.bkit/core/hooks/guardrails-shell.js`: at :117-123, when the `cp` / `mv` destination is an existing folder, also pass each named source's file there (`path.join(into, path.basename(src))`) to `addEvidenceTarget`, so the evidence names the file the command creates. Today the source carried the checklist; after task 3 a `tmp/` source is dropped as scratch, and a folder destination such as `src/` is dropped by the extension filter at :51, so `mv tmp/draft.ts src/` prints nothing.
  - **DEPENDS ON:** 7
  - **DONE WHEN:** `classifyShell("mv tmp/draft.ts src/", "claude", ctx)` in a checkout with an existing `src/` folder returns `tier: "edit"` with `src/draft.ts` in `edits.targets`; `mv tmp/draft.ts tmp/old/` with an existing `tmp/old/` folder still gets no edit verdict; and every existing test in `guardrails-tiers.test.ts` and `guardrails-parity.integration.test.ts` still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file` fails on `classifyShell("mv tmp/draft.ts src/", "claude", ctx)` returning null

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** Make the GateGuard row agree with the edit tier, and re-render the mirrors
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the `GateGuard` row of the guard table (:292) says a file under the repo-root `tmp/` or outside the repository gets no checklist, and that the edit tools still refuse an outside-repository write once, as § GateGuard "What it advises" (:414) says. The `Shell-as-edit-channel` row (:291) and :414 also say that the main checkout of the same repository, seen from a linked worktree, is not outside it (task 7).
  - **UPDATE:** `.bkit/providers.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade` (run once) so it carries this doc change, together with the rendered hooks (`.claude/hooks/`, `.cursor/hooks/`, `.codex/hooks/`, `.agents/plugins/bkit/hooks/`, `.opencode/plugin/`) that carry tasks 7 and 8
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply and § Before You Save, for `providers.md`
  - **DEPENDS ON:** 7, 8
  - **DONE WHEN:** no line of `.bkit/core/.bkit/providers.md` says an outside-repository file "gets nothing" without naming the one-time refusal; `bkit check` reports no drift; `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts` passes
  - **TEST FIRST:** n/a — docs and mirror re-render; the behaviour is pinned by the tests of tasks 7 and 8

<!-- bkit:task 9 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** An agent whose working directory is a scratch consumer it made with `git init` under the repo-root `tmp/` runs `sed -i s/a/b/ ../../src/a.ts`, or edits `<repo>/src/a.ts` with the edit tools, and gets no shell advisory and no checklist, because the nearest `.git` makes the real project count as outside the repository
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
<!-- bkit:group 4 end -->
