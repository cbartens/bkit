Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- plan-apply-review CONCERNS
- 10 deferral(s) from this run remain open

## Decisions Taken Without You

- plan.questions Q1 — Where the Antigravity compaction check lives: settled as B) Put the check in the managed block of the Antigravity read guard, the one hook that runs it, and add no new shared part. — The repo's own parts test requires every shared part to be used by at least two hosts, and host-only code already lives in that host's own hook; the design's Reuse row places the check in the read guard's process, Antigravity only, and B keeps clear of the shared helper that #1290 also edits.; evidence .bkit/core/engine/render/parts.test.ts:108 (settled, LOCAL). Decided by step 3. Answer after close to override. (`docs/plans/202612/logs/1305-compaction-re-read/plan-settled-1.md`)
- plan.questions Q4 — Which compaction recommendations carry the message: settled as A) Add the line only to the Antigravity recommendation. — Success criterion 3 and the workstream title name only the Antigravity App fallback, and on OpenCode the hook already delivers the message itself, so the line would arrive twice there.; evidence docs/plans/202612/1305-compaction-re-read-design.md:496 (settled, LOCAL). Decided by step 3. Answer after close to override. (`docs/plans/202612/logs/1305-compaction-re-read/plan-settled-1.md`)
- plan.questions Q5 — Whether the agent also sees the line meant for after a compaction: settled as A) Put the line to send after /compact in the tracker comment only, and keep the progress line as it is today. — The agent reads none of the extra text and never re-reads its files before a compaction has happened, while the owner still finds the line in the tracker comment where the recommendation is already posted.; evidence goal:Fewer tokens (settled, LOCAL). Decided by step 6, goal: Fewer tokens. Answer after close to override. (`docs/plans/202612/logs/1305-compaction-re-read/plan-settled-1.md`)
- `1305-d31-compaction-message-fixed-text`. Decided by step 1.
- `1305-d12-readguard-resets-on-message-signal`. Decided by step 1.
- `1305-d13-d15-d16-d23-acceptance-changes`. Decided by step 1.
- `1305-d21-protected-edits-owner-approved-at-plan`. Decided by step 1.
- `1305-d22-behaviour-changes-inside-managed-blocks`. Decided by step 1.
- `1305-d24-shell-part-fail-open-bash32`. Decided by step 1.
- `1305-d25-antigravity-standin-claim-then-deny-fail-open`. Decided by step 1.
- `1305-d27-shell-skips-state-write-under-grok`. Decided by step 1.
- `1305-d32-antigravity-claim-entry-per-compaction`. Decided by step 1.
- `1305-d30-route-signal-is-chat-statistics`. Decided by step 2.
- `1305-js-state-writer-write-then-rename`. Decided by step 2.
- `1305-ws8-cursor-text-failure-stops-for-owner`. Decided by step 2.
- `1305-d4-hook-writes-keep-unowned-keys`. Decided by step 3.
- `1305-d10-cursor-precompact-rearm-posttooluse-delivery`. Decided by step 3.
- `1305-d11-antigravity-checkpoint-standin`. Decided by step 3.
- `1305-d18-resume-keeps-startup-line`. Decided by step 3.
- `1305-off-switch-keeps-rules-only-constant`. Decided by step 3.
- `1305-estimate-and-fallback-stay-in-compaction-leaf`. Decided by step 3.
- `1305-shell-tests-extend-preflight-integration`. Decided by step 3.
- `1305-d17-subagents-get-same-fixed-message`. Decided by step 5.
- `1305-d20-reread-warning-stderr-only`. Decided by step 5.
- `1305-d26-reread-estimate-from-packaged-source`. Decided by step 5.
- `1305-d8-reread-to-last-line-no-limits`. Decided by step 6, goal: Quality code out.
- `1305-js-temp-name-without-crypto`. Decided by step 3.
- `1305-cursor-no-route-fallback-owner-sends-text`. Decided by step 3.
- `1305-antigravity-standin-in-readguard-managed-block`. Decided by step 3.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md`, `docs/plans/202612/logs/1305-compaction-re-read/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/related-deferrals.md`, `docs/plans/202612/logs/1305-compaction-re-read/related-failures.md`, `docs/plans/202612/logs/1305-compaction-re-read/plan-related-issues.md` |
| plan-review | CONCERNS | 7 | 1 | `docs/plans/202612/logs/1305-compaction-re-read/plan-review-1.md`, `docs/plans/202612/logs/1305-compaction-re-read/plan-review-2.md`, `docs/plans/202612/logs/1305-compaction-re-read/plan-scope-check.md` |
| plan-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/plan-v2-reviewed.md`, `docs/plans/202612/logs/1305-compaction-re-read/plan-update-check.md` |

## Resolved Findings

None

## Reassessed Findings

- plan-review CONCERNS, remaining findings assessed by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1305-compaction-re-read/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md`, `docs/plans/202612/logs/1305-compaction-re-read/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1305-compaction-re-read/related-deferrals.md`, `docs/plans/202612/logs/1305-compaction-re-read/related-failures.md`, `docs/plans/202612/logs/1305-compaction-re-read/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1305-compaction-re-read/plan-review-1.md`, `docs/plans/202612/logs/1305-compaction-re-read/plan-review-2.md`, `docs/plans/202612/logs/1305-compaction-re-read/plan-scope-check.md` |
| plan-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/1305-compaction-re-read/plan-v2-reviewed.md`, `docs/plans/202612/logs/1305-compaction-re-read/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

My chat running `/bkit-build` on any of the five hosts gets compacted. Before its agent does anything else (on Cursor, with the result of its first tool call after the summary), it is told to read `.agents/rules.md` again and, because it is running a `/bkit-*` workflow, that workflow's file and the run's input file too, each to its last line, and it reads them before it carries on. The message is the same fixed text in every chat. Where a host gives bkit no way in, `providers.md` names the version checked and the fallback; on Antigravity App, where I run `/compact` myself, bkit's compaction recommendation already hands me the line to send afterwards.

### Success Criteria

1. On Claude, Codex and OpenCode, after each compaction, exactly one message tells the agent to read `.agents/rules.md` again and, if it is running a `/bkit-*` workflow, that workflow's file and the run's input file too, each to its last line. The message is fixed text and carries no run-specific value (no feature id, run number, line count or path built per run), per decision `700-session-start-rules-read-advisory` and the owner's answer Q152 B.
2. On Cursor, after `/compact` and after an automatic compaction, the same message arrives once, with the next tool result (`postToolUse`), shown live on the Cursor CLI and on the Cursor IDE. On a surface where no route works, `providers.md` names the checked version, says no route exists and gives the fallback.
3. On Antigravity App and CLI, the same message arrives at most once per compaction, through the transcript's `CHECKPOINT` record (proven on Antigravity CLI `agy` 1.6.4), using no storage beyond the existing per-user state dir (the chat's state file plus one short-lived claim entry per compaction, D32) and no new hook registration. On a surface where the record is not proven live, the documented "no route" applies, with the fallback: the steps-finish compaction recommendation gives the owner the same fixed message to send after `/compact`.
4. The message says to read each file to its last line, continuing from where a read stops early. On no host does the read guard report these post-compaction re-reads as repeats, OpenCode 2.x and Antigravity included (Antigravity only where the stand-in is proven).
5. `.bkit/core/.bkit/providers.md` § Rules-read advisory and § ReadGuard describe the wider message and the reset for each host, with the live-verified versions. They keep no stale Cursor or Antigravity lines and no stale "Claude and Cursor's `SessionStart` hooks hold no state on disk" line.
6. `workflows start` and `steps finish` warn on stderr, naming the estimated re-read size and the window, when the estimate passes 40% of `bkit.providers.autoCompactWindow`. `BKIT_COMPACT_REREAD=off` restores today's rules-only message on every host and turns the Antigravity stand-in off.

### Process Sketch

- **WHEN** a Claude, Codex or OpenCode chat running build run 2 compacts **→ THEN** one fixed message tells it to read `.agents/rules.md` again and, as it is running a `/bkit-*` workflow, its workflow file and the run's input file, each to its last line, and the read guard reports none of those re-reads as repeats.
- **WHEN** a Cursor chat compacts **→ THEN** `preCompact` re-arms the message and the next `postToolUse` delivers it once as `additional_context`; **IF** a Cursor surface does not deliver it live **→ THEN** `providers.md` records no route for that surface, with the version and the fallback, and **IF** it delivers but the agent does not follow it **→ THEN** the build records the result and stops for the owner.
- **WHEN** an Antigravity chat's next read-guarded tool call finds a new `CHECKPOINT` record **→ THEN** only the call that claims it is denied once with the message, its read log is forgotten, and parallel calls and retries are allowed; **IF** a transcript read or claim fails **→ THEN** the call is allowed and the message is dropped.
- **WHEN** a chat that runs no workflow, or a subagent, compacts **→ THEN** it gets the same fixed message, and only the rules part applies to it; **IF** a host only resumes a chat **→ THEN** it gets today's startup line.
- **WHEN** the estimated re-read passes 40% of the configured window at `workflows start` or `steps finish` **→ THEN** the verb writes one warning line to stderr naming the estimate and the window, and its exit code is unchanged.
- **WHEN** Antigravity reaches the size bkit recommends compacting at **→ THEN** the steps-finish recommendation also gives the owner the fixed message to send after `/compact`.
- **IF** `BKIT_COMPACT_REREAD=off` is set **→ THEN** every route sends today's rules-only compaction line and the Antigravity stand-in does nothing.

### Concrete Example

**Setup:** The owner runs a managed `/bkit-build` of a feature (run 2) in Claude Code 2.1.358, in a repo where bkit is installed with this change. The build chat has read `.agents/rules.md`, `.claude/commands/bkit-build.md` (1,533 lines) and `docs/plans/{YYYYMM}/logs/{FID}/build-input-2.md`, and is in the middle of Step 9.

**Steps:**

1. The chat's context reaches Claude's window and Claude compacts it → Claude fires `SessionStart` with `"source":"compact"`, and `.claude/hooks/bkit-preflight.sh` returns the fixed post-compaction message as `additionalContext`. Claude's `PreCompact` read-guard hook has already forgotten the chat's reads.
2. The agent reads `.agents/rules.md` → the read guard adds no repeat-read note.
3. The agent reads `.claude/commands/bkit-build.md` page by page to line 1,533, then `build-input-2.md` to its last line → no read is refused or flagged as a repeat.
4. The agent continues Step 9 from where its summary left it → the next `bkit steps finish` runs as the workflow says.

**Outcome:** The agent works from the full workflow text and the run's input again, and the chat's statistics count this compaction in `usage.main.compactionRulesRereads`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| **Hook writes would wipe the new hook keys.** Today `rulesCompactAdvice`, `rearmRulesCompactAdvice` and `rulesReadAdviceOnce` (`.bkit/core/hooks/session-rules-advisory.js:158`, `:177`, `:209`, `:215`) replace the whole file. The new keys `compactedAt`, `agCheckpoint` and `agOffset` would then be lost at the next unrelated hook write. | Every JS hook write keeps the keys it does not own (D4). |
| **Cursor CLI in a repo that also installs Claude.** Grok Build runs the `.claude/settings.json` `SessionStart` and `PreCompact` hooks too, keyed by the same chat id, at every new session and every resume (`source: "load"`). Without a guard, bkit's Claude preflight replaces the Cursor chat's state file with `{at, host: "claude-code"}`, dropping the Cursor re-arm (spike C9). Grok runs `.cursor/hooks.json` entries only with `cursor_hook_entries` on, which is off by default (`.bkit/core/.bkit/providers.md` § Guardrails and § ReadGuard, Gaps), so in a default Cursor CLI chat the Claude-compat preflight is the only startup rules line. | The shell part recognises that run (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset), still emits its line and skips only the state write (D27). With hook entries on, the chat gets the startup line twice, which is accepted. |
| **The summary no longer names the run.** The fixed message cannot say which workflow file or input file the chat was on. | An agent whose summary lost that fact cannot follow the second half of the message. The owner accepted this with Q152 B; it is the give-up the issue's `Smallest fix` names (Risks). |
| **Long run, 24h clean-up:** the hooks delete state files untouched for 24h, across all hosts, because the state dir is shared per user. | A lost `agCheckpoint` or `agOffset` reads as "no compaction" and re-baselines without a deny (D25); a lost `compactPending` drops one pending message. |
| **Parallel first calls after a compaction (Antigravity):** the model may issue several tool calls at once, and each hook call is its own process. | Only the call that claims the `CHECKPOINT` first denies; the others allow (spike C15 saw three denies with an unlocked store). |
| **Subagents get the same fixed message (D17).** The message names no run, so no subagent is ever told its parent's run (Q5's purpose). | A subagent is running no `/bkit-*` workflow, so the conditional half does not apply to it. |
| **Resume (Q6):** no host fires its compaction signal on a resume (spike C20: Claude `source: "resume"`, Codex `source: "resume"`, no OpenCode event, Cursor CLI only the Claude-compat `source: "load"`, no Antigravity `CHECKPOINT`). | A resume gets today's startup line. |
| **Sensitive files (Q7):** every hook, guard, registration and per-chat state edit is listed in Risks as an exact protected edit for the owner to approve at plan time. | The plan lists each one in `Sensitive-file changes` for the owner's approval at Gate 1; none is approved yet. |
| `BKIT_COMPACT_REREAD=off` is exported. | Claude, Codex, OpenCode and Cursor send today's rules-only compaction line, the Antigravity stand-in denies nothing, and the Antigravity compaction recommendation reads as it does today. Any other value leaves the wider message on. |
| A state file holds a body that is not a JSON object (torn by a crash, or hand-edited) when a JS hook merges into it. | The writer treats the body as empty, writes its own keys and still delivers its message; no hook throws. |
| A state path is a symbolic link, a FIFO or another non-regular file, or the state dir is not private to the user. | The read is refused as today, the hook falls back to its in-process state, the link target is never written, and the message is still delivered once. |
| A Cursor `postToolUse` arrives with no pending compaction and the session-start host record present. | The Cursor driver writes nothing to stdout, so the tool result is unchanged. |
| A Cursor `postToolUse` arrives and no state file exists (the session-start host write failed). | The driver sends today's startup rules line once with that tool result, as the Codex fallback does. |
| An Antigravity payload carries no `transcriptPath`, or the transcript is missing or unreadable. | The read guard allows the call and the stand-in sends nothing. |
| An Antigravity transcript is shorter than the stored `agOffset` (rewritten or replaced). | The stand-in re-baselines `agOffset` and `agCheckpoint` without a deny. |
| An Antigravity claim entry `<conversation id>.ckpt-<index>` already exists or cannot be created. | The call is allowed with no message; only the process that created the entry denies. |
| The state dir fails the trust check (not the user's, or group- or other-writable) when the Antigravity stand-in would claim a `CHECKPOINT`. | No claim entry is created, the dir stays empty, and the call is allowed with no `reason`. |
| An Antigravity transcript ends in a partial line, because the host is still writing a record when the hook reads. | The stand-in scans only up to the end of the last complete line and never moves `agOffset` past it, so a `CHECKPOINT` on the cut line fires on a later call once the line is complete. |
| The OpenCode read guard cannot write its read log, so the log stays in memory and its files' modification time never passes `compactedAt`. | The read guard resets a session at most once per `compactedAt` value in a process, so later repeat reads in that session still get the repeat-read note. |
| The Cursor IDE re-fires `sessionStart` after a summary without `"source":"compact"`. | The installed shell preflight would replace the state file and drop the `preCompact` re-arm, so the Cursor IDE route is recorded as "no route", with the fallback (Task 3). |
| The re-read estimate is exactly 40% of the window, or below it. | No warning: the warning needs the estimate to pass 40%. |
| The run's input file is missing, or the packaged workflow source cannot be read, or a size read throws. | A missing input counts as zero bytes; any other read error skips the warning, and the verb's exit code and output are unchanged. |
| An installed driver predates this change (a consumer that has not run `bkit upgrade`). | It keeps today's rules-only line and its whole-file writes, which is safe; `bkit check` reports the stale managed block. |
| A Cursor CLI (Grok Build) chat runs with `cursor_hook_entries` off, the default. | No `.cursor/hooks.json` entry runs, so the chat gets no post-compaction message; `providers.md` names the setting and this gap beside the Cursor CLI route. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption (settled Q1 — where the Antigravity compaction check lives):** The check goes in the managed block of the Antigravity read guard, the one hook that runs it, and no new shared part is added (option B). The repo's own parts test requires every shared part to be used by at least two hosts, and host-only code already lives in that host's own hook; the design's Reuse row places the check in the read guard's process, Antigravity only, and this placement keeps clear of the shared helper that #1290 also edits. The place is the managed block of `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs`, beside `bkitAntigravityReadguard` (Tasks 11 and 12 as written). Step: 3. Evidence: `.bkit/core/engine/render/parts.test.ts:108`. An owner answer overrides it. → **If** wrong (the owner picks the shared helper), Task 11 moves the stand-in function into `.bkit/core/hooks/antigravity-hook.js` and adds that file and its eleven other re-rendered hooks to `Sensitive-file changes`.
- **Q2 — The exact wording of the message [check this first]:** The design's draft sentence says "the run's input file", and the apostrophe cannot sit inside the shell hook's single-quoted text, which the existing test that keeps the two copies equal reads with a pattern that stops at the first apostrophe. The plan proposes the same sentence without the apostrophe. → The owner confirms the wording at plan review (it is owner-visible text, `Breaking Changes & Naming Review`).
  - A) Use the text below — same meaning, one fixed string in both parts, and the existing equality tests keep working unchanged.

    ```text
    [bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file and the input file of its run again too, each to its last line, continuing from where a read stops early.
    ```

  - B) Keep "the run's input file" — the shell constant then needs `'\''` quoting, and every test that reads the constant from `preflight-rules.sh` with `/^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m` (six places in `session-rules-advisory.integration.test.ts`) needs a new pattern.
  - Recommended: A) — `Decision order` step 5: the same meaning with fewer moving parts and no test-pattern rewrite; the design itself says the wording is "final at plan time".
  - Default if unanswered: the plan assumes A.
- **Q3 — Who runs the two desktop-app checks:** Two of the live checks need a person at a desktop app: the Cursor IDE check and the Antigravity App check. An agent can run the four command-line hosts itself, but not these two. → The owner decides, through the manager in a managed run, because option B changes two success criteria.
  - A) The build stops once in Group 1 and asks the owner to run both desktop checks (Tasks 3 and 4) with the steps the tasks give, then carries on — Success criteria 2 and 3 are met as written; it costs one owner stop.
  - B) The build skips both and records the Cursor IDE and the Antigravity App as "not checked live", with the fallback and a deferral row — the run finishes unattended, but Success criterion 2 ("shown live ... on the Cursor IDE") and the App half of Success criterion 3 are no longer met, which is a scope change.
  - Recommended: A) — `Decision order` step 1: B drops part of two success criteria, and a scope change goes to the owner; step 6, goal **Quality code out**: a route claimed for a surface nobody ran is the false claim the spike already caught four times.
  - Default if unanswered: the plan assumes A.
- **Assumption (settled Q4 — which compaction recommendations carry the message):** Only the Antigravity recommendation gets the line to send after a manual compaction (option A). Success criterion 3 and the workstream title name only the Antigravity App fallback, and on OpenCode the hook already delivers the message itself, so the line would arrive twice there. Step: 3. Evidence: `docs/plans/202612/1305-compaction-re-read-design.md:496`. An owner answer overrides it. → **If** wrong (the owner wants it on every recommendation), Task 15 drops the `platform === "antigravity"` condition, OpenCode chats get the message twice after a manual compaction, and Task 15's tests assert the line on OpenCode too.
- **Assumption (settled Q5 — whether the agent also sees the line meant for after a compaction):** The line to send after `/compact` goes in the tracker comment only, and the agent's progress line stays as it is today (option A): the posted comment gets the follow-up and `progressLine` keeps the sentence without it (`.bkit/core/engine/commands/workflow/steps.ts:2481-2486`, Task 15 as written). The agent reads none of the extra text and never re-reads its files before a compaction has happened, while the owner still finds the line in the tracker comment where the recommendation is already posted. Step: 6. Goal: **Fewer tokens**. Evidence: goal:Fewer tokens. An owner answer overrides it. → **If** wrong (the owner wants it in both places), Task 15 appends the follow-up to `progressLine` too, and its posted-recommendation test asserts the line in both places.
- **Assumption [check this first]:** On the Antigravity App, the read guard's `PreToolUse` payload carries `transcriptPath` as it does on `agy` 1.6.4 (design-spike C15). → **If** wrong, the stand-in sees no transcript on the App, sends nothing there, and the App relies on the fallback line only; Task 4 records which, and `providers.md` says so.
- **Assumption:** The Cursor `postToolUse` payload carries the same `conversation_id` as `preCompact` (spike C7 proved it for `preCompact` only). → **If** wrong, the re-arm and the delivery key different state files and nothing is delivered; Tasks 2 and 3 catch it before Task 9, and the surface is recorded as "no route".
- **Assumption:** The JS state writer moves to write-then-rename (a temporary file in the same private dir, then a rename over the state file), which the design left to the plan (WS-1, Risks "Hook writes can race"). The shell writer already works this way (`preflight-rules.sh:37-40`). → **If** wrong (the owner prefers in-place writes), Task 6 keeps `O_TRUNC` and a reader can still see an empty file mid-write, which a merge then reads as "no keys".
- **Assumption:** The temporary file's name is made unique from `process.pid`, `Date.now()` and `Math.random()`, not from `crypto`, because the Codex rules hook, the OpenCode rules hook, the OpenCode read guard and the engine's `advisoryHook` `vm` context (`run-facts.ts:744-760`) declare only `fs`, `os` and `path` (decision `1305-js-temp-name-without-crypto`). → **If** wrong (two writers pick the same name), the `O_EXCL` create fails, the hook falls back to its in-process state and still delivers the message once; a `crypto` call instead would throw inside the fail-open `catch` and silently drop the state write on three hosts.
- **Assumption:** The shell-part tests (design D24 names "a Bats test") extend `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`, which already spawns both rendered drivers, and run them under `/bin/bash` (bash 3.2 on macOS) instead of adding a new `.bats` file. → **If** wrong, the same cases move to a new `tests/shell/bkit-preflight-rules-compact.bats`; the behaviour tested is the same.
- **Assumption:** The comment headers above `// bkit:start` in the OpenCode and Antigravity read-guard templates stay as they are, because that text is consumer-owned after install and bkit's own mirror would need a hand sync; their sentence that the log is never cleared on a summary is corrected in `providers.md` § ReadGuard, the one home for host facts. → **If** wrong, a reader of an installed driver's header sees one stale sentence; no behaviour changes.
- **Assumption:** A run's input file is named with the run number the status log counts (`{workflow}-input-{run}.md`, `workflows.ts:3077`), including debug. → **If** wrong for debug, its estimate counts the input as zero and the warning comes later than it should.
- **Assumption:** The Antigravity stand-in runs whatever `BKIT_READGUARD` says, because it delivers the rules message, not a repeat-read note; only `BKIT_COMPACT_REREAD=off` turns it off (Success criterion 6). → **If** wrong, `BKIT_READGUARD=off` would also have to silence it, and `providers.md` would list that.
- **Assumption:** Every grill answer Q1-Q7 and the design's settled questions 3, 5, 6 and 7 stand as the manager answered them (design § Risks & Open Questions); the owner has confirmed none of them. → **If** the owner overrides one at plan review, the tasks that build on it change before Group 2 starts.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1305
```

Or, to address the reasons first: `/bkit-plan #1305`
