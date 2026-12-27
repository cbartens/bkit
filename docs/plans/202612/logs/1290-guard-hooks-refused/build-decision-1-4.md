Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1290-guard-hooks-refused-plan.md
Group: 5
Verify attempt: 1

**Q1 — Task 13 — .bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs — Sensitive files:** Should the build approve editing the Antigravity GateGuard hook driver and shared edit-payload helper so host plan files skip the first-edit checklist and default-mode hold, alongside updating the GateGuard engine and refreshing installed mirrors? The change passes the host name into `prepareAdvice` and `firstTouchAdvice` in `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs` and `.bkit/core/hooks/gateguard-edit-payload.js`, and updates `prepareAdvice` and `firstTouchAdvice` in `.bkit/core/hooks/gateguard-engine.js` to return `null` when `editRepoRelative` and `isHostPlanFile(abs, host)` match, then refreshes the installed hook mirrors and `.bkit/version`.
A) Accept — the item is recorded as accepted and the build moves on without changing those hook files
B) Fix now — approves those sensitive-file edits and runs one more fix round before the build moves on
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 15 — .bkit/core/hooks/shell-lex.js — Sensitive files:** Should the build approve replacing the regular-expression glob matcher in the shared shell-lexing hook helper with a linear-time iterative matcher to eliminate exponential backtracking on crafted filenames, then refreshing installed mirrors? The change replaces `globSource` / `mayNameKeyFile` in `.bkit/core/hooks/shell-lex.js` with a linear-time iterative glob matcher tested against `KEY_NAME_SAMPLES` and `PLAIN_NAME_SAMPLES`, then refreshes the installed hook mirrors and `.bkit/version`.
A) Accept — the item is recorded as accepted and the build moves on without changing the matcher
B) Fix now — approves this sensitive-file edit and runs one more fix round before the build moves on
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q3 — Task 16 — .bkit/core/hooks/shell-lex.js — Sensitive files:** Should the build approve making environment-file classification case-insensitive in the shared shell-lexing hook helper so uppercase or mixed-case `.env` names cannot bypass secret-file guards on macOS and Windows, then refreshing installed mirrors? The change lowercases `base` in `secretFileKind` in `.bkit/core/hooks/shell-lex.js` for case-insensitive `.env`, `.env.*` and `.env.example` matching, then refreshes the installed hook mirrors and `.bkit/version`.
A) Accept — the item is recorded as accepted and the build moves on without changing `.env` matching
B) Fix now — approves this sensitive-file edit and runs one more fix round before the build moves on
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-27):
> Q192 B, Q193 B, Q194 B (via manager; https://github.com/cbartens/bkit/issues/1290#issuecomment-8110908800; Q192 B also covers passing raw `p.session_id` from `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs` into `prepareAdvice` if Group 6 Task 19 needs it alongside `host`)
