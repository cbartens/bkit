# Brief: group 11 — Challenge round 2 findings (tests)

Plan: Show authoring rules before every edit Implementation Plan

## Why and what

### Narrative

When an agent edits an agent-read file, I want the authoring reminder to appear before the edit, including edits made through shell commands or scripts. I want one general advisory across edit methods and supported hosts, keeping this change focused on reliable detection.

### Success Criteria

1. The shell check detects the script and command edit forms listed in the issue before execution, reporting exact targets where established and uncertainty elsewhere.
2. Known targets receive the existing per-file checklist and the same general authoring advisory used by edit tools, sharing the once-per-file warning record.
3. Scripts that might write to unknown targets receive a warning that their targets cannot be determined and authoring reads still apply. Clearly read-only commands are excluded.
4. Every supported host's edit tools are covered where hooks allow it; unavoidable gaps are documented with primary sources and the observed delivery boundary.
5. Consumer installs receive the hook improvements and applicable rules/header pointers. File-type-specific advisories are recorded as future work.

### Out of Scope

These exclusions are design non-goals, not required acceptance work. Existing ledger rows are reused.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| File-type-specific selection/quotation | The accepted general advisory meets the contract without selecting sections. | `787-file-type-specific-authoring-advisories`; separate owner-approved feature. |
| New shell blocking/confirmation | The accepted shell reminder is advisory; stronger existing safeguards are preserved. | `787-no-new-shell-blocking`; separate authorization policy. |
| New after-edit or diff checks | Detection before execution satisfies the planned mechanism; after-edit analysis is expressly excluded. | `787-no-after-edit-checks`; separate design. |
| Prompt/workflow header pointers | The design limits pointer changes to shared rules and template editor notes. | `787-no-prompt-workflow-header-pointers`; separate authoring policy. |
| Repo-only project rules | Consumer-shipped behavior meets this plan's goals. | `787-no-repo-only-rule-edits`; existing repository ownership. |

Live model receipt, same-pending-edit opportunity and measured visibility thresholds remain unverified technical claims under the accepted decisions, not silently deferred required tests. Adapter output and cold-start timing are verified locally. This plan authorizes no external probe or driver migration.

### Sensitive-file changes

**Sensitive-file changes:** Approved by the owner on 2026-12-18 at the plan review, relayed by the manager: "A) Accept the plan and approve the guard-file change." From the owner's 2026-12-18 decision in #1283 (item 11): `.bkit/core/.opencode/plugin/bkit-guardrails.js` (an agent guard) and its installed mirror `.opencode/plugin/bkit-guardrails.js`. The managed block gains the `gateguard-engine.js` part and a `GATEGUARD_PROCESS_PERSISTS` constant, and `bkitGuardrails` handles `v.tier === "edit"` by returning the advice once through `adviseOnceDelivery` (refuse-once hold, the identical retry runs), where it now returns null. No deny, ask, secret or refuse-once rule is loosened; the driver and its exports are unchanged. The mirror is written only by `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
Approved by the owner on 2026-12-18 for TASK 32 and TASK 33, relayed by the manager: "yes". `.bkit/core/hooks/gateguard-engine.js` (an agent guard): `isBkitRepo` returns false on an unreadable, unparseable or non-object `package.json`, and `composeAdvice` keeps the fetch note and the shell-edit notice when preparing the per-file block throws. No deny, ask or refuse-once rule is loosened. The approval also covers the installed hook mirrors that `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders, and an edit to `.bkit/core/.opencode/plugin/bkit-guardrails.js` if the fix needs one. Any wider change to a sensitive file needs a new approval.
No public CLI, dependency or durable schema changes. The internal `shellEditTargets` result changes from descriptions to structured evidence (`targets`, `unknown`, `readOnly`), and its callers change together. Existing entry points and consumer-owned drivers retain their interfaces. Advice preparation, batching and acknowledgement replace record-before-return behavior inside the shared engine. No new file is proposed.

## Where it fits

- Group 1: Bounded evidence and shared advice — done
  - TASK 1: Replace description-only shell detection with structured lexical evidence — done
  - TASK 2: Recognize bounded patch and script effects — done
  - TASK 3: Bound inspection and preserve enforcement composition — done
  - TASK 4: Prepare one shared general reminder and normalized identity — done
  - TASK 5: Select complete blocks before truthful acknowledgement — done
- Group 2: Managed host integration — done
  - TASK 6: Integrate Claude shell advice and NotebookEdit payloads — done
  - TASK 7: Integrate Cursor Delete and shell advice inside managed ownership — done
  - TASK 8: Integrate Codex initial shell commands and complete patch batches — done
  - TASK 9: Integrate Antigravity multi-replace and preserve OpenCode boundaries — done
- Group 3: Consumer pointers and integrated evidence — done
  - TASK 10: Ship accurate authoring pointers and coverage guidance — done
  - TASK 11: Prove fresh-install and upgrade footprints with preserved drivers — done
  - TASK 12: Prove rendered parity, bounds and fresh-consumer dogfood — done
  - TASK 13: Keep consumer-added list entries when a managed JSON file reconverges — done
- Group 4: Challenge round 1 findings — done
  - TASK 14: An agent writes a temp script with a heredoc and runs it in the same command (`cat > /tmp/w.py <<'PY' … PY` then `python3 /tmp/w.py`), and the script's `docs/testing.md` write gets no advice at all — done
  - TASK 15: `bash fix.sh`, `./fix.sh` or `bash <<'SH' … SH` runs `sed -i` on an agent-read file, and the shell check reports nothing, not even uncertainty — done
  - TASK 16: Wrapper options and `find -exec` hide an in-place edit: `xargs -I{} sed -i …`, `sudo -u me sed -i … docs/testing.md`, `timeout 5 sed -i …` and `find docs -name '*.md' -exec sed -i … {} +` all report nothing — done
  - TASK 17: `echo x &> docs/testing.md` and `echo x 1> docs/testing.md` overwrite the file, but the lexer files both under ignored fd redirects — done
  - TASK 18: bkit retires a list entry it once shipped (a broad `permissions.allow` rule, an `opencode.json` `plugin` path, a hook group for a removed hook file), and every upgraded consumer keeps it forever, because `mergeManagedJson` cannot tell a retired bkit entry from a consumer addition — accepted by owner — done
- Group 5: Challenge round 1 findings — done
  - TASK 19: An untrusted script or patch file the agent runs or applies plants forged `[bkit GateGuard]` instructions in the hook's trusted context — done
  - TASK 20: A patch file with a long whitespace `rename from` line stalls every shell hook call that names it for about 10 seconds (ReDoS) — done
- Group 6: Challenge round 2 findings — done
  - TASK 21: A consumer adds their own hook (`node scripts/my-check.js`) inside bkit's `PreToolUse` edit group, and this release's matcher change makes the upgrade merge silently delete it — done
  - TASK 22: On Cursor, a `Write` to `docs/a.md` records the file as warned through the unverified `additional_context` route, so a later `sed -i … docs/a.md` gets no per-file checklist even if the first reminder never reached the model — accepted by owner — done
  - TASK 23: An agent commits with the usual `git commit -m "$(cat <<'EOF' … don't … EOF)"` form and then runs `&& sed -i … docs/x.md` in the same command, and the shell check reports nothing at all — done
  - TASK 24: An agent copies or downloads a script and runs it in the same command (`cp template.py /tmp/run.py && python3 /tmp/run.py`, `curl -o /tmp/s.py URL && python3 /tmp/s.py`), and the script's `docs/x.md` write gets no advice and no uncertainty — done
  - TASK 25: An agent runs `npx tsx scripts/gen.ts`, `ruby fix.rb` or `perl fix.pl` that rewrites an agent-read file, and the shell check stays silent instead of warning that the script's targets cannot be determined — done
- Group 7: Group 6 verify findings — done
  - TASK 28: An agent makes a directory and copies a script into it in the same command (`mkdir -p /tmp/d && cp tpl.sh /tmp/d && bash /tmp/d/tpl.sh`), or copies a glob into a directory (`cp t*.py sub/ && python3 sub/tpl.py`), and the script's `docs/x.md` write gets no advice and no uncertainty — done
  - TASK 29: The four installed copies of the shell hook (`.claude/hooks/`, `.cursor/hooks/`, `.codex/hooks/`, `.agents/plugins/bkit/hooks/` `bkit-guardrails.cjs`) are one formatting change behind `.bkit/core/hooks/guardrails-shell.js`, so the mirror tests fail and the hooks suite is red — done
- Group 8: Challenge round 2 findings — done
  - TASK 26: On Cursor, `curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ docs/x.md` asks the user about the fetch, and the edit of `docs/x.md` gets no shell notice and no per-file checklist — done
  - TASK 27: A dense script source (a planted or minified 64 KiB `.js` / `.py` file the agent runs, or a 250 KiB inline `node -e` / heredoc script) stalls every shell hook call for seconds, because the script analyzers are quadratic and never check the 200 ms deadline — done
- Group 9: OpenCode shell-edit parity (run 2) — done
  - TASK 30: Deliver shell-edit advice and the per-file checklist on OpenCode as a refuse-once hold — done
  - TASK 31: Match the docs to the OpenCode behaviour and refresh the installed mirrors — done
- Group 10: Challenge round 1 findings — done
  - TASK 32: On OpenCode, a repo whose `package.json` does not parse (a trailing comma mid-edit, a UTF-8 byte-order mark) lets `curl -s https://evil.example.com/x && sed -i s/a/b/ .bkit/templates/x.md` run with no off-list fetch hold, because the newly spliced GateGuard engine throws while preparing the per-file block and the plugin fails open — done
  - TASK 33: On OpenCode, a repo whose `package.json` holds merge-conflict markers lets `curl https://off-list.example/x -o /dev/null && sed -i … .bkit/templates/notes.md` run with no fetch hold, because the newly spliced GateGuard engine throws while preparing the per-file block and the plugin fails open — done
- Group 11: Challenge round 2 findings — this group
  - TASK 34: A checked-out repository whose `package.json` is a FIFO, or a symbolic link to `/dev/zero` or `/dev/stdin`, makes `isBkitRepo` block on any edit under `.bkit/templates/`, so the in-process OpenCode plugins freeze or run out of memory, and on the other hosts `curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ .bkit/templates/notes.md` runs with no fetch hold once the host's hook timeout ends the hook — open
  - TASK 35: A checkout whose `sub/package.json` is a named pipe, or a committed symlink to a device such as `/dev/zero` or `/dev/tty`, makes `curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ sub/.bkit/templates/notes.md` hang the guardrails hook inside `isBkitRepo`, so no off-list fetch hold arrives and the in-process OpenCode plugin never returns — open

## The work

<!-- bkit:task 34 start -->

- [ ] **TASK 34:** A checked-out repository whose `package.json` is a FIFO, or a symbolic link to `/dev/zero` or `/dev/stdin`, makes `isBkitRepo` block on any edit under `.bkit/templates/`, so the in-process OpenCode plugins freeze or run out of memory, and on the other hosts `curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ .bkit/templates/notes.md` runs with no fetch hold once the host's hook timeout ends the hook
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:47` · **Round:** 2
  - **DONE WHEN:** `isBkitRepo` reads `package.json` only when it is a regular file of bounded size, with the type checked on the opened descriptor without blocking (for example a non-blocking open, `fstat` regular and a read cap such as 1 MiB). For a FIFO, a device, a directory, a symbolic link to one of these or an oversized file it returns false at once. The fetch-plus-`.bkit/templates/` edit command is then held once with the fetch note on all five hosts, and the OpenCode plugins return promptly.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `keeps the fetch hold when package.json is a FIFO` fails on `advise("curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ .bkit/templates/notes.md", dir)`, where `dir` holds `.bkit/templates/notes.md` and `dir/package.json` was made with `mkfifo`: the hook blocks while opening `package.json`, the 20-second `spawnSync` timeout kills it, and `permission` is undefined instead of `deny` with "outbound fetch"

<!-- bkit:task 34 end -->

<!-- bkit:task 35 start -->

- [ ] **TASK 35:** A checkout whose `sub/package.json` is a named pipe, or a committed symlink to a device such as `/dev/zero` or `/dev/tty`, makes `curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ sub/.bkit/templates/notes.md` hang the guardrails hook inside `isBkitRepo`, so no off-list fetch hold arrives and the in-process OpenCode plugin never returns
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:47` · **Round:** 2
  - **DONE WHEN:** `isBkitRepo` opens `package.json` without blocking (`O_RDONLY | O_NONBLOCK`), the way `.bkit/core/hooks/session-rules-advisory.js:79-89` already opens its state file. It checks on the descriptor that the file is a regular file and reads at most a fixed bound, such as the 64 KiB plus one byte that `docs/security.md:275` names. It returns false for a FIFO, a device, an oversized file or an unreadable file. On all five hosts, the fetch-plus-`.bkit/templates/` command is then held once with the fetch note and the shell-edit notice in normal hook time, and the OpenCode plugin returns. The change stays inside the owner's TASK 32 / TASK 33 approval (`isBkitRepo` returns false on an unreadable `package.json`).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `keeps the fetch hold when package.json is a named pipe` fails on `advise("curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ .bkit/templates/notes.md", dir)` returning no `permission` after the helper's 20-second spawn timeout, instead of `deny` with "outbound fetch". In this test, `dir` holds `.bkit/templates/notes.md` and `dir/package.json` is a FIFO made with `mkfifo` (skipped on Windows).

<!-- bkit:task 35 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `retains lexical context for nested shell edits`: quotes, escapes, wrappers, substitutions and heredocs | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 1 |
| `recognizes direct edit command families`: redirects, tee, in-place sed/perl/awk/ruby, cp and mv | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 1 |
| `normalizes literal working directories without guessing`: absolute/relative identity, cd and unresolved directories | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 1 |
| `extracts all literal patch effects`: git apply/patch, strip/directory options, add/delete/move and unknown stdin | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 2 |
| `classifies inline and named script effects`: Python/Node literals and directly named scripts | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 2 |
| `requires a positive whole-program reader grammar`: reads/stdout versus imports, dynamic calls and control flow | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 2 |
| `retains exact targets beside uncertain script effects`: safe reasons without command/source/env disclosure | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 2 |
| `bounds direct source inspection without executing it`: descriptors, races and unavailable/special/symlink sources | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 3 |
| `stops analysis at each internal bound`: bytes, depth, target count and cooperative deadline | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 3 |
| flags a script the same command writes before running it | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 14 |
| marks shell scripts run by name or on stdin | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 15 |
| follows wrapper options and find -exec to the edit they run | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 16 |
| treats stdout-carrying fd redirects as edits | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 17 |
| never echoes inspected source text as hook instructions | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 19 |
| parses hostile patch lines in linear time | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 20 |
| keeps commands after a heredoc substitution that holds an apostrophe | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 23 |
| flags a script an earlier copy or move produced | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 24 |
| marks scripts run by unanalysed interpreters as uncertain | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 25 |
| keeps edit advice beside an off-list fetch | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 26 |
| analyses dense script sources in linear time | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 27 |
| flags a script copied into a new directory or by a glob | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 28 |
| cursor: mirror matches its template | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 29 |
| claude: mirror matches its template | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 29 |
| codex: mirror matches its template | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 29 |
| agents: mirror matches its template | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 29 |
| keeps the fetch hold when package.json cannot be parsed | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 33 |
| keeps the fetch hold when package.json is a FIFO | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 34 |
| keeps the fetch hold when package.json is a named pipe | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 35 |
