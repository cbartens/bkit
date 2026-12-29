Enforced: true
Verdict: CONCERNS
Gaps: 20
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/787-show-authoring-rules-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "retains lexical context for nested shell edits" | red | not passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "recognizes direct edit command families" | red | not passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "normalizes literal working directories without guessing" | red | not passed |
| 1 | `.bkit/core/engine/install/modules/index.integration.test.ts` "keeps existing shell consumers working with structured evidence" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "extracts all literal patch effects" | red | not passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "classifies inline and named script effects" | red | not passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "requires a positive whole-program reader grammar" | red | not passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "retains exact targets beside uncertain script effects" | red | not passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "bounds direct source inspection without executing it" | red | not passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "stops analysis at each internal bound" | vacuous | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "preserves stronger shell decisions and compound advice" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "prepares complete advice without acknowledging it" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "shares normalized warning identity across edit channels" | red | passed |
| 5 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "acknowledges only complete selected blocks on verified routes" | red | passed |
| 5 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "reserves notices inside conservative host budgets" | red | passed |
| 5 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "preserves off deny and state-fallback semantics" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` "routes Claude notebook and shell targets through shared advice" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts` "routes Cursor delete and shell targets without replacing its driver" | passed-accepted | passed |
| 8 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "routes Codex complete patches and initial shell commands" | red | passed |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "routes Antigravity multi-replace and shell targets" | red | passed |
| 9 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "preserves OpenCode edit coverage and after-execute boundary" | red | passed |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "leaves Antigravity targets eligible when retry transport cannot deliver" | red | passed |
| 10 | `.bkit/core/engine/install/modules/core.test.ts` "keeps shipped authoring pointers in their editor context" | red | passed |
| 11 | `.bkit/core/engine/install/modules/core.integration.test.ts` "installs and upgrades shared hook behavior without replacing owned drivers" | passed-accepted | passed |
| 12 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "keeps rendered classification advice and acknowledgement equivalent" | passed-accepted | passed |
| 12 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "bounds rendered cold-start time and complete response size" | red | passed |
| 13 | `.bkit/core/engine/install/write.test.ts` "merges managed lists while keeping consumer-added entries" | red | passed |
| 13 | `.bkit/core/engine/install/modules/core.integration.test.ts` "upgrades shipped registrations without dropping consumer hook groups or permissions" | vacuous | passed |
| 14 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "flags a script the same command writes before running it" | red | not passed |
| 15 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "marks shell scripts run by name or on stdin" | red | not passed |
| 16 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "follows wrapper options and find -exec to the edit they run" | red | not passed |
| 17 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "treats stdout-carrying fd redirects as edits" | red | passed |
| 18 | `.bkit/core/engine/install/write.test.ts` "drops an entry the previous template shipped and the current one retired" | no row | not passed |
| 19 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "never echoes inspected source text as hook instructions" | red | not passed |
| 20 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "parses hostile patch lines in linear time" | red | not passed |
| 21 | `.bkit/core/engine/install/write.test.ts` "keeps a consumer hook placed inside a bkit hook group" | red | passed |
| 21 | `.bkit/core/engine/install/modules/core.integration.test.ts` "upgrades a shipped Claude edit group without dropping a consumer hook inside it" | red | passed |
| 22 | `.bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts` "keeps a shell target eligible after an unverified Cursor edit reminder" | no row | not passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "keeps commands after a heredoc substitution that holds an apostrophe" | red | not passed |
| 24 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "flags a script an earlier copy or move produced" | red | not passed |
| 25 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "marks scripts run by unanalysed interpreters as uncertain" | red | not passed |
| 28 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "flags a script copied into a new directory or by a glob" | red | not passed |
| 29 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "cursor: mirror matches its template" | red | passed |
| 29 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "claude: mirror matches its template" | red | passed |
| 29 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "codex: mirror matches its template" | red | passed |
| 29 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "agents: mirror matches its template" | red | passed |
| 26 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "keeps edit advice beside an off-list fetch" | red | passed |
| 27 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "analyses dense script sources in linear time" | red | not passed |
| 30 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "holds an OpenCode shell edit once with its authoring checklist" | red | passed |
| 30 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "acknowledges the checklist an OpenCode fetch-plus-edit hold showed" | red | passed |
| 30 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "keeps rendered classification advice and acknowledgement equivalent" | red | passed |
| 30 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "shell advice › a shell edit from a subfolder acknowledges the file the edit tools name" | red | passed |
| 30 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts" | red | passed |
| 30 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "bounds rendered cold-start time and complete response size" | red | passed |
| 32 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "keeps the OpenCode fetch hold when package.json does not parse" | red | passed |
| 33 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "keeps the OpenCode fetch hold when package.json cannot be parsed" | red | passed |
| 33 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "keeps the fetch hold when package.json cannot be parsed" | red | passed |
| 34 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "keeps the fetch hold when package.json is a FIFO" | red | passed |
| 35 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "keeps the fetch hold when package.json is a named pipe" | red | passed |

## Gaps

- Task 1 `not-green` — the named test "retains lexical context for nested shell edits" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 1: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `retains lexical context for nested shell edits` — not-green — Fixable: true
- Task 1 `not-green` — the named test "recognizes direct edit command families" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 1: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `recognizes direct edit command families` — not-green — Fixable: true
- Task 1 `not-green` — the named test "normalizes literal working directories without guessing" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 1: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `normalizes literal working directories without guessing` — not-green — Fixable: true
- Task 2 `not-green` — the named test "extracts all literal patch effects" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 2: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `extracts all literal patch effects` — not-green — Fixable: true
- Task 2 `not-green` — the named test "classifies inline and named script effects" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 2: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `classifies inline and named script effects` — not-green — Fixable: true
- Task 2 `not-green` — the named test "requires a positive whole-program reader grammar" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 2: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `requires a positive whole-program reader grammar` — not-green — Fixable: true
- Task 2 `not-green` — the named test "retains exact targets beside uncertain script effects" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 2: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `retains exact targets beside uncertain script effects` — not-green — Fixable: true
- Task 3 `not-green` — the named test "bounds direct source inspection without executing it" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 3: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `bounds direct source inspection without executing it` — not-green — Fixable: true
- Task 14 `not-green` — the named test "flags a script the same command writes before running it" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 14: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `flags a script the same command writes before running it` — not-green — Fixable: true
- Task 15 `not-green` — the named test "marks shell scripts run by name or on stdin" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 15: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `marks shell scripts run by name or on stdin` — not-green — Fixable: true
- Task 16 `not-green` — the named test "follows wrapper options and find -exec to the edit they run" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 16: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `follows wrapper options and find -exec to the edit they run` — not-green — Fixable: true
- Task 18 `not-green` — the named test "drops an entry the previous template shipped and the current one retired" did not run; the report holds "writeTier1 > writes file when dest missing", "writeTier1 > rewrites file when dest exists with different content (idempotent rewrite)", "writeTier1 > no-op when dest matches src (idempotent — no double-count)", "writeTier1 > substitutes tokens in dest content", "writeTier1 > dry-run does not write to disk but records write in WriteSet", … — Fixable: true — log: TASK 18: `.bkit/core/engine/install/write.test.ts` `drops an entry the previous template shipped and the current one retired` — not-green — Fixable: true
- Task 19 `not-green` — the named test "never echoes inspected source text as hook instructions" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 19: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `never echoes inspected source text as hook instructions` — not-green — Fixable: true
- Task 20 `not-green` — the named test "parses hostile patch lines in linear time" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 20: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `parses hostile patch lines in linear time` — not-green — Fixable: true
- Task 22 `not-green` — the named test "keeps a shell target eligible after an unverified Cursor edit reminder" did not run; the report holds "cursor gateguard — advisory delivery > emits permission allow with additional_context (never blocks by default)", "cursor gateguard — advisory delivery > dedups per (session, file) — second touch is a bare allow", "cursor gateguard — advisory delivery > emits exactly one JSON document", "cursor gateguard — relative path resolution (spike fix) > an EXISTING file gets the investigation checklist, not the new-file nudge", "cursor gateguard — relative path resolution (spike fix) > a genuinely absent file gets the new-file nudge", … — Fixable: true — log: TASK 22: `.bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts` `keeps a shell target eligible after an unverified Cursor edit reminder` — not-green — Fixable: true
- Task 23 `not-green` — the named test "keeps commands after a heredoc substitution that holds an apostrophe" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 23: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `keeps commands after a heredoc substitution that holds an apostrophe` — not-green — Fixable: true
- Task 24 `not-green` — the named test "flags a script an earlier copy or move produced" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 24: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `flags a script an earlier copy or move produced` — not-green — Fixable: true
- Task 25 `not-green` — the named test "marks scripts run by unanalysed interpreters as uncertain" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 25: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `marks scripts run by unanalysed interpreters as uncertain` — not-green — Fixable: true
- Task 28 `not-green` — the named test "flags a script copied into a new directory or by a glob" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 28: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `flags a script copied into a new directory or by a glob` — not-green — Fixable: true
- Task 27 `not-green` — the named test "analyses dense script sources in linear time" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 27: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `analyses dense script sources in linear time` — not-green — Fixable: true

## Test exceptions

- Task 3 — honoured; cleared the red for `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "stops analysis at each internal bound"
- Task 13 — honoured; cleared the red for `.bkit/core/engine/install/modules/core.integration.test.ts` "upgrades shipped registrations without dropping consumer hook groups or permissions"
- Task 18 — honoured; cleared the red for `.bkit/core/engine/install/write.test.ts` "drops an entry the previous template shipped and the current one retired"
- Task 22 — honoured; cleared the red for `.bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts` "keeps a shell target eligible after an unverified Cursor edit reminder"

## Already landed

- Task 7 `.bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts` "routes Cursor delete and shell targets without replacing its driver" — passed at the group's red, and the tests step accepted it: original plan name restored; the body is the owner-approved corrected one (contradictory single-line emit assertion dropped, all other assertions kept); the code already exists and satisfies it (driver has only the ternary form), so it passes now; no red is due
- Task 11 `.bkit/core/engine/install/modules/core.integration.test.ts` "installs and upgrades shared hook behavior without replacing owned drivers" — passed at the group's red, and the tests step accepted it: fresh install and upgrade already keep the managed shell advice, customised driver bytes and custom Claude registration group (Tier-2 writeTier2 in the host modules); no red is due
- Task 12 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "keeps rendered classification advice and acknowledgement equivalent" — passed at the group's red, and the tests step accepted it: all four shell adapters already give the same shared reminder, acknowledgement and unknown-target warning; OpenCode has no shell hook (stated exception); no red is due

## Taken over

- Task 30 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "keeps rendered classification advice and acknowledgement equivalent" — taken over from Task 12; recorded `red` after the rewrite

  ```diff
     it("keeps rendered classification advice and acknowledgement equivalent", async () => {
       const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-"));
       const ws = fs.mkdtempSync(path.join(GENERATED, "ws-"));
       const sentences = new Set<string>();
   
       for (const host of SHELL_HOSTS) {
         const env = { TMPDIR: tmp };
   
         // Exact target: the per-file checklist plus the shared general reminder.
         const session = newSession();
         const exact = runShellHost(host, "sed -i s/a/b/ docs/parity-exact.md", session, ws, env);
         expect(exact.status, host).toBe(0);
         expect(exact.text, host).toContain("edits files through the shell");
         expect(exact.text, host).toContain("parity-exact.md");
         expect(exact.text, host).toContain("First edit to");
         expect(exact.text, host).toContain("Which Sections Apply");
         expect(exact.text, host).toContain(".bkit/authoring.md");
         sentences.add(shellSentence(exact.text));
   
         // Acknowledgement happened because the block was shown: the same target is silent
         // on a shell retry and on the edit tool (antigravity retries pass as a bare allow).
         const retry = runShellHost(host, "sed -i s/a/b/ docs/parity-exact.md", session, ws, env);
         expect(retry.text, host).not.toContain("First edit to");
         const afterEdit = await run(host, {
           file: path.join(ws, "docs", "parity-exact.md"),
           session,
           env,
         });
         expect(afterEdit.advisory, host).not.toContain("First edit to");
   
  -      // Uncertain script effects stay explicit and keep the authoring pointer.
  -      const unknown = runShellHost(host, "python3 gen.py", newSession(), ws, env);
  +      // A script run is not a known writer: silent. A known writer whose target is held in
  +      // a variable stays explicit and keeps the authoring pointer.
  +      expect(runShellHost(host, "python3 gen.py", newSession(), ws, env).text, host).toBe("");
  +      const unknown = runShellHost(host, 'sed -i s/a/b/ "$FILE"', newSession(), ws, env);
         expect(unknown.text, host).toContain("cannot be determined");
         expect(unknown.text, host).toContain(".bkit/authoring.md");
         expect(unknown.text, host).not.toContain("First edit to");
   
         // Clearly read-only commands are excluded.
         const readOnly = runShellHost(host, "cat docs/parity-exact.md", newSession(), ws, env);
         expect(readOnly.text, host).toBe("");
         expect(readOnly.blocked, host).toBe(false);
       }
   
       // The shared reminder sentence is byte-identical across hosts.
       expect(sentences.size).toBe(1);
       expect([...sentences][0]).toContain("edits files through the shell");
   
  -    // Explicit exception: OpenCode registers no shell hook, so a shell edit gets nothing,
  -    // while its edit tool carries the same per-file checklist.
  +    // OpenCode's edit tool carries the same per-file checklist as its shell hook.
       const oc = await run("opencode", { file: "src/parity-oc.ts", session: newSession() });
       expect(oc.advisory).toContain("First edit to");
     });
  ```

- Task 30 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "bounds rendered cold-start time and complete response size" — taken over from Task 12; recorded `red` after the rewrite

  ```diff
     it("bounds rendered cold-start time and complete response size", async () => {
       // Per-adapter ceiling: min(1 second, a quarter of the host's hook timeout). The shipped
       // hook registrations set no timeout, so the 1-second cap is the binding bound here.
       const BOUND_MS = 1000;
       const chars = (t: string): number => t.length;
       const bytes = (t: string): number => Buffer.byteLength(t, "utf-8");
       const BUDGETS: Record<
         ShellHost,
         { limit: number; unit: string; measure: (t: string) => number }
       > = {
         claude: { limit: 8000, unit: "chars", measure: chars },
         cursor: { limit: 2000, unit: "bytes", measure: bytes },
         codex: { limit: 2000, unit: "bytes", measure: bytes },
         antigravity: { limit: 2000, unit: "bytes", measure: bytes },
  +      // Rendered `opencode-guardrails.mjs`: the hold is the thrown error's message.
  +      opencode: { limit: 8000, unit: "chars", measure: chars },
       };
       const blockedBy: { host: string; blocked: boolean }[] = [];
       const ws = fs.mkdtempSync(path.join(GENERATED, "ws-"));
       const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-"));
   
       // Maximum input: many long multi-byte targets in one command.
       const targets = Array.from({ length: 80 }, (_, i) => `docs/${"é".repeat(60)}-${i}.md`);
       const maximum = `sed -i s/a/b/ ${targets.join(" ")}`;
       // Unavailable source: the state folder and the working directory both cannot be used.
       const missingTmp = path.join(tmp, "does", "not", "exist");
       const evidence: string[] = [];
   
       for (const host of SHELL_HOSTS) {
         const cases: { label: string; result: ShellResult }[] = [
           {
             label: "maximum",
             result: runShellHost(host, maximum, newSession(), ws, { TMPDIR: tmp }),
           },
           {
             label: "unavailable-state",
             result: runShellHost(host, maximum, newSession(), ws, { TMPDIR: missingTmp }),
           },
           {
             label: "unavailable-cwd",
             result: runShellHost(
               host,
               "sed -i s/a/b/ docs/x.md",
               newSession(),
               path.join(ws, "gone"),
               {
                 TMPDIR: tmp,
               },
             ),
           },
         ];
  +      // The maximum input is a known edit, so every host answers with the shell notice
  +      // (an empty response would satisfy the size bound without delivering anything).
  +      expect(cases[0].result.text, `${host}/maximum`).toContain("edits files through the shell");
         for (const { label, result } of cases) {
           const budget = BUDGETS[host];
           const size = budget.measure(result.text);
           evidence.push(
             `${host}/${label} node=${process.version} bound=${BOUND_MS}ms elapsed=${Math.round(result.elapsedMs)}ms size=${size}${budget.unit} bytes=${result.stdoutBytes}`,
           );
           const where = `${host}/${label}`;
           expect(result.elapsedMs, evidence.join("\n")).toBeLessThan(BOUND_MS);
           expect(size, where).toBeLessThanOrEqual(budget.limit);
           // Never a crash, never a block, and only complete blocks (no cut-off checklist).
           expect(result.status, where).toBe(0);
           blockedBy.push({ host, blocked: result.blocked });
           const { started, finished } = completeBlocks(result.text);
           // The shell reminder closes with the same advisory line, so finished may exceed started.
           expect(finished, where).toBeGreaterThanOrEqual(started);
         }
       }
   
  -    // Only Antigravity delivers advice as a one-time deny; no other adapter ever blocks.
  +    // Only Antigravity delivers advice as a one-time permission deny; OpenCode's one-time hold
  +    // is a throw the runner reports as a `deny` decision, not a block. No other adapter blocks.
       expect(
         blockedBy
           .filter((e) => e.blocked)
           .map((e) => e.host)
           .filter((h) => h !== "antigravity"),
       ).toEqual([]);
   
       // The edit-tool adapters answer within the same bound with a bounded complete response.
       const patchTargets = targets.map((t) => `src/${t.slice(5)}`);
       const codexStart = performance.now();
       const codexAdvice = codexPatch(newSession(), patchTargets, tmp);
       const codexMs = performance.now() - codexStart;
       expect(codexMs, `codex patch ${Math.round(codexMs)}ms`).toBeLessThan(BOUND_MS);
       expect(Buffer.byteLength(codexAdvice, "utf-8")).toBeLessThanOrEqual(CODEX_BUDGET_BYTES);
       expect(completeBlocks(codexAdvice).finished).toBe(completeBlocks(codexAdvice).started);
   
       for (const host of ["claude", "cursor", "antigravity"] as Host[]) {
         const started = performance.now();
         const out = await run(host, {
           file: path.join(ws, `${"é".repeat(300)}.ts`),
           session: newSession(),
           env: { TMPDIR: missingTmp },
         });
         const ms = performance.now() - started;
         expect(ms, `${host} edit ${Math.round(ms)}ms`).toBeLessThan(BOUND_MS);
         expect(BUDGETS[host as ShellHost].measure(out.advisory), host).toBeLessThanOrEqual(
           BUDGETS[host as ShellHost].limit,
         );
         expect(completeBlocks(out.advisory).finished, host).toBe(
           completeBlocks(out.advisory).started,
         );
       }
     });
  ```


## Runner output — `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules

stdout | .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
[test] core: .bkit/allowlist.json

 ✓ .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts (130 tests) 15817ms
   ✓ cursor guardrails.cjs — shell (60)
     ✓ refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push 1248ms
   ✓ cursor guardrails.cjs — deny, ask and secret rules read parsed words (6)
     ✓ rm -rf of root or home is refused and of a project path is allowed 862ms
     ✓ chmod -R 777 / is refused 423ms
     ✓ bkit tests jump is refused once on every host 530ms
   ✓ cursor guardrails.cjs — shell edit advice for known writers (19)
     ✓ each known writer warns and names its target 1434ms
     ✓ a known writer with a variable target warns without a file name 390ms
     ✓ node and python script runs are silent 567ms
     ✓ prettier --check and git checkout -b are silent 693ms
     ✓ judges the commands that run, not quoted text or heredoc data 670ms
     ✓ resolves targets against literal working directories without guessing 468ms

 Test Files  1 passed (1)
      Tests  130 passed (130)
   Start at  18:49:33
   Duration  16.02s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ZlTHMQ/junit.xml
```

## Runner output — `.bkit/core/engine/install/write.test.ts`

```
stdout | .bkit/core/engine/install/write.test.ts > retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows
[bkit] .claude/settings.json: removed "Bash(rm -rf /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > drops a retired entry even when the template is otherwise contained
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > dry run records the same write and leaves the file untouched
[bkit] .claude/settings.json: would remove "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a grant bkit would remove for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a second run after pruning writes nothing
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a contained template with a retired entry writes the pruned document in the file's own order
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 124ms

 Test Files  1 passed (1)
      Tests  132 passed (132)
   Start at  18:51:33
   Duration  258ms (tests 71%, setup 12%, import 10%, transform 5%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-OdD9ai/junit.xml
```

## Runner output — `.bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules

 ✓ .bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts (15 tests) 913ms

 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  18:51:15
   Duration  1.11s (tests 94%, setup 4%, transform 1%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-FvCvsK/junit.xml
```
