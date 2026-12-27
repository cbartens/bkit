Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1290-guard-hooks-refused-plan.md

**Q1 — Task 22 C1-8 [.bkit/core/hooks/shell-lex.js:550]:** Challenge round 2 stayed stuck at 7->7 in-goal findings. A crafted shell argument or read path with many brace alternatives and unclosed brackets or braces triggers quadratic scanning that can stall hooks for over ten seconds and freeze the in-process plugin host. Should we fix this quadratic scan now? (`.bkit/core/hooks/shell-lex.js:550`, `advanceGlob`)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: a HIGH denial-of-service stall in shared glob matching can freeze hooks and timeout fail-open guards
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 23 C2-2 [.bkit/core/hooks/shell-lex.js:619]:** Challenge round 2 stayed stuck at 7->7 in-goal findings. On case-insensitive filesystems such as macOS and Windows, an uppercase or mixed-case SSH directory wildcard bypasses the private-key read and upload hard-deny guard because the directory check is case-sensitive. Should we make this directory check case-insensitive now? (`.bkit/core/hooks/shell-lex.js:619`, `mayNameKeyFile`)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: a HIGH security bypass lets uppercase SSH wildcards evade the hard-deny private-key guard on macOS and Windows
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 24 C2-6 [.bkit/core/hooks/shell-lex.js:551]:** Challenge round 2 stayed stuck at 7->7 in-goal findings. Unbounded bracket and brace searches across comma-separated brace alternatives trigger quadratic work that can exhaust the hook analysis deadline before edit-target checks run, letting chained protected-file writes bypass hard denies on the first call. Should we bound these lookups to each alternative slice now? (`.bkit/core/hooks/shell-lex.js:551`, `advanceGlob`)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: a HIGH deadline-exhaustion bug can bypass hard-deny protected-file and ledger write guards on the first call
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 25 C2-7 [.bkit/core/hooks/shell-lex.js:618]:** Challenge round 2 stayed stuck at 7->7 in-goal findings. Case-sensitive SSH directory matching in the key-file wildcard helper lets uppercase or mixed-case SSH wildcard paths on macOS and Windows slip past private-key read and exfiltration hard denies. Should we fix this case-sensitive check now? (`.bkit/core/hooks/shell-lex.js:618`, `mayNameKeyFile`)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: a HIGH security bypass allows uppercase SSH wildcards to evade private-key read and upload hard denies
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q5 — Task 26 C1-7 [.bkit/core/hooks/gateguard-engine.js:516]:** Challenge round 2 stayed stuck at 7->7 in-goal findings. If resolving the user's home directory throws an error, the host plan-file check crashes instead of returning false, causing the edit guard to fail open on both in-repo and outside-repo edits. Should we catch that error and fail closed now? (`.bkit/core/hooks/gateguard-engine.js:516`, `isHostPlanFile`, `isAntigravityPlanFile`)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: an uncaught home-directory lookup error causes the edit guard to fail open on every edit
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q6 — Task 27 C2-4 [.bkit/core/hooks/gateguard-engine.js:289]:** Challenge round 2 stayed stuck at 7->7 in-goal findings. When the working directory is not inside a git repository, the edit guard resolves the target path through a repo-relative helper before checking host plan-file exemptions, so valid host plan files are still denied. Should we resolve the real path before checking host plan-file exemptions now? (`.bkit/core/hooks/gateguard-engine.js:289`, `prepareAdvice`)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 6 (goal: stop host plan files from being denied): resolving via the real path ensures host plan files stay exempt outside git repositories
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q7 — Task 28 C2-8 [.bkit/core/hooks/shell-lex.js:551]:** Challenge round 2 stayed stuck at 7->7 in-goal findings. An off-by-one search for a closing bracket drops POSIX negated bracket classes that begin with a literal closing bracket, allowing private-key shell reads and uploads to bypass the hard-deny key guard. Should we fix the closing-bracket search offset now? (`.bkit/core/hooks/shell-lex.js:551`, `advanceGlob`)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: a security bypass lets POSIX negated bracket classes evade the hard-deny private-key guard
Default if unanswered: the run waits for you; taken as B when nobody can be asked

Owner (2026-12-27):
> Q202 B, Q203 B, Q204 B, Q205 B, Q206 B, Q207 B, Q208 B
