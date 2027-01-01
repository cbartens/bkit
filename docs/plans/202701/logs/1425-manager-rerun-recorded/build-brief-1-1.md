# Brief: group 1 — The sentence names whoever the record names

Plan: A re-run's sentence names whoever its record names Implementation Plan

## Why and what

### Context

`bkit decisions route --rerun` always writes "the owner resumed the run" beside its record, also when the record says `by: manager` ([#1425](https://github.com/cbartens/bkit/issues/1425)). The records decide what the owner has approved, so the sentence must not name someone else.

### Narrative

The manager of a managed run tells a stopped build to run its red gate again, and the record of that re-run names the manager both in its `by` field and in its sentence.

### Success Criteria

- When the record of a directed re-run says `by: manager`, its sentence reads `Try again — the manager resumed the run, so the gate runs again first ({date})`.
- When it says `by: owner`, the sentence stays as it is today.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| "who the record names. That already works where the `active` file exists, and the test `route --rerun in a bound managed run records Try again by manager with why rerun` in `decisions.test.ts` covers it. [#1391 — Cloud build workers on Claude that land on local dev](https://github.com/cbartens/bkit/issues/1391) makes the file a standing rule for cloud builds." | `Exempt` | #1391 |
| "Who the record names does not change (`managedRunFor`). Neither does the migration in `.bkit/core/engine/ledgers/`, which reads old rows." | `Exempt` | Stays as it is |
| Dropped: "**Item 1:** already built." [check this first] | `Exempt` | Already in `answerRerun` |
| Dropped: "**The blocker #1391:** the remaining item does not need it." | `Exempt` | #1391 |
| Dropped: "A marker of its own. One marker, from #1391, is enough." | `Exempt` | #1391 |

## Where it fits

- Group 1: The sentence names whoever the record names — this group
  - TASK 1: Take the name in the sentence from the record — open

### Skills to read

- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Take the name in the sentence from the record
  - **UPDATE:** `answerRerun` in `.bkit/core/engine/commands/workflow/decisions.ts`: work out `by` once, and use it for both the row and its sentence; the owner's sentence stays word for word
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add one test beside the two `route --rerun records Try again` tests that checks the sentence with and without the run's `active` file; change no existing assertion
  - **UPDATE:** `docs/testing.md`: in the `commands/workflow/decisions.test.ts` row of § Key test files, only the clause on the sentence of the Q1 row that `--rerun` appends: in a managed run it names the manager
  - **UPDATE:** `docs/failures.jsonl`: close `decisions-route-rerun-in-cloud-records-manager-answer-as-owner` with a new row
  - **UPDATE:** `CHANGELOG.md`: one entry under `[Unreleased]` § Fixed
  - **READ:** `managedRunFor` in `.bkit/core/engine/commands/lib.ts`: who counts as the manager. It does not change
  - **READ:** `docs/decisions.jsonl`: rows `1300-by-names-who-decided` and `1300-rerun-answers-only-through-route`
  - **READ:** `docs/testing.md`: § Unit and § Test first
  - **DONE WHEN:** the new test and the existing `route --rerun` tests pass with no existing assertion changed; a `by: manager` re-run row reads `Try again — the manager resumed the run, so the gate runs again first ({date})` and a `by: owner` row reads as before; the latest `docs/failures.jsonl` row of that key has `status: CLOSED`; `CHANGELOG.md` holds the entry; the `--rerun` clause of the `commands/workflow/decisions.test.ts` row in `docs/testing.md` says the sentence names the manager in a managed run, in the same commit; `dist/` is rebuilt with `pnpm build` in the same commit
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `route --rerun names in its sentence whoever the record names` fails on the sentence of a `by: manager` row still reading "the owner resumed"

<!-- bkit:task 1 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Name the record's author in the re-run sentence | `.bkit/core/engine/commands/workflow/decisions.ts` | `grep -n "answerRerun\|resumed the run\|managedRunFor"` on the file, `grep -rln "resumed the run"` over the repo, `grep -rn "\.answer\b" .bkit/core/engine`, `grep -n -i "decision\|managed\|rerun" docs/capabilities.md`; no framework built-in applies to this string | `answerRerun` already works out `by` from `managedRunFor` for the row, and the sentence ignores it | EXTEND | Work out `by` once and use it for both the row and the sentence |

## Deviations

**What to build.** There is no plan file: the issue text is the spec, and Plan Convert turns it into the plan. It is one task with one test, and the fix is a few lines in `answerRerun`. Keep it that small:

- The text for the owner stays word for word, because existing tests match it. Change no existing assertion.
- Who the record names does not change (`managedRunFor`). Neither does the migration in `.bkit/core/engine/ledgers/`, which reads old rows.
- Search once for code that reads the sentence instead of the fields `by` and `why`. I found only tests. **If** you find such code → stop and report it.
- The owner confirmed this issue for v7 with "Q111 A" and "Q113 A" (1 January 2027).

- Never extend an approved `Sensitive-file changes` list: that cancels the approval.

**Already approved by the owner:** pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are on the branch ("Q18 A", https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870). Do not change that file. I remove the lines before the code lands.

**Allowed files:** those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Generated files may change exactly as the generators write them. Anything else: stop and report the file, the exact change and the reason. Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

**This machine:** it runs as `root` and has no `direnv`. The repo's own test commands handle both through `scripts/ci/bkit-test-powers.mjs`, so put no prefix in front of them. Auto mode may refuse `pnpm bkit:generate`: then report it, and I run it on the owner's computer. If a gate is red only because of the machine, start no repair round: commit, push, name the tests in a comment and stop.

**Secrets and processes**, for you and every agent you start:

- Never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`.
- Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started.
- Delete only by a full literal path, never through a variable.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Report any refusal word for word, and never try the refused thing another way.
- Before verify, read every doc sentence you added or changed once more against the code, whole. Another build lost four rounds to single wrong sentences.
- The extra clause in `docs/testing.md` is right: it belongs to the same change.
- Before you rebuild `dist/`, check that `git status --short` shows only your task's files.
