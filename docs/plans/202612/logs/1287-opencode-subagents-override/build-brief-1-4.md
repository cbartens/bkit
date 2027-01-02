# Brief: group 1 — Preserve inherited permissions and deny reply submissions

Plan: OpenCode permission inheritance and reply protection Implementation Plan

## Why and what

### Context

Generated OpenCode agent tool grants override project permissions. Permission-reply submissions also need a shared hard denial. The latest Q20 C scope in `build-input-1.md` supersedes older wording: preserve inspection and ordinary API use.

Plan caps (`bkit.workflows.plan.tasks`): 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task. This plan uses one group, five tasks and ten TEST FIRST tests.

### Narrative

An owner runs bkit subagents with project permissions intact. Agents cannot submit permission replies through the named CLI or HTTP routes, while ordinary API requests and permission inspection remain available.

### Success Criteria

1. `opencodeToolsBlock` and `applyOpencodeAgent` emit only omitted built-in tools as `false`, never tool grants. `write` and `edit` are `false` only when both are omitted, because OpenCode blocks both tools when either one is `false`. The built-in set is `read`, `write`, `edit`, `grep`, `glob`, `bash`, `webfetch`, `websearch`. Declaring all eight omits the entire `tools:` block.
2. Scratch `opencode --standalone debug agents` inspection shows no generated trailing `shell * allow` or `read * allow` rule after project rules, including on `bkit-build-plan-verify`. Project read and shell asks and denies survive; `write` and `edit` remain denied for agents that omit both.
3. Shared guardrails on all five hosts hard-deny submitting permission replies through `opencode api` and `curl` / `wget` to `/api/session/*/permission/*/reply`. Ordinary API requests and read-only permission inspection keep their existing classification.
4. Generated OpenCode `permission.bash` patterns distinguish reply submissions from inspection. Matching tests, provider documentation, `dist/` and the approved generated copies agree with the sources.
5. Verification uses inert command strings and isolated scratch configuration only. If the distinction cannot be represented, or regeneration changes unrelated permissions or files, stop for review before broadening scope.
6. The two hand-written release agents in `.opencode/agents/` grant no tool either, and disable exactly the built-in tools that their `.claude/agents/` masters omit.

### Out of Scope

Leaves out custom per-agent MCP restriction (already unenforced on Codex/Antigravity).

No generic API block, new approval service or attempt to catch deliberate evasions.

No broad API or inspection denial, permission changes outside approval, other host edits or new service.

### Sensitive-file changes

**Sensitive-file changes:**

- `.bkit/core/engine/render/hosts.ts` — Update `opencodeToolsBlock` and `applyOpencodeAgent` to disable only omitted built-ins. Preserve absent declarations, omit empty blocks and emit no grants. In `opencodeToolsBlock`, disable `write` and `edit` only when both are omitted, approved by the owner on 2 January 2027 with "Q151 A" ([details](https://github.com/cbartens/bkit/issues/1287#issuecomment-8303577294)).
- `.bkit/core/hooks/guardrails-deny.js` — Add `opencode-permission-reply` to deny only permission reply submissions through `opencode api` and HTTP submissions through `curl` or `wget` to `/api/session/*/permission/*/reply`.
- `.bkit/core/engine/install/shell-permissions.ts` — Map that rule to OpenCode `permission.bash` only. Preserve existing ordering, base entries and other hosts’ permission settings.
- `dist/render/hosts.js` — Compile the OpenCode renderer change, including the `write` and `edit` rule (owner: "Q151 A").
- `dist/install/shell-permissions.js` — Compile the OpenCode shell permission change.
- `.opencode/agents/bkit-audit-generate.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-build-challenge-1.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-challenge-2.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-build-install-skills.md` — Replace grants with `false` only for `webfetch`, `websearch`; the line `edit: false` goes (owner: "Q151 A").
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
- `.opencode/agents/bkit-design-brainstorm-ideate-1.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`; the line `edit: false` goes (owner: "Q151 A").
- `.opencode/agents/bkit-design-brainstorm-ideate-2.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`; the line `edit: false` goes (owner: "Q151 A").
- `.opencode/agents/bkit-design-brainstorm-ideate-3.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`; the line `edit: false` goes (owner: "Q151 A").
- `.opencode/agents/bkit-design-generate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-organise.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-design-review-1.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-review-2.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-spike.md` — Remove the `tools` block because all eight built-ins are declared.
- `.opencode/agents/bkit-design-update.md` — Replace grants with `false` only for `webfetch`, `websearch`; the line `write: false` goes (owner: "Q151 A").
- `.opencode/agents/bkit-plan-generate.md` — Replace grants with `false` only for `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-review-1.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-review-2.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-scope-check.md` — Replace grants with `false` only for `bash`, `webfetch`, `websearch`.
- `.opencode/agents/bkit-plan-update.md` — Replace grants with `false` only for `webfetch`, `websearch`; the line `write: false` goes (owner: "Q151 A").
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
- `.bkit/core/.bkit/providers.md` — Document inherited OpenCode permissions, the submission-only denial and the `write` and `edit` rule (owner: "Q151 A").
- `.bkit/providers.md` — Mirror the provider guide changes.
- `.bkit/version` — Refresh only changed existing `canonicalHashes` values for the 43 listed agents that the generator writes, OpenCode config, Claude, Codex, Cursor and OpenCode hooks, and provider mirror. Add no keys. Refresh the hashes of the six agents above that lose a line once more (owner: "Q151 A").

## Where it fits

- Group 1: Preserve inherited permissions and deny reply submissions — this group
  - TASK 1: Switch OpenCode agent rendering to disable-only tools — done
  - TASK 2: Hard-deny permission-reply submissions in shared hooks and OpenCode shell patterns — done
  - TASK 3: Prove five-host parity, document behavior and regenerate approved artifacts — open
  - TASK 4: Remove the tool grants from the two hand-written OpenCode release agents — done
  - TASK 5: Disable `write` and `edit` only when an agent omits both — open

### Skills to read

None.

## The work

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
  - **DONE WHEN:** All three named integration tests pass across five rendered host hooks and real scratch files. Build with `pnpm build`, then preview `pnpm tsx .bkit/core/engine/cli.ts upgrade` from this worktree in isolation before refreshing only approved outputs. No generated agent tool field grants true. Read-only scratch `opencode --standalone debug agents` shows zero trailing shell/read wildcard allows on `bkit-build-plan-verify` after project asks/denies, while omitted editing tools remain denied. The provider mirror and approved dist/hooks/config/version hashes match sources; unexpected deltas stop the task. Live check 1 (`docs/plans/202612/logs/1287-opencode-subagents-override/manager-live-check-1.md`) passed for the override itself: no generated allow follows the project's rules. It also found that six agents lose file writing, which Task 5 fixes. Run no second live check without the owner's word.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host hard-denies opencode api permission self-approval` fails on rendered hooks accepting inert CLI or curl/wget reply submissions before Task 2 lands.
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host preserves permission inspection and ordinary opencode api requests` fails on missing submission discrimination or changed inspection/request decisions; pair negative controls with denied submissions in the same rendered-host table.
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `scratch OpenCode agents preserve project permission rules without generated allows` fails on rendered scratch agents introducing true grants after project asks/denies or failing to disable omitted editing tools.

<!-- bkit:task 3 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Disable `write` and `edit` only when an agent omits both
  - **READ:** `docs/plans/202612/logs/1287-opencode-subagents-override/manager-live-check-1.md`: § Surprise, the six agents and the cause.
  - **READ:** `docs/technology.md`: build this worktree's dist output.
  - **READ:** `docs/testing.md`: unit test placement and inert fixtures.
  - **READ:** `.bkit/authoring.md`: All Agent-Read Files, Docs and Before You Save for the provider guide.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: add the named test below. Change the existing test `rewrites the tools block to opencode's object map (not the Claude array)`, which declares Edit without Write, to expect no `write: false`.
  - **UPDATE:** `opencodeToolsBlock` in `.bkit/core/engine/render/hosts.ts`: emit `write: false` and `edit: false` only when the prompt declares neither tool. This narrows Task 1's rule; every other built-in keeps it. Update the function's comment to match.
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: state this rule and its cause in the `tools` row that describes the OpenCode entries.
  - **DEPENDS ON:** 1, 3
  - **DONE WHEN:** The named test and the renderer suite pass. Build with `pnpm build`, then preview `pnpm tsx .bkit/core/engine/cli.ts upgrade` from this worktree in isolation before refreshing the outputs.
    - In `.opencode/agents/`, `bkit-build-install-skills.md` and `bkit-design-brainstorm-ideate-1.md`, `-2.md` and `-3.md` lose only the line `edit: false`; `bkit-design-update.md` and `bkit-plan-update.md` lose only the line `write: false`. All six keep the file permission they need: none has a `write: false` or `edit: false` line.
    - Agents that need neither tool still have both switched off: `bkit-utility-update-tracker.md` is unchanged, with `write: false` and `edit: false`.
    - The other generated changes are `dist/render/hosts.js`, the mirror `.bkit/providers.md`, and the hashes of the six agents and that mirror in `.bkit/version`. Any other change stops the task.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `opencodeToolsBlock disables write and edit only when both are omitted` fails on `edit: false` for a prompt that declares only Write and on `write: false` for one that declares only Edit; the same test expects both entries when neither is declared and no entry for either when both are.

<!-- bkit:task 5 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Switch OpenCode agent rendering to disable-only tools — `.bkit/core/engine/render/hosts.ts`, `.bkit/core/engine/render/hosts.test.ts`
- TASK 2 (group 1, done): Hard-deny permission-reply submissions in shared hooks and OpenCode shell patterns — `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`, `.bkit/core/engine/install/shell-permissions.test.ts`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Disable-only agent tools | `.bkit/core/engine/render/hosts.ts` | `rg --files .bkit/core/engine/render`; `rg -n -m 8 'opencodeToolsBlock\|applyOpencodeAgent\|tools:'` on hosts source/tests; read both functions | `opencodeToolsBlock`, `applyOpencodeAgent`; native boolean tools map | EXTEND | Change the existing transform, not its callers. Task 1. |
| Renderer regression coverage | `.bkit/core/engine/render/hosts.test.ts` | Same symbol search; read existing OpenCode cases | Existing Vitest renderer suite | EXTEND | Replace affected grant expectations and cover omitted tools. Task 1. |
| Rendered hook and scratch configuration proof | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | Capped hook/permission search; read hook subprocess adapters and OpenCode harness | Existing five-host fixture harness | EXTEND | Run actual rendered hooks locally and inspect generated scratch agent/config artifacts. Task 3. |
| Provider guidance | `.bkit/core/.bkit/providers.md` | `rg -n -m 8 '^##\|^###\|OpenCode\|Subagents\|Guardrails'`; read Guardrails and Hooks | Canonical host catalog | EXTEND | State inheritance and submission-only denial once in the relevant sections. Task 3. |

## Deviations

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

Manager, #1287: the live check ran on the owner's computer, and its result is `manager-live-check-1.md`. The override itself is fixed: no rule that allows something comes after the project's rules. It found one fault: OpenCode blocks both `write` and `edit` when a helper switches off only one, which hits six helpers.

The owner answered "Q151 A" in the manager chat on 2 January 2027: bkit switches off `write` and `edit` only when a helper needs neither. The answer, the live check, the repaired `.bkit/friction.jsonl` and the changed plan are in commit `f8e8e93ae65ba6beb0c8906462c19b409eadca6f`: fetch, then `git merge --ff-only`.

Build the new Task 5 as the plan describes it. His approval covers only the files in the new lines of `Sensitive-file changes`. Any other protected edit is a question to me. Run no second live check.

Then finish the code step, the group check, the gate, the challenge and Step 12, and stop before Step 15. Push after the group check, because a reviewer reads that commit. Title the last comment `Cloud build handed to the owner's computer`.
