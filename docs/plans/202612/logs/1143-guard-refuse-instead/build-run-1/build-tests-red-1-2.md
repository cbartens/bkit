Enforced: true
Red: 22
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 2

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › a linked worktree whose FID holds a workflow lock is workflow context" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js' |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › a live lock whose FID has no worktree makes the main checkout workflow context" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js' |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › any manage active marker makes every checkout a managed run" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js' |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › an unreadable manage active marker counts as a managed run" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js' |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › a path segment that is not a canonical FID slug yields no FID" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js' |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js' |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › a failed context lookup falls back to chat in a feature worktree" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js' |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hold-once › an identical retry in the same session is allowed and marked retried" | red | failure: expected undefined to be false // Object.is equality |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hold-once › a different command or another session is refused again" | red | failure: expected undefined to be false // Object.is equality |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "redactCommand › replaces tokens, KEY=value values and URL credentials" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-retry.js' |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › a retry from a linked worktree appends one 0600 line under the git common dir" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js' |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › an active manage run gets the line in its inbox.jsonl" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js' |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › a failed write leaves the retry running" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js' |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › an unusable hold-once store lets the call run and records store-error" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js' |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › two processes appending at once never interleave lines" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js' |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › a refusal and its retry change no tracked file" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js' |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hard tier › a --force-with-lease push is refused on every call" | red | failure: expected [ { …(4) }, { …(4) }, { …(4) } ] to deeply equal [ { …(4) }, { …(4) }, { …(4) } ] |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hard tier › a --force-if-includes push is refused on every call" | red | failure: expected [ { …(4) }, { …(4) } ] to deeply equal [ { …(4) }, { …(4) } ] |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused" | red | failure: expected [ { …(4) }, { …(4) }, { …(4) }, …(1) ] to deeply equal [ { …(4) }, { …(4) }, { …(4) }, …(1) ] |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hard tier › sudo and doas are refused" | red | failure: expected [ { command: 'sudo ls', …(3) }, …(1) ] to deeply equal [ { command: 'sudo ls', …(3) }, …(1) ] |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hard tier › publish, gh repo delete, text ceiling raise and manage end are refused" | red | failure: expected [ …(4) ] to deeply equal [ …(4) ] |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hard tier › root deletes and root chmod are refused" | red | failure: expected [ { command: 'rm -rf /', …(3) }, …(3) ] to deeply equal [ { command: 'rm -rf /', …(3) }, …(3) ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (13 tests | 13 failed) 1054ms
   × context › a linked worktree whose FID holds a workflow lock is workflow context 80ms
   × context › a live lock whose FID has no worktree makes the main checkout workflow context 74ms
   × context › any manage active marker makes every checkout a managed run 119ms
   × context › an unreadable manage active marker counts as a managed run 71ms
   × context › a path segment that is not a canonical FID slug yields no FID 91ms
   × context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs 116ms
   × context › a failed context lookup falls back to chat in a feature worktree 70ms
   × retry log › a retry from a linked worktree appends one 0600 line under the git common dir 69ms
   × retry log › an active manage run gets the line in its inbox.jsonl 71ms
   × retry log › a failed write leaves the retry running 70ms
   × retry log › an unusable hold-once store lets the call run and records store-error 70ms
   × retry log › two processes appending at once never interleave lines 68ms
   × retry log › a refusal and its retry change no tracked file 86ms

⎯⎯⎯⎯⎯⎯ Failed Tests 13 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > context › a linked worktree whose FID holds a workflow lock is workflow context
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:38
     24|
     25| function scriptFor(files: string[], names: string[]): string {
     26|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     27|   return [
     28|     "(function () {",
 ❯ scriptFor .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:24
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:42:5
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:143:28

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/13]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > context › a live lock whose FID has no worktree makes the main checkout workflow context
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:38
     24|
     25| function scriptFor(files: string[], names: string[]): string {
     26|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     27|   return [
     28|     "(function () {",
 ❯ scriptFor .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:24
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:42:5
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:153:28

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/13]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > context › any manage active marker makes every checkout a managed run
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:38
     24|
     25| function scriptFor(files: string[], names: string[]): string {
     26|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     27|   return [
     28|     "(function () {",
 ❯ scriptFor .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:24
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:42:5
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:161:28

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/13]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > context › an unreadable manage active marker counts as a managed run
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:38
     24|
     25| function scriptFor(files: string[], names: string[]): string {
     26|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     27|   return [
     28|     "(function () {",
 ❯ scriptFor .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:24
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:42:5
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:169:28

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/13]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > context › a path segment that is not a canonical FID slug yields no FID
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:38
     24|
     25| function scriptFor(files: string[], names: string[]): string {
     26|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     27|   return [
     28|     "(function () {",
 ❯ scriptFor .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:24
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:42:5
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:175:28

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/13]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:38
     24|
     25| function scriptFor(files: string[], names: string[]): string {
     26|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     27|   return [
     28|     "(function () {",
 ❯ scriptFor .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:24
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:42:5
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:187:28

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/13]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > context › a failed context lookup falls back to chat in a feature worktree
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:38
     24|
     25| function scriptFor(files: string[], names: string[]): string {
     26|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     27|   return [
     28|     "(function () {",
 ❯ scriptFor .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:24
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:42:5
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:196:28

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/13]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > retry log › a retry from a linked worktree appends one 0600 line under the git common dir
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:38
     24|
     25| function scriptFor(files: string[], names: string[]): string {
     26|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     27|   return [
     28|     "(function () {",
 ❯ scriptFor .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:24
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:42:5
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:229:17

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/13]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > retry log › an active manage run gets the line in its inbox.jsonl
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:38
     24|
     25| function scriptFor(files: string[], names: string[]): string {
     26|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     27|   return [
     28|     "(function () {",
 ❯ scriptFor .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:24
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:42:5
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:250:17

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/13]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > retry log › a failed write leaves the retry running
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:38
     24|
     25| function scriptFor(files: string[], names: string[]): string {
     26|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     27|   return [
     28|     "(function () {",
 ❯ scriptFor .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:24
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:42:5
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:262:17

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/13]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > retry log › an unusable hold-once store lets the call run and records store-error
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:38
     24|
     25| function scriptFor(files: string[], names: string[]): string {
     26|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     27|   return [
     28|     "(function () {",
 ❯ scriptFor .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:24
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:42:5
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:275:17

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/13]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > retry log › two processes appending at once never interleave lines
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:38
     24|
     25| function scriptFor(files: string[], names: string[]): string {
     26|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     27|   return [
     28|     "(function () {",
 ❯ scriptFor .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:24
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:42:5
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:284:17

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/13]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > retry log › a refusal and its retry change no tracked file
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-context.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:38
     24|
     25| function scriptFor(files: string[], names: string[]): string {
     26|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     27|   return [
     28|     "(function () {",
 ❯ scriptFor .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:26:24
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:42:5
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:329:17

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/13]⎯


 Test Files  1 failed (1)
      Tests  13 failed (13)
   Start at  19:48:57
   Duration  1.14s (tests 98%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-GpqRjA/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (9 tests | 9 failed) 18ms
   × hold-once › an identical retry in the same session is allowed and marked retried 5ms
   × hold-once › a different command or another session is refused again 2ms
   × redactCommand › replaces tokens, KEY=value values and URL credentials 1ms
   × hard tier › a --force-with-lease push is refused on every call 4ms
   × hard tier › a --force-if-includes push is refused on every call 2ms
   × hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused 1ms
   × hard tier › sudo and doas are refused 1ms
   × hard tier › publish, gh repo delete, text ceiling raise and manage end are refused 1ms
   × hard tier › root deletes and root chmod are refused 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 9 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > hold-once › an identical retry in the same session is allowed and marked retried
AssertionError: expected undefined to be false // Object.is equality

- Expected:
false

+ Received:
undefined

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:126:25
    124|   expect(first.decision.decision).toBe("deny");
    125|   expect(first.delivered).toBe(true);
    126|   expect(first.retried).toBe(false);
       |                         ^
    127|   expect(first.storeError).toBe(false);
    128|   const second = adviseOnceDelivery("guardrails", "session-a", command…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/9]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > hold-once › a different command or another session is refused again
AssertionError: expected undefined to be false // Object.is equality

- Expected:
false

+ Received:
undefined

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:143:36
    141|   const differentCommand = adviseOnceDelivery("guardrails", "session-a…
    142|   expect(differentCommand.decision.decision).toBe("deny");
    143|   expect(differentCommand.retried).toBe(false);
       |                                    ^
    144|   const otherSession = adviseOnceDelivery("guardrails", "session-b", c…
    145|   expect(otherSession.decision.decision).toBe("deny");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/9]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > redactCommand › replaces tokens, KEY=value values and URL credentials
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/hooks/guardrails-retry.js'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:88:38
     86| /** Runs the named hook parts as one script and returns the named top-…
     87| function loadParts(files: string[], names: string[]): Record<string, a…
     88|   const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f),…
       |                                      ^
     89|   const script = [
     90|     "(function () {",
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:88:24
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:150:29

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/9]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > hard tier › a --force-with-lease push is refused on every call
AssertionError: expected [ { …(4) }, { …(4) }, { …(4) } ] to deeply equal [ { …(4) }, { …(4) }, { …(4) } ]

- Expected
+ Received

  [
    {
      "command": "git push --force-with-lease origin feat/x",
-     "id": "force-push",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": "ask",
    },
    {
      "command": "git push --force-with-lease=feat/x origin feat/x",
-     "id": "force-push",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": "ask",
    },
    {
      "command": "git -C sub push origin feat/x --force-with-lease",
-     "id": "force-push",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": "ask",
    },
  ]

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:184:18
    182| it("hard tier › a --force-with-lease push is refused on every call", (…
    183|   const { actual, expected } = hardRows("forceWithLease");
    184|   expect(actual).toEqual(expected);
       |                  ^
    185| });
    186|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/9]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > hard tier › a --force-if-includes push is refused on every call
AssertionError: expected [ { …(4) }, { …(4) } ] to deeply equal [ { …(4) }, { …(4) } ]

- Expected
+ Received

  [
    {
      "command": "git push --force-if-includes origin feat/x",
-     "id": "force-push",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": "ask",
    },
    {
      "command": "git push --force-with-lease --force-if-includes origin feat/x",
-     "id": "force-push",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": "ask",
    },
  ]

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:189:18
    187| it("hard tier › a --force-if-includes push is refused on every call", …
    188|   const { actual, expected } = hardRows("forceIfIncludes");
    189|   expect(actual).toEqual(expected);
       |                  ^
    190| });
    191|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/9]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused
AssertionError: expected [ { …(4) }, { …(4) }, { …(4) }, …(1) ] to deeply equal [ { …(4) }, { …(4) }, { …(4) }, …(1) ]

- Expected
+ Received

  [
    {
      "command": "HUSKY=0 git commit -m x",
-     "id": "no-verify",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": undefined,
    },
    {
      "command": "git -c core.hooksPath=/dev/null commit -m x",
-     "id": "no-verify",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": undefined,
    },
    {
      "command": "git commit --no-verify -m x",
-     "id": "no-verify",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": "ask",
    },
    {
      "command": "git commit -n -m x",
-     "id": "no-verify",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": "ask",
    },
  ]

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:194:18
    192| it("hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are…
    193|   const { actual, expected } = hardRows("noVerify");
    194|   expect(actual).toEqual(expected);
       |                  ^
    195| });
    196|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/9]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > hard tier › sudo and doas are refused
AssertionError: expected [ { command: 'sudo ls', …(3) }, …(1) ] to deeply equal [ { command: 'sudo ls', …(3) }, …(1) ]

- Expected
+ Received

  [
    {
      "command": "sudo ls",
-     "id": "privileged",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": "ask",
    },
    {
      "command": "doas ls",
-     "id": "privileged",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": "ask",
    },
  ]

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:199:18
    197| it("hard tier › sudo and doas are refused", () => {
    198|   const { actual, expected } = hardRows("privileged");
    199|   expect(actual).toEqual(expected);
       |                  ^
    200| });
    201|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/9]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > hard tier › publish, gh repo delete, text ceiling raise and manage end are refused
AssertionError: expected [ …(4) ] to deeply equal [ …(4) ]

- Expected
+ Received

  [
    {
      "command": "npm publish",
-     "id": "package-publish",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": "ask",
    },
    {
      "command": "gh repo delete owner/repo --yes",
-     "id": "gh-repo-delete",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": "ask",
    },
    {
      "command": "pnpm bkit:text:ceiling raise",
-     "id": "text-ceiling-raise",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": undefined,
    },
    {
      "command": "bkit manage end",
-     "id": "manage-end",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": undefined,
    },
  ]

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:204:18
    202| it("hard tier › publish, gh repo delete, text ceiling raise and manage…
    203|   const { actual, expected } = hardRows("publishAndAdmin");
    204|   expect(actual).toEqual(expected);
       |                  ^
    205| });
    206|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/9]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > hard tier › root deletes and root chmod are refused
AssertionError: expected [ { command: 'rm -rf /', …(3) }, …(3) ] to deeply equal [ { command: 'rm -rf /', …(3) }, …(3) ]

- Expected
+ Received

  [
    {
      "command": "rm -rf /",
-     "id": "root-delete",
-     "table": "hard",
+     "id": undefined,
+     "table": undefined,
      "tier": "deny",
    },
    {
      "command": "rm -rf ~",
-     "id": "root-delete",
-     "table": "hard",
+     "id": undefined,
+     "table": undefined,
      "tier": "deny",
    },
    {
      "command": "rm -rf $HOME",
-     "id": "root-delete",
-     "table": "hard",
+     "id": undefined,
+     "table": undefined,
      "tier": "deny",
    },
    {
      "command": "chmod -R 777 /",
-     "id": "root-chmod",
-     "table": "hard",
+     "id": undefined,
+     "table": undefined,
      "tier": "deny",
    },
  ]

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:209:18
    207| it("hard tier › root deletes and root chmod are refused", () => {
    208|   const { actual, expected } = hardRows("root");
    209|   expect(actual).toEqual(expected);
       |                  ^
    210| });
    211|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/9]⎯


 Test Files  1 failed (1)
      Tests  9 failed (9)
   Start at  19:48:58
   Duration  116ms (setup 46%, tests 41%, transform 7%, import 3%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-k8xTYm/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
