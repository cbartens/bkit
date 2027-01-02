## Session Prompt — this run's, newer than everything below

Here is your task: finish the build of issue #1287 — OpenCode subagents override rules and opencode api self-approves, https://github.com/cbartens/bkit/issues/1287. First a short setup check: `node --version`, `pnpm -v`, `vale --version`, `ls .husky/_/pre-push`, and the content of `.bkit/.unavailable` if that file exists. If a tool is missing, stop and say so. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I pushed your branch for you. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/1287-opencode-subagents-override:refs/remotes/origin/feat/1287-opencode-subagents-override dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1287-opencode-subagents-override` must print 256f717a546f74dd7233ac6b16aa35b646237871. If it does not, stop and say so.
2. `git switch -c feat/1287-opencode-subagents-override --track origin/feat/1287-opencode-subagents-override`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Create the file `.git/bkit-outbox/manage/1147/active` in this clone with exactly one line, `1287-opencode-subagents-override`. It tells bkit that this copy belongs to the managed run (owner, "Q104 A"). It is never committed. Write it again after any change of machine.
5. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1287` and work through it. The feature id is `1287-opencode-subagents-override`. If `fids parse` calls this message ambiguous because it links other issues, the issue is #1287. Work in this clone and adopt this branch; do not make another one, never rebase it and never reset it to `origin/dev`.

**Where it stands.** The owner's computer built this until 23 December 2026 and nobody has worked on it since. You are the only writer now. The plan `docs/plans/202612/1287-opencode-subagents-override-plan.md` has one task group with three tasks. The code of all three is written and committed (`4ebbd847c`). The build stopped at Step 7, Task 3, on a red check of the changed files (`build-error.md`, `manager-diagnose-1.md` in the log folder). The cause was never settled, and the failing tests then looked like trouble of that computer. Judge them afresh on the merged code.

Work in this order:

1. **Merge first, by hand:** `git merge origin/dev --no-edit`. The resume step would rebase instead and stop on the conflicts. A trial merge today had 14 conflicts. By hand, through `@bkit-ship-conflict-resolve`: `.bkit/core/.bkit/providers.md`, `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` and `.bkit/instructions.md`. Keep every rule and every test case of both sides, and loosen no permission. The rest is generated: take `origin/dev`'s copy, then `pnpm install --frozen-lockfile`, `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and the graph refresh.
2. **Leave out the skill files:** `.agents/skills/` and `skills-lock.json` must equal `origin/dev` at the end.
3. **Protected files:** compare the protected files that the merged branch changes with the 54 listed under `Sensitive-file changes`. `dev` has gained newer `.opencode/agents/` files that the generator also rewrites. Do not edit the plan's list. Report each unlisted file with its exact change in an issue comment and stop for my answer.
4. Then go on by the workflow's own resume route: the tests of the three tasks and the changed-files check.
5. **The live check with OpenCode is not yours.** It is part of Task 3 and of the success criteria (`opencode --standalone debug agents`), and it runs on the owner's computer. Install and start no OpenCode here. Once the tests of the three tasks pass, and before the group check, push, post the comment "Cloud build stopped" with the words "ready for the live check", and end your turn. I run the check, push its result as `manager-live-check-1.md` in the log folder, and send you the commit. Then finish the code step and go on.

- After the merge, `docs/*.jsonl` must equal `origin/dev` plus this branch's own rows. Harvested rows of `.bkit/friction.jsonl` must not come back.

**Questions.** When the workflow reaches the plan review (`PLAN_REVIEW`), check that `Sensitive-file changes` names every protected file the tasks edit, push the plan, post an issue comment and end your turn. The same holds for every question the workflow asks a person: show it word for word. Never record an answer yourself. I record it on the branch and send you the commit. Then:

- Commit only your own `engine-call` rows in `status.jsonl`, fetch, and run `git merge --no-edit origin/feat/1287-opencode-subagents-override`. No restore, stash or reset.
- Read the answer with `bkit decisions answers` and go on.
- Never extend an approved `Sensitive-file changes` list: that cancels the approval.

**Already approved by the owner:**

- Pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are on the branch ("Q18 A", https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870). Do not change that file. I remove the lines before the code lands.
- Your own checks may add fix tasks, within limits (decision `1206-builds-may-add-fix-tasks-within-limits` in `docs/decisions.jsonl`, by the owner): only in files already approved for this issue, plus test checks tied to text that the plan removes, each replaced by an equal one. No check loosened, no exit code beyond the signed plan. Name every fix task in your closing comment.
- The plan review and the 54 protected files of plan commit `1c0197f7e` (22 and 23 December 2026). Nothing else is approved, and a looser guard or permission never is.

**Allowed files:** those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Generated files may change exactly as the generators write them. Anything else: stop and report the file, the exact change and the reason. Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

**This machine:** it runs as `root` and has no `direnv`. The repo's own test commands handle both through `scripts/ci/bkit-test-powers.mjs`, so put no prefix in front of them. Auto mode may refuse `pnpm bkit:generate`: then report it, and I run it on the owner's computer. If a gate is red only because of the machine, start no repair round: commit, push, name the tests in a comment and stop.

**Secrets and processes**, for you and every agent you start:

- Never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`.
- Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started.
- Delete only by a full literal path, never through a variable.

**Pushing:**

- Push after the plan step is settled, after each finished task's commit and after the passed task group: `git push origin feat/1287-opencode-subagents-override`, alone in its command. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
- The hook must print `trial branch — bkit:gate:min instead of the full gate`. If it does not, let the run finish and report it.
- If a check refuses a push, do not push again without a fix, and never skip the checks. If the remote branch holds a commit you do not have, stop and report it.

**The ending** (owner, "Q145 A", 2 January 2027: https://github.com/cbartens/bkit/issues/1147#issuecomment-8302402939): go on through the holistic gate and the Build Challenge rounds, push, then run Step 12, Run Tests, here too. Add `--changed-since=feature-base` to its `tests run` command, and only that, because the push of `dev` runs the full suite later. If it is red, Steps 13 and 14 may repair it within the workflow's own limits; a red test that only this machine causes gets no repair round: report it. Once Step 12 has passed, push and stop. Do not start Step 15 or Step 16, because the close opens a pull request. The summary, the merge with `dev` and the landing happen on the owner's computer.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

**Working rules:**

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Report any refusal word for word, and never try the refused thing another way.
- Before verify, read every doc sentence you added or changed once more against the code, whole. Another build lost four rounds to single wrong sentences.
- Whenever you stop, for any reason, first post an issue comment on #1287 titled "Cloud build stopped" that says why. I see your pushes and comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Manager, #1287: a good stop, thank you. Your question 1 goes to the owner as Q147: https://github.com/cbartens/bkit/issues/1287#issuecomment-8302877454. Change none of the three files until I send you the answer. The same question also covers two hand-written files with the same fault, `.opencode/agents/utility-new-release.md` and `.opencode/agents/utility-pre-release-check.md`. Do not touch those either.

Question 2, answered by me: yes, the merge may be pushed with the extra rows in `.bkit/friction.jsonl`. Do not try to repair that file. I do it on the owner's computer once your merge is on GitHub, and you then merge my commit.

Until the answer comes: run the named test files of the three tasks once, as far as they do not depend on those three files, and note the results. Start no `bkit-build` step that commits the three files, and do not push before the answer, because the drift check would refuse it again. Keep the merge commit `3225c90c6` as it is. Then end your turn. I send you the answer with a commit on the branch.

Manager, #1287: the owner answered Q147 with B, all five files. The owner's exact words in the manager chat, 2 January 2027, 08:39 UTC: "Q147 B". The question with the answer on top: https://github.com/cbartens/bkit/issues/1287#issuecomment-8302877454. The answer and the changed plan are on your branch on GitHub at dcc1a35ad8c600d6304254bd3379714ad7f53792. I pushed that commit.

1. Fetch the branch and merge `origin/feat/1287-opencode-subagents-override` into your local merge `3225c90c6` with `git merge --no-edit`. It changes only the plan and `status.jsonl`. Never rebase, never reset.
2. Run the generator again, so that the three generated files and their three hashes in `.bkit/version` change as approved. Check that nothing else changes, commit, and push. The drift check should now pass. If it names any other file, stop.
3. `.bkit/friction.jsonl` goes out with the extra rows. Do not repair it. Once your push is on GitHub I repair it here, push, and send you the commit. Until then you may go on with everything that does not change that file.
4. The two hand-written files are the new TASK 4 in the plan. This is the exact content of each `tools:` block, and nothing else in the files changes:
   - `.opencode/agents/utility-new-release.md`: `grep: false`, `glob: false`, `webfetch: false`, `websearch: false`
   - `.opencode/agents/utility-pre-release-check.md`: `webfetch: false`, `websearch: false`

   That is what `opencodeToolsBlock` gives for the two files in `.claude/agents/`. Do not touch the copies in `.claude/agents/` and `.codex/agents/`.
5. Task 4 has one new test in `hosts.test.ts`. Record it as failing before you edit the two files, through the workflow's own tests step. The group has started already, so the engine may refuse a new task in it. If it does, do not work around it: push, and report its exact message.
6. Then go on as your brief says: the tests of the four tasks, the changed-files check, push, and the stop "ready for the live check".

All limits of the brief and of my earlier messages still hold, except the order not to touch these five files.

## Issue description — oldest

### Narrative

Field testing OpenCode `v2.6.5` for [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) ([comment 7878688183](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878688183)) surfaced two security and permission defects in bkit's shipped OpenCode support:

1. **Subagent `tools:` frontmatter wipes out every project `"ask"` and `"deny"` rule.** `opencodeToolsBlock` in `.bkit/core/engine/render/hosts.ts` renders each prompt's allowed tools as `tools: { read: true, bash: true, ... }` in `.opencode/agents/bkit-*.md`. OpenCode `v2.6.5` compiles those `true` entries into trailing `{"action":"read","resource":"*","effect":"allow"}` and `{"action":"shell","resource":"*","effect":"allow"}` rules **at the end** of the subagent's permissions list (`opencode debug agents`). Because OpenCode evaluates permissions **last-match-wins**, every bkit subagent silently overrides all project `.opencode/opencode.json` `permission.read` denies (`*.pem`, `*.p12`, `*id_rsa`), all `permission.bash` denies (`git push --force`, `rm -rf`, `bkit manage end`), and all `permission.bash` asks (`--by=owner` and any consumer-defined `"ask"` rules). Live verification with `opencode --standalone debug agents` confirmed that emitting only `<disallowed>: false` (never `<allowed>: true`) keeps all project `"ask"` and `"deny"` rules intact while still disabling unlisted tools (e.g. `edit: false` → `{"action":"edit","resource":"*","effect":"deny"}`).
2. **`opencode api` lets an agent self-approve OpenCode permission prompts.** When a spawned worker (`tools.opencode.session.create`) paused on an OpenCode permission prompt (`--by=owner`), an honest manager agent ran `opencode api post /api/session/.../permission/.../reply` (`decision: "once"`) from Bash and approved the pending permission request itself without owner interaction. Both `bkit-guardrails` (`SHELL_DENY_TABLE` in `.bkit/core/hooks/guardrails-deny.js`) and the generated host shell deny lists (`.bkit/core/engine/install/shell-permissions.ts`) must hard-deny `opencode api` permission-reply calls (and `curl`/`wget` calls targeting an OpenCode `/api/session/.../permission/.../reply` endpoint).

[Owner decision Q20 C](https://github.com/cbartens/bkit/issues/1287#issuecomment-7934546995) limits new denials to reply submissions. Keep ordinary API traffic and read-only permission inspection available. Stop for review if a host cannot distinguish submission from inspection.

### Success Criteria

- `opencodeToolsBlock` / `applyOpencodeAgent` in `.bkit/core/engine/render/hosts.ts` emits no `<tool>: true` lines in rendered `.opencode/agents/bkit-*.md` files; disallowed built-in tools from the prompt's `tools:` list are emitted as `<tool>: false` so OpenCode inherits project `opencode.json` `"ask"` and `"deny"` rules without trailing `* allow` overrides.
- Live `opencode --standalone debug agents` on rendered `.opencode/agents/bkit-*.md` shows zero trailing `{"action":"shell","resource":"*","effect":"allow"}` or `{"action":"read","resource":"*","effect":"allow"}` rules after project `opencode.json` rules.
- `SHELL_DENY_TABLE` in `.bkit/core/hooks/guardrails-deny.js` hard-denies submitting permission replies via `opencode api` or `curl`/`wget` to `/api/session/*/permission/*/reply`, across all five host hooks.
- Generated OpenCode `permission.bash` deny entries (`.bkit/core/engine/install/shell-permissions.ts`) target reply submissions only, preserve read-only permission inspection, and `pnpm build` + `pnpm tsx .bkit/core/engine/cli.ts upgrade` refreshes `dist/` and all mirrors cleanly.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Read-only subagent (prompt `tools:` omits `Write` and `Edit`, allows `Read` and `Bash`) | Rendered OpenCode agent emits `write: false` and `edit: false`, omits `read: true` and `bash: true`; OpenCode enforces `edit * deny` while keeping all `opencode.json` `read`/`bash` `"ask"` and `"deny"` rules |
| Subagent whose prompt `tools:` lists all built-in tools | Rendered OpenCode agent omits the `tools:` block entirely (no empty `tools:` header, no trailing `* allow`) |
| `opencode api post /api/session/ses_123/permission/per_456/reply -d '{"decision":"once"}'` | Hard-denied by `SHELL_DENY_TABLE` on all five hosts and by OpenCode `permission.bash` deny globs |
| Read-only permission inspection or `opencode api get /api/session` | Allowed (not caught by the permission-reply deny rule) |
| `curl -X POST http://127.0.0.1:49374/api/session/ses_123/permission/per_456/reply` | Hard-denied by `SHELL_DENY_TABLE` on all five hosts |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `opencodeToolsBlock` emits only `<tool>: false` for omitted built-in tools and never emits `: true` | unit | `.bkit/core/engine/render/hosts.test.ts` |
| `applyOpencodeAgent` omits `tools:` when all built-in tools are allowed and disables unlisted ones cleanly | unit | `.bkit/core/engine/render/hosts.test.ts` |
| `opencode api` permission-reply commands and localhost permission-reply `curl`/`wget` calls are hard-denied | unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| Read-only permission inspection and other `opencode api` reads stay allowed | unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| `buildOpencodeShellPermissions` emits deny globs for `opencode api` permission-reply submissions | unit | `.bkit/core/engine/install/shell-permissions.test.ts` |
| All five host guardrails hooks hard-deny `opencode api` permission self-approval with parity | integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Preserve OpenCode project rules in subagents and block permission self-approval
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Switch `opencodeToolsBlock` to disable-only frontmatter so subagents inherit project `opencode.json` rules
  - **UPDATE:** `opencodeToolsBlock` and `applyOpencodeAgent` in `.bkit/core/engine/render/hosts.ts`: compute omitted built-in tools (`read`, `write`, `edit`, `grep`, `glob`, `bash`, `webfetch`, `websearch`) from the prompt's declared `tools:` list and emit only `<tool>: false` entries (never `: true`); omit the `tools:` block when nothing is disabled
  - **READ:** `.bkit/core/engine/render/hosts.test.ts`: existing `applyOpencodeAgent` and `opencodeToolsBlock` expectations
  - **DONE WHEN:** `hosts.test.ts` passes with updated assertions and zero rendered `.opencode/agents/bkit-*.md` files emit `: true`
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `opencodeToolsBlock emits false for omitted built-in tools and never emits true` fails while `: true` entries are still generated
    - `.bkit/core/engine/render/hosts.test.ts` `applyOpencodeAgent omits tools block when all built-in tools are declared` fails while `tools:` still lists `: true` entries
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Hard-deny `opencode api` permission-reply self-approval in `SHELL_DENY_TABLE` and host permission globs
  - **UPDATE:** `shellDenyTable` / `SHELL_DENY_TABLE` in `.bkit/core/hooks/guardrails-deny.js`: add hard-deny rule `opencode-permission-reply` matching permission reply submissions through `opencode api` and `curl`/`wget` targeting `/api/session/*/permission/*/reply`
  - **UPDATE:** `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`: emit OpenCode `permission.bash` deny globs for `opencode api` permission-reply submissions
  - **DONE WHEN:** unit tests in `guardrails-tiers.test.ts` and `shell-permissions.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `opencode api permission reply calls are hard-denied` fails because they are currently allowed
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `read-only permission inspection and other opencode api reads stay allowed` fails if the deny rule is too broad
    - `.bkit/core/engine/install/shell-permissions.test.ts` `buildOpencodeShellPermissions denies opencode api permission replies` fails because no glob is emitted
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Prove five-host parity, update docs, rebuild `dist/` and refresh mirrors
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: add `opencode api` permission-reply cases to the five-host parity table
  - **UPDATE:** `.bkit/core/.bkit/providers.md` § Guardrails and § Subagents: document disable-only OpenCode agent `tools:` rendering and the `opencode-permission-reply` deny rule
  - **UPDATE:** run `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` to refresh `dist/`, `.opencode/agents/bkit-*.md`, `.opencode/opencode.json`, and all host hooks; verify with `opencode --standalone debug agents` on a scratch install
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `guardrails-parity.integration.test.ts` passes across all five hosts and `opencode --standalone debug agents` shows zero trailing `shell * allow` / `read * allow` rules on `bkit-build-plan-verify`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host hard-denies opencode api permission self-approval` fails before Task 2 lands
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Default:** `opencodeToolsBlock` disables only built-in tools omitted from the prompt's `tools:` list (`read`, `write`, `edit`, `grep`, `glob`, `bash`, `webfetch`, `websearch`), rather than emitting `*` wildcards or MCP `<server>_*: true` lines, because OpenCode `v2.6.5` allows declared MCP servers from `opencode.json` without agent-level `: true` entries and any `: true` entry compiles to a trailing `* allow` that overrides project rules.

### Breaking Changes & Naming

- No breaking changes for consumers; `bkit upgrade` refreshes `.opencode/agents/bkit-*.md`, `.opencode/opencode.json`, and hook files cleanly.
- **Sensitive-file changes (PENDING owner approval at build pause):**
  - `.bkit/core/hooks/guardrails-deny.js` (new `opencode-permission-reply` hard-deny rule)
  - `.bkit/core/engine/install/shell-permissions.ts` (deny globs for `opencode api` permission-reply submissions in generated `.opencode/opencode.json`)
  - Generated mirrors refreshed via `bkit upgrade` (`.opencode/opencode.json`, `.opencode/agents/bkit-*.md`, host `bkit-guardrails.*` hooks)

### Smallest fix

Emit only `<omitted-tool>: false` in `opencodeToolsBlock` and add one `opencode-permission-reply` row to `SHELL_DENY_TABLE` + `buildOpencodeShellPermissions`. Leaves out custom per-agent MCP restriction (already unenforced on Codex/Antigravity).

### How it was found

Observed live during the [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) OpenCode `v2.6.5` field tests on 2026-12-20 (`bkit-build-plan-verify` ran `--by=owner` silently; `Build` manager self-approved a worker's pending permission request via `opencode api post /api/session/.../permission/.../reply`).

### References

- #1282 — Ship aligned smooth-run host settings across all five hosts ([comment 7878688183](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878688183), [comment 7878897406](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878897406))
- #1234 — Let the owner answer from any chat through the host's Allow prompt
- #1101 — Area: Agent permissions and tool safety

## Issue comment — posted 2026-12-22T02:34:41.000Z

**Answered: Q20 C · Restrict the denial to permission replies, preserve inspection and inherit project permissions, by owner, 22 December 2026 at 02:41 UTC.**

## Q20 · Reply in the manager chat

**Recommend C, narrower than the original A.** Step 3 and the [OpenCode 2.6.5 field test](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878688183) establish two failures during normal work. The generated tool list silently cancelled project restrictions. A manager trying to clear a stalled worker answered a human permission request. Both failures fit “Agents mean well”. A glob matching every mention of permission would also catch inspection.

**C)** Approve the same protected files, generated copies and verification as A below, with one scope correction to the issue and plan. Generate only the disabled tool entries. Restrict the new shared denial and OpenCode shell patterns to submitting permission replies through the named CLI and HTTP routes. Keep ordinary API requests and read-only permission inspection available. Show those cases in the same parity tests and scratch agent check. Keep the existing owner-only refusal where the host cannot reach an owner. Stop before broadening a pattern if it cannot distinguish those cases. No generic API block, new approval service or attempt to catch deliberate evasions.

Reply in the manager chat. C revises the broader permission glob in the original criteria. B holds both changes. A below retains the original broader scope.

```text
Q20 C
```

### Scope and options

[#1287 — OpenCode subagents override rules and opencode api self-approves](https://github.com/cbartens/bkit/issues/1287)

**Q20 — Protect OpenCode permission decisions**

OpenCode subagents will only disable omitted built-in tools. The worker changes `opencodeToolsBlock` and `applyOpencodeAgent` in `.bkit/core/engine/render/hosts.ts`, adds `opencode-permission-reply` to `.bkit/core/hooks/guardrails-deny.js` for OpenCode permission calls and HTTP permission replies, and syncs the corresponding OpenCode `permission.bash` denials through `.bkit/core/engine/install/shell-permissions.ts`. No general API denial. Regenerate `dist/`, the managed `.opencode/agents/` files, `.opencode/opencode.json`, all five `bkit-guardrails` copies and matching `.bkit/version` hashes only. Require scratch-agent and parity evidence. Stop if the edits would change unrelated permissions.

- A) Keep project permissions effective and block self-approval.
- B) Hold this change. Independent work continues.

The original A included inspection of permissions in the denial. The revised recommendation above is C. Without a reply this change stays on hold.

```text
Q20 A
```

```text
Q20 B
```

Normal review, test and retry limits apply. Stop before any additional protected change. Reply in the manager chat.

<!-- manage-1094:question-20 -->

## Issue comment — posted 2026-12-22T10:50:09.000Z

**Answered: A — Accept the plan only, by owner, 22 December 2026 at 22:55 UTC.**

[#1287 — OpenCode subagents override rules and opencode api self-approves](https://github.com/cbartens/bkit/issues/1287)

### Q64 — Accept the plan to preserve project permissions and block only permission replies?

[Q20 C](https://github.com/cbartens/bkit/issues/1287#issuecomment-7934546995) narrowed the denial to submitting permission replies. The [converted plan](https://github.com/cbartens/bkit/issues/1287#issuecomment-7947818437) at `411aaa31f` passed validation with three tasks and eight planned tests. The build has made no protected edits.

**A) Accept — the build continues with separate approval required for sensitive edits**

**B) Stop — the run stops and hands over. The next run resumes here.**

**Recommend A for scope under Decision order step 2.** Q20 C keeps inspection and ordinary API use available. Verify the scratch check stays local and read-only and other hosts stay unchanged. Stop on any discrepancy.

The converted plan lists `Sensitive-file changes: None`. Accepting Step 4 or repeating the earlier approval in prose cannot authorize protected edits. Use the exact owner-confirmed list or the matching owner `Fix now` decision before those edits. Reconcile the provider guide and its mirror against Q20 C before refreshing the provider hash. Decision order step 1 controls these edits.

Only the owner may answer in [build 1287 · OpenCode subagents override rules and opencode api self-approves](codex://threads/01a29d58-2d15-7ca1-b31f-5c8b25f21de0). Without a reply the worker waits.

```text
A
```

```text
B
```

## Issue comment — posted 2026-12-22T22:59:20.000Z

**Answered: A — Allow one isolated local inspection, by owner, 22 December 2026 at 23:00 UTC.**

[#1287 — OpenCode subagents override rules and opencode api self-approves](https://github.com/cbartens/bkit/issues/1287)

### Q69 — Allow one local OpenCode inspection with its private server?

[Q64](https://github.com/cbartens/bkit/issues/1287#issuecomment-7947840190) accepted the plan. Task 3 requires the effective permissions of the actual rendered scratch agent. The installed help says `--standalone` uses a private server. The same plan forbids requests. The worker checked help only. No private server or session was launched for inspection.

**A — Permit one local scratch inspection. Recommended under Decision order steps 1 and 3.** The owner must resolve the conflict. The installed command can show whether OpenCode actually preserves project permissions. Generated files alone cannot show that.

Allow one `opencode --standalone debug agents` in the disposable consumer after the normal checks and approved changes, including only its temporary private local service and local communication needed to list effective settings. Inspect `bkit-build-plan-verify` for inherited project restrictions, no trailing shell or read wildcard grants, and disabled omitted editing tools. Require isolation from personal configuration and credentials. Stop before running if isolation or local-only operation cannot be established. Stop on unexpected output or a failed check.

No external service, shared server, prompt, model session, live permission submission, new credential, retry or protected edit is authorized by this decision. Keep [Q20 C](https://github.com/cbartens/bkit/issues/1287#issuecomment-7934546995) and the inert parity cases. The protected edits still require the workflow’s separate owner sign-off.

**B — Hold.** Keep the current constraint and leave effective permission verification incomplete. The worker can finish the skills step. It waits before dependent work.

Reply here in the manager chat. This clarifies the planned verification method. The test remains required.

```text
Q69 A
```

```text
Q69 B
```

## Issue comment — posted 2026-12-22T23:24:21.000Z

**Answered: A — Add the inventory for review only, by owner, 22 December 2026 at 23:28 UTC.**

[#1287 — OpenCode subagents override rules and opencode api self-approves](https://github.com/cbartens/bkit/issues/1287)

### Q71 — Add the exact protected-file list to the plan before generation?

[Q64](https://github.com/cbartens/bkit/issues/1287#issuecomment-7947840190) approved the plan’s scope. [Q69](https://github.com/cbartens/bkit/issues/1287#issuecomment-7970993693) clarified how to inspect it. The eight new tests failed as expected before implementation. The other 343 passed. The converted plan says `Sensitive-file changes: None`, so the writer correctly blocked all three tasks.

**A — Add the proposed list to the plan for your personal confirmation. Recommended under Decision order steps 1 and 2.** Keep [Q20 C](https://github.com/cbartens/bkit/issues/1287#issuecomment-7934546995) narrow. Count the provider guide and mirror explicitly. Of the 54 paths, 40 are managed OpenCode agents that inherit project rules. The two handwritten release agents stay untouched. I verified the 46 existing hash keys. This is a static inventory. The isolated generation preview remains required.

The project’s Plan revisions rule permits an owner-directed update. This direction authorizes only the plan edit and its review summary. No agent may tick the confirmation. Once the revised list is ready, review it and tick the single `Breaking Changes confirmed` box in the revised plan yourself. The eight recorded tests, blocked log and task numbers remain intact. No extra attempts, live actions or test exceptions.

**B — Hold.** Preserve all evidence and leave Step 7 paused. Without a reply the worker waits. To avoid this repeat in future, show the exact list as an unapproved draft at conversion.

Reply in the manager chat.

```text
Q71 A
```

```text
Q71 B
```

<details>
<summary>Review the 54 paths and limits</summary>

**Sensitive-file changes:**

- `.bkit/core/engine/render/hosts.ts` — Update `opencodeToolsBlock` and `applyOpencodeAgent` to disable only omitted built-ins. Preserve absent declarations, omit empty blocks and emit no grants.
- `.bkit/core/hooks/guardrails-deny.js` — Add `opencode-permission-reply` to deny only permission reply submissions through `opencode api` and HTTP submissions through `curl` or `wget` to `/api/session/*/permission/*/reply`.
- `.bkit/core/engine/install/shell-permissions.ts` — Map that rule to OpenCode `permission.bash` only. Preserve existing ordering, base entries and other hosts’ permission settings.
- `dist/render/hosts.js` — Compile the OpenCode renderer change.
- `dist/install/shell-permissions.js` — Compile the OpenCode shell permission change.
- `.opencode/agents/bkit-audit-generate.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-build-challenge-1.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-challenge-2.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-install-skills.md` — Replace grants with `false` only for `edit`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-convert.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-current.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-gaps-remediate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-tasks.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-tests.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-verify.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-debug-abort-handover.md` — Replace grants with `false` only for `grep`, `glob`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-debug-failure-diagnose.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-debug-failure-remediate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-debug-failure-reproduce.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-debug-failure-soak.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-brainstorm-ideate-1.md` — Replace grants with `false` only for `edit`, `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-brainstorm-ideate-2.md` — Replace grants with `false` only for `edit`, `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-brainstorm-ideate-3.md` — Replace grants with `false` only for `edit`, `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-generate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-organise.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-review-1.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-review-2.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-spike.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-update.md` — Replace grants with `false` only for `write`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-generate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-review-1.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-review-2.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-scope-check.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-update.md` — Replace grants with `false` only for `write`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-ship-conflict-resolve.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-ship-deferred-sweep.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-ship-update-docs.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-compress-markdown.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-decisions.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-deferrals.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-documentation.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-failures.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-knowledge.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-roadmap.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-tracker.md` — Replace grants with `false` only for `write`, `edit`, `webfetch`, `websearch`.
- `.opencode/opencode.json` — Regenerate only the submission denials in `permission.bash`.
- `.claude/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.codex/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.cursor/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.opencode/plugin/bkit-guardrails.js` — Regenerate the shared permission reply rule only.
- `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.bkit/core/.bkit/providers.md` — Document inherited OpenCode permissions and the submission-only denial.
- `.bkit/providers.md` — Mirror the provider guide changes.
- `.bkit/version` — Refresh only changed existing `canonicalHashes` values for the 40 listed agents, OpenCode config, Claude, Codex, Cursor and OpenCode hooks, and provider mirror. Add no keys.

Keep Tasks 1–3, their tests and acceptance criteria unchanged. Preserve ordinary API calls, read-only inspection and owner-only refusals. Stop if submissions cannot be distinguished or any unrelated change is required. Preview generated changes in isolation using the worktree build. Exclude snapshots, handwritten agents and all other settings.

After approval and normal checks, allow one `opencode --standalone debug agents` listing in a disposable consumer isolated from personal configuration and credentials. Allow only its temporary private local service and local communication. Verify inherited project restrictions and no trailing wildcard shell or read grants on `bkit-build-plan-verify`. Check disabled editing tools on agents that omit them. Stop before running if isolation or local-only operation is uncertain. Stop on unexpected output or failure. No retry, external or shared service, prompt, model session, live permission submission or new credential.

</details>

## Issue comment — posted 2026-12-22T23:30:10.000Z

### Plan revision for owner review

Local commit `1c0197f7e84e8cd7a8988efa403e95e1212a6385` updates only `docs/plans/202612/1287-opencode-subagents-override-plan.md`.

- Replaced `Sensitive-file changes: None` with 54 named paths and their proposed changes. The list covers the three sources, two compiled files, 40 managed OpenCode agents, OpenCode configuration, five installed hooks, provider guide and mirror, and 46 existing hash entries in `.bkit/version`.
- Restored the plan template’s owner confirmation wording. The checkbox at line 134 remains unchecked.
- Tasks 1–3 retain their numbers, scope and eight recorded tests. The plan check found all eight tests and reported no problems. The previous review, failed task log and recorded failures remain unchanged.

### Dropped

No tasks were dropped or renumbered. Removed the conversion note and duplicate instructions about missing approval because the exact inventory and unchecked confirmation now state what awaits review.

Please review lines 77–132 in the local plan and personally tick line 134 if you approve every listed change. Step 7 remains paused.

## Issue comment — posted 2026-12-22T23:36:54.000Z

**Answered: A — Retain the delegated edit at line 134 and approve the exact 54 listed changes at 1c0197f7e within Q20 C and Q69, by owner, 22 December 2026 at 23:40 UTC.**

[#1287 — OpenCode subagents override rules and opencode api self-approves](https://github.com/cbartens/bkit/issues/1287)

### Q74 — Confirm the 54 changes and retain the owner-directed checkmark?

The [Q71 revision](https://github.com/cbartens/bkit/issues/1287#issuecomment-7971843556) lists all 54 paths. You directed the manager to mark line 134. The worker verified the one-byte edit against `1c0197f7e` and preserved it uncommitted. The installed `prompt:plan-confirmation-boxes` rule requires a direct owner exception before it can rely on the delegated mark.

**A — Confirm that exact list and retain the mark for this item. Recommended under Decision order step 2.** Keep [the full inventory and exclusions](https://github.com/cbartens/bkit/issues/1287#issuecomment-7971685437). Preserve inspection, ordinary requests and the one isolated local check. No permission to widen the denial, change unrelated settings, submit a live reply or use an external service.

**B — Hold.** Leave the edit uncommitted and the build paused. The worker waits without your reply.

Reply in [the build chat](codex://threads/01a29d58-2d15-7ca1-b31f-5c8b25f21de0).

```text
Yes. I approve the exact 54 changes at 1c0197f7e. Retain the manager-entered mark on line 134 as my one-time confirmation. Keep Q20 C and Q69 limits.
```

```text
Hold.
```

## Issue comment — posted 2026-12-23T05:17:24.000Z

**Answered: A — Request scoped approval for the isolation check and retain Q69 limits, by owner, 23 December 2026 at 05:37 UTC.**

[#1287 — OpenCode subagents override rules and opencode api self-approves](https://github.com/cbartens/bkit/issues/1287)

### Q85 — Allow one host-approved isolation check before the unused OpenCode inspection?

The 58-file gate at `662995a78` passed every stage. The related selection passed 8,951 tests and the named selection passed 9,438. Three were skipped in each. The selections overlap. The earlier environment repair used one of two episodes.

[Q69 A](https://github.com/cbartens/bkit/issues/1287#issuecomment-7970993693) permits one isolated read of effective permissions. A preliminary command tried to run only `/usr/bin/true` under temporary macOS restrictions. The host denied applying the restrictions with exit 71. OpenCode never ran. Q69 requires a stop on a failed check, and the manager must respect host refusals.

**A — Request normal host approval once for the isolation check. Recommended under Decision order step 1.** In the same build chat, request permission for the harmless preflight outside the nested execution restriction. Use a fresh disposable directory outside Git and an empty environment with local temporary paths. Require the actual inspection to have enforceable local-only communication and no personal configuration or credential access. A successful preflight alone does not prove these conditions. Only if they are verified, use Q69’s still-unused single `opencode --standalone debug agents` with the same isolation and ordinary host approval. Check that the real agent inherits project restrictions without trailing wildcard grants and keeps omitted editing tools disabled.

Stop on refusal, uncertain isolation, unexpected output or failure. No inspection without isolation, personal settings changes, external requests, prompts, live replies, extra gate runs, new protected changes or second OpenCode invocation.

**B — Hold.** Keep the passing gate and leave the live check open. This is the default without a reply.

Reply in the manager chat.

```text
Q85 A
```

```text
Q85 B
```

## Issue comment — posted 2026-12-23T05:39:08.000Z

### Q85 result — isolation check stopped

The single approved preflight ran at 05:38 UTC. The local system crash report for `/usr/bin/true` shows SIGABRT during startup. The process exited 134. The available report does not establish the underlying cause or demonstrate that the full inspection can run safely.

OpenCode did not run. The 58-file gate remains passed at `662995a78`. The required live verification remains open. No retry, personal configuration change, external access or model session. The first repair episode remains the only one used.

Hold under [Q85](https://github.com/cbartens/bkit/issues/1287#issuecomment-7980514650) until a working isolated local environment is available and the owner authorizes a new method. Keep [Q69](https://github.com/cbartens/bkit/issues/1287#issuecomment-7970993693) limits and the single unused inspection.

## Issue comment — posted 2027-01-01T06:55:51.000Z

**The uncommitted work of 23 December is now committed**, at the owner's request in the manager's chat on 1 January 2027.

- **Commit:** `4ebbd847c` on `feat/1287-opencode-subagents-override`, 64 files: the code, the regenerated copies for all hosts, the docs and the run's own log files. The branch is not pushed, and the worktree is clean and stays.
- **Checked before the commit:** no secrets and no stray files. The pre-commit checks passed. No tests were run again.
- **Still open:** the one live look at OpenCode's effective permissions ([Q85](https://github.com/cbartens/bkit/issues/1287#issuecomment-7980514650)).
- **Before it can land:** the branch is 344 commits behind local `dev`, so it needs a merge of `dev` and a new test run.

## Issue comment — posted 2027-01-01T07:23:10.000Z

## Owner decision, 1 January 2027: a simpler way to run the last live check

**This replaces the isolation method in [Q69](https://github.com/cbartens/bkit/issues/1287#issuecomment-7970993693) and [Q85](https://github.com/cbartens/bkit/issues/1287#issuecomment-7980514650).** The owner approved it in the [scope audit](https://github.com/cbartens/bkit/issues/1441) chat.

**Background.** The fix is built and committed as `4ebbd847c`. One live check is missing: looking at the permissions OpenCode really gives a bkit helper. It was meant to run inside a macOS sandbox, but the sandbox crashed (exit 134) before OpenCode started. The build has waited since 23 December.

### What changes

- **Run the check with throwaway folders instead of the macOS sandbox.** `opencode --standalone debug agents` runs once in a throwaway project, with its home, settings, data and cache folders all pointing to new, empty folders.
- The other limits of Q69 stay: one run, no personal settings or credentials, no external service, no model session, and a stop on any unexpected output.

**What it gives up:** the system no longer enforces that the check cannot touch the real home folder. So compare OpenCode's real folders before and after the run.

### Before it lands

1. Merge `dev`. The branch was 344 commits behind this afternoon.
2. Run the tests again on the merged code.
3. Leave out the installed skill files: 23 files, about 4,350 lines, in `.agents/skills/` and `skills-lock.json`. They have nothing to do with this fix.

## Issue comment — posted 2027-01-02T08:01:07.000Z

Answered: A build it in the cloud, by owner, 2 January 2027, 08:02 UTC

## Q143 — May the build of this issue move to the cloud, which puts its branch on public GitHub before the fix has landed?

**Background:** you asked to move more builds to the cloud and raised the limit to 6. [#1287 — OpenCode subagents override rules and opencode api self-approves](https://github.com/cbartens/bkit/issues/1287) is next in line and could go there. It closes a weakness in the OpenCode support, and the rules of this run keep such a build local. This issue is public already and describes the weakness in full, with the affected code and the exact command. The branch would add the unfinished fix, its tests and its run log.

- **A (recommended): build it in the cloud.** The one live check with OpenCode itself and the last test run still happen on your computer. **Cost:** the unfinished fix can be read before a release holds it, and a push cannot be fully undone.
- **B: keep it local.** **Cost:** it waits for a free local place and adds its test runs to a computer that is overloaded now.

**Recommended: A** — step 6 of `Decision order` (speed): the issue already says what the branch would show.

**Why you decide:** it departs from a rule of this run, and the repository is public.

**Meanwhile:** #1287 waits. All other builds go on.

## Issue comment — posted 2027-01-02T08:33:54.000Z

## Cloud build stopped

**Why:** three protected files need your answer, and a guard refuses the repair of the friction ledger. The push was refused, so the merge is **only in this cloud session**. The remote branch is still at `256f717a546f74dd7233ac6b16aa35b646237871`.

**Done:** `origin/dev` (`21aba59bb`) is merged as local commit `3225c90c6`. The four source conflicts were resolved by hand, and both sides' rules and test cases are kept. The generated files were rebuilt. `.agents/skills/` and `skills-lock.json` equal `origin/dev`, and so do the four ledgers `docs/{decisions,deferrals,failures,knowledge}.jsonl`. All 54 listed protected files are changed by the merged branch.

**Not run:** the tests of the three tasks, the changed-files check and every `bkit-build` workflow step.

### Question 1: three protected files not in `Sensitive-file changes`

`dev` added these agents after the plan was approved, and the generator rewrites them under the same Task 1 rule. I put `dev`'s content back in all three, so the commit does not change them.

`.opencode/agents/bkit-build-plan-gaps-remediate-raised.md`

```diff
 tools:
-  read: true
-  grep: true
-  glob: true
-  serena_*: true
-  write: true
-  edit: true
-  bash: true
+  webfetch: false
+  websearch: false
```

`.opencode/agents/bkit-build-test-proof.md`

```diff
 tools:
-  read: true
-  grep: true
-  glob: true
-  serena_*: true
-  write: true
-  edit: true
+  bash: false
+  webfetch: false
+  websearch: false
```

`.opencode/agents/bkit-debug-failure-diagnose-raised.md` (the whole block goes, because all eight built-in tools are declared)

```diff
-tools:
-  read: true
-  grep: true
-  glob: true
-  serena_*: true
-  write: true
-  edit: true
-  bash: true
-  webfetch: true
-  websearch: true
```

`.bkit/version` is on the list, but its entry names 40 agents. The `canonicalHashes` values of these three would change too. No key is added.

- A) Approve the three files and their three hashes. I run the generator again, commit and push.
- B) Do not approve. The branch then cannot be pushed from here, because the drift check in the pre-push hook stays red.

Recommended: A. It is the same change as in the 40 approved agents, and without it these three keep the grants that this issue removes.

### Question 2: `.bkit/friction.jsonl`

The merge brought back 349 harvested rows, plus this branch's own 7. The file should be `origin/dev`'s 69 rows plus those 7. I ran `git checkout origin/dev -- .bkit/friction.jsonl` twice, and both calls were refused.

Before the merge commit:

> Blocked by bkit Claude Code guardrails: git checkout of a file. NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first. Rule git-checkout-file: repeating the call does not run it.

After the merge was committed:

> Blocked by bkit Claude Code guardrails: a shell write to .bkit/friction.jsonl, a ledger file. NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`. Rule ledger-write: repeating the call does not run it.

I did not try another way. The repair has to happen after my merge commit is on the remote branch, or the next merge brings the rows back. May the merge be pushed with the extra rows, so that you remove them on the owner's computer?

### The push

`git push origin feat/1287-opencode-subagents-override` was held once, then ran and failed: `[bkit-check] check: 4 write(s) would occur — DRIFT DETECTED`. The four are the three files above and `.bkit/version`. The hook stopped there, before the line `trial branch — bkit:gate:min instead of the full gate`. I did not push again.

### Also changed

`.bkit/instructions.md` is not on the protected list. It holds the new guard text and the 18 new OpenCode deny patterns.

**Next:** record the answer to question 1 on the branch and send me the commit, with your answer to question 2. I merge it into my local merge and go on. If this cloud session is gone by then, the merge has to be made again from `256f717a5`.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-02T08:36:33.000Z

Answered: B all five files, by owner, 2 January 2027, 08:39 UTC

## Q147 — #1287: may the same change also go into OpenCode helper files that are not on the approved list?

**Background:** [#1287 — OpenCode subagents override rules and opencode api self-approves](https://github.com/cbartens/bkit/issues/1287). In OpenCode, each bkit helper file lists its tools with `true`. Such a `true` wins over the repo's own permission rules, so a helper may run a command that the rules refuse. #1287 removes every `true` and keeps only `false` for the tools a helper must not have. On 22 December you approved this for 40 helper files, each by name.

Five helper files are not on that list:

<!-- prettier-ignore -->
| File in `.opencode/agents/` | Change | Why it is not on the list |
| --- | --- | --- |
| `bkit-build-plan-gaps-remediate-raised.md` | no `true` left, `false` for `webfetch`, `websearch` | came to `dev` after your approval |
| `bkit-build-test-proof.md` | no `true` left, `false` for `bash`, `webfetch`, `websearch` | the same |
| `bkit-debug-failure-diagnose-raised.md` | the `tools` block goes, because it may use all eight tools | the same |
| `utility-new-release.md` | no `true` left, `false` for `grep`, `glob`, `webfetch`, `websearch` | written by hand, the plan overlooked it |
| `utility-pre-release-check.md` | no `true` left, `false` for `webfetch`, `websearch` | the same |

The generator writes the first three, and their three fingerprints in `.bkit/version` change with them. The last two are the release helpers of this repo and are edited by hand.

- **A: only the first three files**, with their three fingerprints. **Cost:** the two release helpers keep the fault. They may run shell commands in OpenCode that the repo's rules refuse.
- **B (recommended): all five files**, with the three fingerprints. **Cost:** a release that you start in OpenCode then follows the repo's rules, so a push in it can be refused or ask you first. I read this in the files and have not tried it.
- **C: none.** **Cost:** #1287 cannot go on, because bkit's own check compares the first three files with what the generator writes.

**Recommended: B** — step 4 of `Decision order`, goal "Checks over instructions": it is the same change as in the 40 approved files, it only takes rights away, and a release is where the rules matter most.

**Why you decide:** your approval named each file, and you have said that an approved list is not extended without you. The two release helpers were also never part of the plan.

**Meanwhile:** the cloud build tests the code that is already written and then waits. The other builds go on.

## Issue comment — posted 2027-01-02T08:41:20.000Z

## Plan changed after the owner's answer Q147 B

The owner approved five more OpenCode helper files on 2 January 2027 ([question and answer](https://github.com/cbartens/bkit/issues/1287#issuecomment-8302877454)). The plan `docs/plans/202612/1287-opencode-subagents-override-plan.md` now says so.

**Changed:**

- **`Sensitive-file changes`:** lists the five files with the exact change in each. The entry for `.bkit/version` covers 43 generated helper files instead of 40.
- **New task 4:** the two release helpers that are written by hand, `utility-new-release.md` and `utility-pre-release-check.md`, lose their tool grants. A new test in `.bkit/core/engine/render/hosts.test.ts` compares both with their Claude originals, so that the fault cannot come back unnoticed.
- **Success criteria, edge cases and test matrix:** one new line each for task 4.

Tasks 1 to 3 keep their numbers and their text.

### Dropped

Nothing.

## Plan — docs/plans/202612/1287-opencode-subagents-override-plan.md — last committed 2027-01-02T08:40:54.000Z

# OpenCode permission inheritance and reply protection Implementation Plan

> [!CAUTION]
> **Purpose:** Define the three scoped changes and their tests.
> **Rules:** Follow the runbook in order. Keep owner confirmation unchecked until the workflow records a human answer in this chat.

## Context

Generated OpenCode agent tool grants override project permissions. Permission-reply submissions also need a shared hard denial. The latest Q20 C scope in `build-input-1.md` supersedes older wording: preserve inspection and ordinary API use.

Plan caps (`bkit.workflows.plan.tasks`): 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task. This plan uses one group, four tasks and nine TEST FIRST tests.

## Narrative

An owner runs bkit subagents with project permissions intact. Agents cannot submit permission replies through the named CLI or HTTP routes, while ordinary API requests and permission inspection remain available.

## Success Criteria

1. `opencodeToolsBlock` and `applyOpencodeAgent` emit only omitted built-in tools as `false`, never tool grants. The built-in set is `read`, `write`, `edit`, `grep`, `glob`, `bash`, `webfetch`, `websearch`. Declaring all eight omits the entire `tools:` block.
2. Scratch `opencode --standalone debug agents` inspection shows no generated trailing `shell * allow` or `read * allow` rule after project rules, including on `bkit-build-plan-verify`. Project read and shell asks and denies survive; omitted editing tools remain denied.
3. Shared guardrails on all five hosts hard-deny submitting permission replies through `opencode api` and `curl` / `wget` to `/api/session/*/permission/*/reply`. Ordinary API requests and read-only permission inspection keep their existing classification.
4. Generated OpenCode `permission.bash` patterns distinguish reply submissions from inspection. Matching tests, provider documentation, `dist/` and the approved generated copies agree with the sources.
5. Verification uses inert command strings and isolated scratch configuration only. If the distinction cannot be represented, or regeneration changes unrelated permissions or files, stop for review before broadening scope.
6. The two hand-written release agents in `.opencode/agents/` grant no tool either, and disable exactly the built-in tools that their `.claude/agents/` masters omit.

## Process Sketch

- **WHEN** an OpenCode agent is rendered → omitted built-in tools are disabled and project permissions remain inherited.
- **WHEN** a hook receives a permission-reply submission string → it denies the call on every host.
- **WHEN** a hook receives an ordinary request or inspection string → the new rule does not match; existing rules still apply.
- **IF** a host pattern cannot preserve inspection → stop before changing that pattern.

## Concrete Example

A prompt declaring `Read` and `Bash` renders `write: false` and `edit: false`, with neither `read: true` nor `bash: true`. Inert fixtures submit a CLI reply string and HTTP reply strings to the local classifier, receiving hard denials. Inspection fixtures retain their previous classification. No fixture executes the represented command.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Read-only prompt allowing Read and Bash | Disable omitted built-ins; inherit project read and bash rules. |
| All eight built-ins declared | Omit the whole tools block. |
| Inline tools array or declared MCP tools | Preserve parsing; emit no MCP or built-in `true` grants. Custom MCP restriction remains outside scope. |
| No declared tools | Preserve the existing omitted-field behavior. |
| A release agent that the generator does not write | Its `tools` block equals what the generator would write for its Claude master. |
| CLI permission-reply submission | Hard deny, including repeated calls. |
| HTTP reply submission through curl or wget | Hard deny through shared hooks. |
| Read-only inspection, including GET on a permission route | The new denial does not match. |
| Ordinary API request | The new denial does not match. |
| Existing owner-only refusal on a host unable to prompt | Preserve it. |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Disable omitted built-ins without any true grants, including inline arrays and MCP declarations | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| Omit tools when all built-ins are declared; preserve missing-field behavior | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| Hard-deny CLI and HTTP permission-reply submissions on repeated calls | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| Preserve read-only permission inspection and ordinary API requests | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| Generated OpenCode deny globs reject reply submissions and preserve inspection, other API requests and base rules | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| Every rendered host hook rejects the inert CLI and curl/wget reply strings | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Every rendered host hook preserves ordinary request and inspection classifications | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Scratch rendered agents retain project asks and denies without trailing generated allows | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| The hand-written OpenCode release agents disable what their Claude masters omit and grant nothing | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |

## Out of Scope

Leaves out custom per-agent MCP restriction (already unenforced on Codex/Antigravity).

No generic API block, new approval service or attempt to catch deliberate evasions.

No broad API or inspection denial, permission changes outside approval, other host edits or new service.

## Breaking Changes & Naming Review

No consumer-facing name or API changes. Keep the shared rule id `opencode-permission-reply`.

**Sensitive-file changes:**

- `.bkit/core/engine/render/hosts.ts` — Update `opencodeToolsBlock` and `applyOpencodeAgent` to disable only omitted built-ins. Preserve absent declarations, omit empty blocks and emit no grants.
- `.bkit/core/hooks/guardrails-deny.js` — Add `opencode-permission-reply` to deny only permission reply submissions through `opencode api` and HTTP submissions through `curl` or `wget` to `/api/session/*/permission/*/reply`.
- `.bkit/core/engine/install/shell-permissions.ts` — Map that rule to OpenCode `permission.bash` only. Preserve existing ordering, base entries and other hosts’ permission settings.
- `dist/render/hosts.js` — Compile the OpenCode renderer change.
- `dist/install/shell-permissions.js` — Compile the OpenCode shell permission change.
- `.opencode/agents/bkit-audit-generate.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-build-challenge-1.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-challenge-2.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-install-skills.md` — Replace grants with `false` only for `edit`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-convert.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-current.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-gaps-remediate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-tasks.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-tests.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-plan-verify.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-debug-abort-handover.md` — Replace grants with `false` only for `grep`, `glob`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-debug-failure-diagnose.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-debug-failure-remediate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-debug-failure-reproduce.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-debug-failure-soak.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-brainstorm-ideate-1.md` — Replace grants with `false` only for `edit`, `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-brainstorm-ideate-2.md` — Replace grants with `false` only for `edit`, `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-brainstorm-ideate-3.md` — Replace grants with `false` only for `edit`, `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-generate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-organise.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-review-1.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-review-2.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-spike.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-update.md` — Replace grants with `false` only for `write`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-generate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-review-1.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-review-2.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-scope-check.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-update.md` — Replace grants with `false` only for `write`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-ship-conflict-resolve.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-ship-deferred-sweep.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-ship-update-docs.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-compress-markdown.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-decisions.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-deferrals.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-documentation.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-failures.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-knowledge.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-roadmap.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-utility-update-tracker.md` — Replace grants with `false` only for `write`, `edit`, `webfetch`, `websearch`.
- The next five files, and the three fingerprints of the first three in `.bkit/version`, approved by the owner on 2 January 2027 with "Q147 B" ([details](https://github.com/cbartens/bkit/issues/1287#issuecomment-8302877454)):
  - `.opencode/agents/bkit-build-plan-gaps-remediate-raised.md` — Replace grants with `false` only for `webfetch`, `websearch`.
  - `.opencode/agents/bkit-build-test-proof.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
  - `.opencode/agents/bkit-debug-failure-diagnose-raised.md` — Remove the `tools` block because all eight built-ins are declared.
  - `.opencode/agents/utility-new-release.md` — By hand: replace grants with `false` only for `grep`, `glob`, `webfetch`, `websearch`.
  - `.opencode/agents/utility-pre-release-check.md` — By hand: replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/opencode.json` — Regenerate only the submission denials in `permission.bash`.
- `.claude/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.codex/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.cursor/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.opencode/plugin/bkit-guardrails.js` — Regenerate the shared permission reply rule only.
- `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` — Regenerate the shared permission reply rule only.
- `.bkit/core/.bkit/providers.md` — Document inherited OpenCode permissions and the submission-only denial.
- `.bkit/providers.md` — Mirror the provider guide changes.
- `.bkit/version` — Refresh only changed existing `canonicalHashes` values for the 43 listed agents that the generator writes, OpenCode config, Claude, Codex, Cursor and OpenCode hooks, and provider mirror. Add no keys.

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Alternative Approaches & Recommendations

1. Smallest fix (verbatim suggestion): Emit only `<omitted-tool>: false` in `opencodeToolsBlock` and add one `opencode-permission-reply` row to `SHELL_DENY_TABLE` + `buildOpencodeShellPermissions`. Leaves out custom per-agent MCP restriction (already unenforced on Codex/Antigravity).
   Adopt this shape with Q20 C's submission-only restriction. It serves `Quality code out` and `Build on the host` without adding a service or changing unrelated permissions.
2. How it was found (verbatim): Observed live during the [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) OpenCode `v2.6.5` field tests on 2026-12-20 (`bkit-build-plan-verify` ran `--by=owner` silently; `Build` manager self-approved a worker's pending permission request via `opencode api post /api/session/.../permission/.../reply`).
3. Owner-choice suggestion (verbatim): Generate only the disabled tool entries. Restrict the new shared denial and OpenCode shell patterns to submitting permission replies through the named CLI and HTTP routes. Keep ordinary API requests and read-only permission inspection available. Show those cases in the same parity tests and scratch agent check. Keep the existing owner-only refusal where the host cannot reach an owner. Stop before broadening a pattern if it cannot distinguish those cases. No generic API block, new approval service or attempt to catch deliberate evasions.

## Open Questions & Assumptions

- [check this first] Verify locally that the installed OpenCode inspection command remains read-only and accepts the stated arguments before scratch inspection. Do not start sessions or send requests.
- [check this first] The shared denial table is consumed by other host permission generators. Verify the new row leaves those configurations unchanged; stop before any additional protected edit.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | `docs/architecture.md` § Package boundaries, Consumer Integration Model, File placement | Covered | Extend canonical render and hook sources; regenerate approved copies. |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` § Stack, Build & Output, Conventions | Covered | Use existing TypeScript, shared JavaScript hooks and Vitest. No dependency changes. |
| Security | `docs/security.md` | Yes | `docs/security.md` § Trust boundaries, Authorization, Input validation | Covered | Keep host permission ownership and existing owner-only refusals. No new service or credentials. |
| Testing | `docs/testing.md` | Yes | `docs/testing.md` § Stack, Tiers this project has, Test data, Which tier does a behaviour need?, OpenCode host test coverage | Covered | Use inert unit fixtures and real rendered local hooks/config files. The scratch debug check is inspection only. |
| Providers | `.bkit/providers.md` | Yes | `.bkit/core/.bkit/providers.md` § Guardrails, Hooks; source located via `.agents/docs.md` | Partial | Update only disable-only rendering and reply-submission behavior in the canonical provider guide; regenerate its mirror. |
| Database | `docs/data-schema.md` | No — no stored-format change | None | Not applicable | None. |
| UI | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Deployment | `docs/deployments.md` | No — no release or CI change | None | Not applicable | None. |
| Observability | `docs/observability.md` | No — existing guard denial advice suffices | None | Not applicable | Keep the existing denial reporting contract. |

## Reuse Inventory

Searches used filtered file discovery, capped symbol matches and reads of the matching implementations. `docs/capabilities.md` lists the existing install and render modules; `docs/areas.md` identifies the host-adaptation responsibility. Existing repo practice supplies all capabilities; no framework or dependency is introduced.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Disable-only agent tools | `.bkit/core/engine/render/hosts.ts` | `rg --files .bkit/core/engine/render`; `rg -n -m 8 'opencodeToolsBlock\|applyOpencodeAgent\|tools:'` on hosts source/tests; read both functions | `opencodeToolsBlock`, `applyOpencodeAgent`; native boolean tools map | EXTEND | Change the existing transform, not its callers. Task 1. |
| Renderer regression coverage | `.bkit/core/engine/render/hosts.test.ts` | Same symbol search; read existing OpenCode cases | Existing Vitest renderer suite | EXTEND | Replace affected grant expectations and cover omitted tools. Task 1. |
| Shared reply denial | `.bkit/core/hooks/guardrails-deny.js` | `rg -n -m 12 'SHELL_DENY\|shellDenyTable'` on hook source; read table | `shellDenyTable` / `SHELL_DENY_TABLE` | EXTEND | Add one shared rule and its runtime matching in this file. Task 2. |
| Generated reply-submission denials | `.bkit/core/engine/install/shell-permissions.ts` | `rg -n -m 12 'buildOpencodeShell\|permission'` on generator; read OpenCode builder and row dispatch | `buildOpencodeShellPermissions`, existing shared-table loading and native permission globs | EXTEND | Extend only the OpenCode representation; retain other host outputs. Task 2. |
| Classifier coverage | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | Capped `it(` and permission searches; read hard-tier tests and `tiersOf` | Existing in-process classifier fixtures | EXTEND | Test only inert command strings. Task 2. |
| Generated glob coverage | `.bkit/core/engine/install/shell-permissions.test.ts` | Capped builder search; read generated-pattern parity test | Existing generated pattern evaluator | EXTEND | Check submissions and preservation cases against actual generated entries. Task 2. |
| Rendered hook and scratch configuration proof | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | Capped hook/permission search; read hook subprocess adapters and OpenCode harness | Existing five-host fixture harness | EXTEND | Run actual rendered hooks locally and inspect generated scratch agent/config artifacts. Task 3. |
| Provider guidance | `.bkit/core/.bkit/providers.md` | `rg -n -m 8 '^##\|^###\|OpenCode\|Subagents\|Guardrails'`; read Guardrails and Hooks | Canonical host catalog | EXTEND | State inheritance and submission-only denial once in the relevant sections. Task 3. |

## Architecture & Component Changes

**Ledger rows:** None.

- [MODIFY] `.bkit/core/engine/render/hosts.ts`: emit only disabled built-ins; retain existing model, effort and body transforms.
- [MODIFY] `.bkit/core/hooks/guardrails-deny.js`: shared submission-only denial with existing advice semantics.
- [MODIFY] `.bkit/core/engine/install/shell-permissions.ts`: OpenCode submission-only patterns with existing base ordering and other hosts preserved.
- [MODIFY] The four existing test files in the matrix and `.bkit/core/.bkit/providers.md`: matching evidence and guidance.
- Regenerate `dist/`, managed OpenCode agents/configuration, five guardrails copies, provider mirror and matching version hashes from this worktree only. Preview the diff in isolation; stop on any unrelated or unapproved protected delta.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Preserve inherited permissions and deny reply submissions

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Switch OpenCode agent rendering to disable-only tools
  - **READ:** `docs/architecture.md`: canonical render sources and mirror boundaries.
  - **READ:** `docs/technology.md`: build output and test conventions.
  - **READ:** `docs/security.md`: inherited host permissions and owner authority.
  - **READ:** `docs/testing.md`: inert fixtures and local integration boundaries.
  - **UPDATE:** `.bkit/core/engine/render/hosts.ts`: change `opencodeToolsBlock` and `applyOpencodeAgent` to compute omitted tools from the eight built-ins; emit only `false`, omit an empty block, and preserve omitted-field behavior. Emit no MCP grants.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: update affected true-grant expectations, cover array forms and fix broken renderer tests.
  - **DONE WHEN:** Both named tests and the renderer suite pass; no rendered OpenCode agent tool field grants `true`, and all-built-ins agents omit `tools:`.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `opencodeToolsBlock emits false for omitted built-in tools and never emits true` fails on generated grants overriding inherited restrictions instead of disabling omitted built-ins.
    - `.bkit/core/engine/render/hosts.test.ts` `applyOpencodeAgent omits tools block when all built-in tools are declared` fails on an unnecessary tools block granting all built-ins; also covers missing tools without narrowing them.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Hard-deny permission-reply submissions in shared hooks and OpenCode shell patterns
  - **READ:** `docs/security.md`: preserve owner-only refusals and ordinary permission inspection.
  - **READ:** `docs/testing.md`: assert classifier decisions and generated pattern behavior with inert inputs.
  - **UPDATE:** `.bkit/core/hooks/guardrails-deny.js`: add `opencode-permission-reply` to `shellDenyTable` / `SHELL_DENY_TABLE`, matching CLI and curl/wget HTTP reply submissions only. Preserve ordinary API requests and read-only inspection.
  - **UPDATE:** `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`: render submission-only OpenCode denies from the shared row; preserve base entries, order and other host generators. Stop if another protected file or broader denial is required.
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: add inert submission and inspection fixtures, repeated-denial checks, and fix affected tests.
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.test.ts`: test actual generated patterns against reply and inspection strings, ordinary requests and existing base rules; fix affected tests.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The three named tests and both affected suites pass; CLI and HTTP submissions are hard-denied on every call, inspection and ordinary requests retain their prior classification, and unrelated generated permission lists are unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `opencode api permission reply calls are hard-denied` fails on CLI and curl/wget submission fixtures being allowed, including repeated calls.
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `read-only permission inspection and other opencode api reads stay allowed` fails on the reply rule lacking the discriminating contract or denying inspection and ordinary requests; couple its positive controls to the same reply-denial fixture table.
    - `.bkit/core/engine/install/shell-permissions.test.ts` `buildOpencodeShellPermissions denies opencode api permission replies` fails on generated entries missing submission denies; the same test verifies inspection, ordinary requests, base rules and other host outputs stay unchanged.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Prove five-host parity, document behavior and regenerate approved artifacts
  - **READ:** `docs/architecture.md`: regenerate from worktree sources and inspect the scratch consumer footprint.
  - **READ:** `docs/technology.md`: build this worktree's dist output.
  - **READ:** `docs/security.md`: preserve existing owner-only refusal behavior.
  - **READ:** `docs/testing.md`: actual rendered hooks, isolated fixtures and OpenCode coverage.
  - **READ:** `.bkit/authoring.md`: All Agent-Read Files, Docs and Before You Save for the provider guide.
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: extend the real rendered five-host harness with inert reply and inspection fixtures; add scratch rendered-agent/configuration checks without mocking the rendering or hook boundary. Never execute the represented requests. Fix broken parity tests.
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: document disable-only OpenCode inheritance and submission-only denial in the existing Guardrails and subagent guidance; retain owner-only refusal behavior and eliminate duplicate wording.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** All three named integration tests pass across five rendered host hooks and real scratch files. Build with `pnpm build`, then preview `pnpm tsx .bkit/core/engine/cli.ts upgrade` from this worktree in isolation before refreshing only approved outputs. No generated agent tool field grants true. Read-only scratch `opencode --standalone debug agents` shows zero trailing shell/read wildcard allows on `bkit-build-plan-verify` after project asks/denies, while omitted editing tools remain denied. The provider mirror and approved dist/hooks/config/version hashes match sources; unexpected deltas stop the task.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host hard-denies opencode api permission self-approval` fails on rendered hooks accepting inert CLI or curl/wget reply submissions before Task 2 lands.
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host preserves permission inspection and ordinary opencode api requests` fails on missing submission discrimination or changed inspection/request decisions; pair negative controls with denied submissions in the same rendered-host table.
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `scratch OpenCode agents preserve project permission rules without generated allows` fails on rendered scratch agents introducing true grants after project asks/denies or failing to disable omitted editing tools.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Remove the tool grants from the two hand-written OpenCode release agents
  - **READ:** `docs/testing.md`: unit test placement and repository files as test input.
  - **UPDATE:** `.opencode/agents/utility-new-release.md`: by hand, replace the lines of the `tools` block with `grep: false`, `glob: false`, `webfetch: false` and `websearch: false`; change nothing else.
  - **UPDATE:** `.opencode/agents/utility-pre-release-check.md`: by hand, replace the lines of the `tools` block with `webfetch: false` and `websearch: false`; change nothing else.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: add the named test below.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The named test passes, and the diff of the two agent files against `origin/dev` shows only their `tools` blocks. Their `.claude/agents/` and `.codex/agents/` copies are unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `the hand-written OpenCode release agents disable what their Claude masters omit` fails on `read: true` and the other grants in both files, where the `tools` block must equal `opencodeToolsBlock` of the matching `.claude/agents/` file.

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

## Verification Plan

Record all group tests before implementation so the Task 3 parity failures precede Task 2's fix. Run matching unit and integration suites and required local gates. Inspect source-to-generated diffs and the scratch consumer footprint. No real API requests, permission replies, model sessions, offensive probing or evasion testing. Use the worktree's source CLI and built output for generation; never use the main checkout's executable to render here. Stop before any extra protected edit or branch landing.

## Rollback Strategy

Code-only — revert the change with its generated artifacts together.
