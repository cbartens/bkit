Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

Coverage: partial diff coverage — the diff shows the 20 largest of 189 files, 500 lines each; findings are limited to that content.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Closing an Antigravity run copies every Antigravity conversation database on the machine into the temp folder (many gigabytes of files on a heavily used machine) before any time or chat-id filter, so the close can run past the agent's shell timeout, fill the disk, and a killed close leaves the copies behind
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/shared/chats.ts:1601` · **Goal:** in
  - **DONE WHEN:** `listAntigravity` calls `openDbSync` (through `headOf`) only for a conversation that can link to the run: with `opts.run.start` set, a conversation whose `mtime` is before the run start is skipped before its database is opened, unless the run's `session` rows or `opts.run.chat` name its id; `hostContextBlock` (`.bkit/core/engine/commands/workflow/run-facts.ts:545`) passes the run's start so its sessions-only listing gets the same filter. Task 18 kept other hosts out of a close; this keeps the run's own host from copying conversations that cannot belong to the run. `linkOf` already skips `e.mtime < start`, but only after `headOf` has copied and opened every database.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/chats.test.ts` `an Antigravity run listing copies no conversation database last written before the run started` fails on a `bkit-chats-db-*` folder in a private `TMPDIR` holding a copy of the conversation `.db` whose mtime (set with `fs.utimesSync`) is before `run.start`, after `listChatsSync(home, { platforms: ["antigravity"], antigravityDir, run: { sessions: [], repo, issue, start, end } })`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A run whose `session` rows all say `unknown` (or that has none) and whose closing chat is also `unknown` still makes `bkit workflows close` copy every host's databases (Cursor `state.vscdb`, `opencode.db` and every Antigravity conversation, many gigabytes on a heavily used machine), the exact close-past-the-shell-timeout failure Task 18 fixed only for runs that name a host
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:772` · **Goal:** in
  - **DONE WHEN:** The owner decides what a close lists when the run names no host, and the code follows that decision: either list no host (an `unknown` run then gets no `matched` model entries, which the plan's Success Criteria do not settle), or list only the hosts whose store is cheap to read (no SQLite copy: Claude Code, Codex), or keep listing every host but cap the bytes `openDbSync` copies per close. No agent can settle it, because each option trades the `matched` coverage the plan promises against close time and disk use, and the plan's `-wal` edge-case row requires the copy. Today `modelsBlock` runs every lister when `namedHosts` is empty (`namedHosts.length > 0 ? namedHosts : PLATFORMS`), which happens whenever host detection fails at both start and close (a terminal-run start and close, a container without `ps` on a host that sets no chat-id variable) and the repo and issue are known.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a run naming no host copies no host's chat database at close` fails on a `bkit-chats-db-*` folder in a private `TMPDIR` holding a copy of `home/.local/share/opencode/opencode.db` after `modelsBlock` runs for rows whose only `session` row has `platform: "unknown"`, with `repo` and `issue` set and no `chat`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** On a shared-`/tmp` Linux box, another local user pre-creates `/tmp/bkit-rules-advisory-<victim uid>` and plants a FIFO or a symlink named `<id>.json`, and the victim's `bkit workflows start` hangs on the FIFO or reads the symlink's target, because the engine reads the dir the hooks refuse to trust
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:390` · **Goal:** in
  - **DONE WHEN:** `readHostHooks` (now at `.bkit/core/engine/commands/workflow/run-facts.ts:407`; the location keeps the line of the existing deferral row so the merge does not write a second one) applies the same checks the hook applies before it trusts the dir (`isTrustedRulesStateDir` and `readRulesStateFile` in `.bkit/core/hooks/session-rules-advisory.js:40` and `:73`): the dir is `lstat`ed as a real directory owned by this uid with no group or other write bit, else it reads as no records; each file is opened `O_RDONLY | O_NOFOLLOW | O_NONBLOCK`, kept only when `fstat` says it is a regular file, and read up to 4096 bytes. Today `readJsonFile` calls `fs.readFileSync`, which blocks forever opening a FIFO, so `hostChat` (called by `recordChat` at start and by the close) never returns. Kept at `LOW` because it needs a hostile local user and a shared temp dir (macOS `os.tmpdir()` is per user).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `readHostHooks skips a FIFO state file without blocking` fails on a child process that calls `readHostHooks(dir)` on a dir holding a `mkfifo`-made `<valid id>.json` being killed by its 5 s `spawnSync` timeout instead of exiting 0 with `[]`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `readHostHooks reads no records from a state dir that group or others can write` fails on a `{ host: "codex" }` record being returned from a dir chmodded `0o777`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** When copying a host database fails partway (a full disk while copying a multi-gigabyte `state.vscdb`, or an unreadable `-wal`), `openDbSync` returns null but leaves the partial copy of the private chat database in the temp folder, and nothing removes it unless a later copy in the same process succeeds
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/shared/chats.ts:278` · **Goal:** in
  - **DONE WHEN:** The `catch` at `.bkit/core/engine/shared/chats.ts:280` removes the `bkit-chats-db-*` folder it just made (`fs.rmSync(dir, { recursive: true, force: true })`, itself fail-open) and drops it from `dbTempDirs` before returning null, so a failed copy leaves nothing behind. The exit-time cleanup is armed only after a successful copy, so when the first copy of a process hits a full disk every later copy fails too and the partial file keeps that disk full after bkit exits, until the OS clears its temp folder.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/chats.test.ts` `openDb removes its temp copy when copying the -wal fails` fails on a `bkit-chats-db-*` folder holding the copied `.db` remaining in a private `TMPDIR` after `openDb(file)` returns null for a database whose non-empty `-wal` is mode `0o000` (skipped when running as root)

<!-- bkit:task 4 end -->
