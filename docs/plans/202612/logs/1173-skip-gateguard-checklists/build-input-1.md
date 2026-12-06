## Session Prompt — this run's, newer than everything below

#1173 publish=false

## Issue description — oldest

This change comes from finding A5 of the [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012) ([full audit text](https://github.com/cbartens/bkit/issues/1012#issuecomment-7435842135)); the scope below is the owner's [decision of 2026-12-06](https://github.com/cbartens/bkit/issues/1173#issuecomment-7450260395).

### Narrative

An agent that writes a scratch file, either in the repo-root `tmp/` folder that the **Tmp files** rule names or outside the repository, gets no GateGuard checklist and no shell-edit advisory for it. Every file a pre-edit gate covers still gets them, and an outside-repo write is still refused once.

### Success Criteria

- On all five hosts (Claude, Cursor, Codex, Antigravity, OpenCode), an edit or write to a file under the repo-root `tmp/` prints no GateGuard text: no "First edit", "New file", docs, agent-read or gate-config block. GateGuard never denies such a write, in the default advisory mode or with `BKIT_GATEGUARD=deny`.
- On all five hosts, the first edit or write to a file outside the repository is still refused once. The identical retry runs with no checklist, and later calls are silent.
- On the four hosts with the shell-edit advisory (Claude, Cursor, Codex, Antigravity), a shell command whose every write target is under `tmp/` or outside the repository prints no shell-edit advisory and no per-file checklist. A command that also names a repo file still prints the advisory and lists only the repo files. A command with a target that cannot be determined still prints the advisory.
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
| Identical retry of that outside-repo write | Runs with no checklist; Antigravity no longer adds a second one-time deny for the checklist. |
| No `.git` above the working directory | Today's behaviour: the checklist prints, because no repo-root `tmp/` exists and `editTier` gives no tier. |
| A linked worktree writing its own `tmp/` | No checklist: the repository root is the worktree's top folder. |
| A Codex patch that updates both `tmp/notes.md` and `src/a.ts` | Only `src/a.ts` gets a checklist. |
| Shell `echo x > tmp/notes.md` in a git checkout | No advisory and no per-file checklist. |
| Shell write to an absolute path outside the repository, such as `echo x > /opt/bkit-scratch/notes.ts` | No advisory and no per-file checklist. |
| Shell command writing `src/a.ts` and `tmp/b.md` | The advisory prints and its target list names only `src/a.ts`; only `src/a.ts` gets a per-file checklist. |
| Shell write to a computed target (`> "$OUT.md"`, `> tmp/$NAME.md`) | The advisory prints with its "Some targets cannot be determined" line. |
| Shell write to `tmp/` when the guard found no git checkout | The advisory prints as today. |
| Shell write to a ledger or a live hook or permission file | Hard deny as today: that check reads `st.written`, which this change does not touch. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `isScratchPath` is true for a path under the repo-root `tmp/`, from the root and from a subfolder | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| `isScratchPath` is true for a path outside the repository | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| `isScratchPath` is false for `src/tmp/`, a root file named `tmp-notes.md`, and any path with no repository above the working directory | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| `isScratchPath` compares real paths, so a symlinked spelling of the repository is not outside it | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| An edit or create under the repo-root `tmp/` gets no checklist on all five hosts, while `src/tmp/` still does | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` |
| A docs, agent-read or gate-config path under `tmp/` gets no advisory on all five hosts | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` |
| `BKIT_GATEGUARD=deny` does not deny a `tmp/` write on any host | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` |
| A write outside the repo is refused once, then runs with no checklist, on all five hosts | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` |
| A Codex patch with a `tmp/` target and a repo target advises only the repo target | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` |
| A shell write whose every target is under `tmp/` or outside the repository gets no edit verdict in a checkout, and keeps it when no checkout is found | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| A shell write naming a repo file and a `tmp/` file lists only the repo file | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| A computed target beside a `tmp/` target keeps the edit verdict with the `unresolved-target` reason and no `tmp/` target | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| A shell write to `tmp/` in a git repository prints no advisory and no checklist on the four shell hosts, while a write to `src/` still does | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Scratch files get no GateGuard text
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Tell a scratch path from a repo path
  - **UPDATE:** `editTier` in `.bkit/core/hooks/gateguard-engine.js` (:420-435): move its repo-relative resolution (root from `editRepoRoot`, real paths from `editRealPath`, `rel`) into one helper that returns `{ abs, rel }` or null, and call it from `editTier` so both use the same resolution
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
  - **UPDATE:** `prepareAdvice` in `.bkit/core/hooks/gateguard-engine.js` (:241): return null when `isScratchPath(filePath, cwd)` is true, before the dedup check, so no block is built or recorded. Every host reaches the checklist only through `prepareAdvice`: Claude and Cursor through `firstTouchAdvice` in `.bkit/core/hooks/gateguard-edit-payload.js`, Codex in `.bkit/core/.codex/hooks/bkit-gateguard.cjs`, Antigravity in `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs`, OpenCode through `bkitGateguard` and `advisoryFor` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`, and shell per-file blocks through `shellTargetBlocks`. The host files need no edit.
  - **READ:** `editTierGate` in `.bkit/core/hooks/gateguard-engine.js` (:454): it returns null after the outside-repo refusal is spent, which hands the call to the checklist; that stays as it is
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
  - **UPDATE:** `addEvidenceTarget` in `.bkit/core/hooks/guardrails-shell.js` (:37): when the guard found a checkout (`st.top`, set by `newEvidence` from `checkoutTop` in `.bkit/core/hooks/guardrails-cmd.js`), drop a target whose real path (`realPathOf`) lies outside `realPathOf(st.top)`, or is its `tmp` folder or under it (the same rule as `isScratchPath`). Put the check after the `cwd === null` uncertainty and before the directory and character checks, so a computed or unresolved target still counts as uncertainty and a `tmp/` folder named by a formatter is dropped. A command with only scratch targets then has no evidence, so `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js` (:1410) returns null and `composeAdvice` in `.bkit/core/hooks/guardrails-advice.js` (:41) prints nothing.
  - **READ:** `shellEditAdvisory` in `.bkit/core/hooks/guardrails-shell.js` (:431): its text and body stay unchanged, because #1172 rewords them
  - **READ:** `shellEditTargets` and `addWritten` in `.bkit/core/hooks/guardrails-shell.js`: `st.written` keeps every path, so the ledger and live-file hard denies are unchanged
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: add a checkout context beside `guardedCtx` (:491) whose `guard` carries `commonDir` and `root`, and the three `scratch ›` shell tests
  - **UPDATE:** `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`: add the shell test, with a `git init` repository under `GENERATED` as in `shell advice › a shell edit from a subfolder acknowledges the file the edit tools name` (:1643) and `runShellHost` over `SHELL_HOSTS`
  - **DONE WHEN:** the four shell tests pass, and every existing test in `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts` and `gateguard-parity.integration.test.ts` still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout` fails on `classifyShell` returning `tier: "edit"` for `echo x > tmp/notes.md`, `echo x > /opt/bkit-scratch/notes.ts` and `prettier --write tmp/`
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write naming a repo file and a tmp/ file lists only the repo file` fails on `edits.targets` holding `tmp/b.md`
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target` fails on `edits.targets` holding `tmp/a.md`
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts` fails on "edits files through the shell" and "First edit to" appearing for `echo x > tmp/notes.md`
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Document which paths get no checklist
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the `Shell-as-edit-channel` row (:291) and the `GateGuard` row (:292) of the guard table say that targets under the repo-root `tmp/` and outside the repository get nothing; the § GateGuard "What it advises" list (:412-419) gains one bullet saying a file under the repo-root `tmp/` or outside the repository gets no checklist from the edit tools or the shell, and that an outside-repo write is still refused once by the edit tier
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `GateGuard` row of § Hook-injected text (:448) names the same exception in its "Fires on" cell
  - **READ:** `.bkit/authoring.md` § Which Sections Apply and § Before You Save, for both files
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** both files describe the scratch exception in the same terms as the code, and nothing else in them changes
  - **TEST FIRST:**
    - n/a — docs only; the behaviour is pinned by the tests of tasks 2 and 3 (owner confirmed n/a, 6 December 2026)
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Re-render the installed mirrors and prove the change in a fresh consumer
  - **UPDATE:** run `pnpm tsx .bkit/core/engine/cli.ts upgrade` once, so the rendered hooks (`.claude/hooks/`, `.cursor/hooks/`, `.codex/hooks/`, `.agents/plugins/bkit/hooks/`, `.opencode/plugin/`) and `.bkit/providers.md` and `.bkit/prompts.md` carry tasks 1 to 4
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `bkit check` reports no drift; `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts` passes; and after `pnpm build` and `node dist/cli.js install --claude` in a fresh `git init` folder, piping a `Write` payload for `tmp/notes.md` into that folder's `.claude/hooks/bkit-gateguard.cjs` prints nothing while one for `src/notes.ts` prints "New file". No engine `.ts` file changes, so `dist/` has nothing to commit.
  - **TEST FIRST:**
    - n/a — mirror re-render and dogfood check; the behaviour is pinned by the tests of tasks 2 and 3 (owner confirmed n/a, 6 December 2026)
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

Each point is settled with the default stated, so the build can run unattended.

- **No repository above the working directory:** no exemption; the checklists print as today. There is no repo-root `tmp/` to point at, and `editTier` already gives no tier in that case.
- **Which `tmp/`:** only the repository root's `tmp/` folder counts. A nested `src/tmp/` and a root file whose name starts with `tmp` do not, because the **Tmp files** rule names one folder.
- **Linked worktrees:** the repository root is the nearest folder holding `.git`, so a worktree's own `tmp/` is scratch. The main checkout's `tmp/` lies outside that worktree and takes the outside-repo path: refused once, then no checklist.
- **Two checks, one rule:** the shell side keeps its own check in `guardrails-shell.js`, because that file is spliced into OpenCode's guardrails plugin without `gateguard-engine.js`, so it cannot call `isScratchPath`. It applies the rule only when the guard found a checkout (`st.top`), which matches the first point. Both checks are pinned by unit tests in the same test file.
- **Mixed shell commands:** scratch targets are left out of the advisory's target list, not just out of its trigger. Listing them would put lines in front of the agent about files no gate covers (**Fewer tokens**).
- **`prompts.md` row:** the decision names the `providers.md` rows only. The `GateGuard` row in `.bkit/core/.bkit/prompts.md` § Hook-injected text states the same trigger, so it changes too (**Keep current**).
- **System temp literals:** `isQuietLiteral` in `guardrails-shell.js` already silences shell writes to `/tmp/`, `/private/tmp/`, `/var/folders/` and `/var/tmp/` outside the root; it stays. The new check covers every other outside-repo path, such as a home-folder scratchpad or a sibling repository.

### Breaking Changes & Naming

- New helper `isScratchPath(filePath, cwd)` in `.bkit/core/hooks/gateguard-engine.js`, plus the shared repo-relative resolution helper that `editTier` and `isScratchPath` both call (the build names it).
- No rename or removal. `ev.targets` from `shellEditTargets` no longer lists scratch targets when a checkout is found; its only readers are `hasEditEvidence` and `composeAdvice`.
- Consumers get the change through `bkit upgrade`, which re-renders the managed hook blocks; no migration is needed.

### Out of Scope

- A configurable scratch folder: the **Tmp files** rule names one folder.
- Any change to the outside-repo refuse-once: `editTier`, `editTierAdvice` and `editTierGate` keep their tiers and text.
- The shell-edit advisory's wording, which is [#1172 — Word agent instructions as what to do, not how a cheat would act](https://github.com/cbartens/bkit/issues/1172).
- The ledger and live-file hard denies on shell writes, and the `isQuietLiteral` list.
- OpenCode's shell plugin, which has no shell-edit advisory today.

### References

- Decision: [#1173 decision comment](https://github.com/cbartens/bkit/issues/1173#issuecomment-7450260395); re-check against `dev`: [#1173 comment](https://github.com/cbartens/bkit/issues/1173#issuecomment-7450259252).
- Sibling change to `shellEditAdvisory`: [#1172 — Word agent instructions as what to do, not how a cheat would act](https://github.com/cbartens/bkit/issues/1172). It rewords the advisory; this issue changes when it shows and leaves its text and body untouched.
- Outside-repo refuse-once: [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143).
- `.agents/rules.md` § Universal Rules, **Tmp files**; § Project Goals, **Agents mean well** and **Fewer tokens**.
- Code: `.bkit/core/hooks/gateguard-engine.js` (`prepareAdvice`, `editTier`, `editTierGate`), `.bkit/core/hooks/guardrails-shell.js` (`addEvidenceTarget`, `shellEditAdvisory`), `.bkit/core/hooks/guardrails-cmd.js` (`newEvidence`, `checkoutTop`, `realPathOf`), `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`).
- Docs: `.bkit/core/.bkit/providers.md` § GateGuard and the guard table; `.bkit/core/.bkit/prompts.md` § Hook-injected text.

**Audit provenance:** [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012), finding A5.

## Issue comment — posted 2026-12-06T02:51:14.000Z

### 2026-12-06: Re-checked against current `dev` — two things changed the picture

**1. Outside-repo edit-tool writes are now refused once.**

- Since [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143) (`09736d04d`), `editTier` in `.bkit/core/hooks/gateguard-engine.js:420` gives a path outside the repository the `refuse-once` tier.
- The first edit or write call is refused with "lies outside the repository, so this first edit call is refused" (`:446`).
- The identical retry then passes `editTierGate` (`:454`), which returns null "to go on to the checklist". So the first-edit or new-file checklist prints as well.
- An outside-repo scratch file therefore now costs one refused call plus the checklist, more than the audit saw.

**2. bkit's own rule puts temp files inside the repo.**

- **Tmp files** (`.bkit/core/.agents/rules.md:51`): "Put temporary files in the repo-root `tmp/`, not the system `/tmp/` or `/private/tmp`."
- Under that rule, refusing an outside-repo write once is a fair guard against an honest mistake: it catches a temp file in the wrong place.
- A text search of `gateguard-engine.js` for a `tmp/` exemption (`tmp/`, `scratch`, `exempt`, `skip`) found none. So an agent that follows the rule and writes `tmp/notes.md` still gets the five-point "New file" checklist and the seven-point "First edit" checklist. Both ask about callers, schemas and architecture, which mean nothing for a scratch file.
- This was found by reading the code, not seen in a live run.

**The shell-edit advisory** (`.bkit/core/hooks/guardrails-shell.js:431`, `shellEditAdvisory`) prints for any shell write target, with no check on where the target lies.

**Revised proposal at this point:**

- Keep the outside-repo refuse-once.
- Skip both checklists and the shell-edit advisory for files under the repo-root `tmp/`, and for an outside-repo write once its refusal is spent.

## Issue comment — posted 2026-12-06T02:51:20.000Z

### 2026-12-06: Decision — taken, as revised

**Decided by the owner:** take the revised proposal from the comment above.

**Scope:**

1. **Scratch files get no checklists.** For a write target under the repo-root `tmp/` (the **Tmp files** rule's folder), GateGuard prints neither the first-edit nor the new-file checklist, nor the doc or config advisories that ride on them. This covers both the edit and write tools and shell writes.
2. **Outside-repo writes keep the one-time refusal.** After the identical retry passes, no checklist follows, because no pre-edit gate covers a file outside the repository.
3. **The shell-edit advisory follows the same paths.** It stays silent when every target it names is under `tmp/` or outside the repository. It still prints when any target is a repo file or cannot be determined.
4. **Every host's GateGuard path behaves the same:**
   - Claude and Cursor: `.bkit/core/hooks/gateguard-edit-payload.js`;
   - Codex: `.bkit/core/.codex/hooks/bkit-gateguard.cjs`;
   - Antigravity: `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs`;
   - OpenCode: `.bkit/core/.opencode/plugin/bkit-gateguard.js`.

   Each gets a test for a `tmp/` write and for an outside-repo retry.
5. **Docs move with the code.** The GateGuard rows in `.bkit/core/.bkit/providers.md` say which paths get no checklist.

**Not in scope:**

- Making the scratch folder configurable: the rule names one folder.
- Changing the outside-repo refuse-once.
- Changing the advisory's wording, which is [#1172 — Word agent instructions as what to do, not how a cheat would act](https://github.com/cbartens/bkit/issues/1172).

**Settings:** priority Medium (the audit's severity), size S. Milestone Future Releases until a release takes it.

## Issue comment — posted 2026-12-06T03:53:08.000Z

**Build-ready, 6 December 2026.** The description is now in task form: 5 tasks in one group, 13 planned tests, within the build limits. Labelled `next:build` and moved to Ready.

- Checked against `dev`: the line references (`prepareAdvice` :241, `editTier` :420, `editTierGate` :454, `addEvidenceTarget` :37, `shellEditAdvisory` :431, the parity test at :1597) and the owner decision above. Every decided point is covered.
- The owner confirmed `TEST FIRST: n/a` for task 4 (docs) and task 5 (mirror re-render and dogfood check), because tasks 2 and 3's tests already pin the behaviour.
- Live sighting while drafting: writing into the repo-root `tmp/` printed the "New file" and "First edit" checklists and the shell-edit advisory, which is the bug this fixes.
- Run order on [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077): this builds before [#1172 — Word agent instructions as what to do, not how a cheat would act](https://github.com/cbartens/bkit/issues/1172), because both touch `.bkit/core/hooks/guardrails-shell.js`.
