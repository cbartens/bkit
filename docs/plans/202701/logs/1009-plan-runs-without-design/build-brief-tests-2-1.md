# Brief: group 2 — Landing review findings (tests)

Plan: Plan runs without its design when local dev is behind origin/dev Implementation Plan

## Why and what

### Context

`/bkit-design` lands its document on `origin/dev`, but the design lookup reads only the files on disk, so `/bkit-plan` in a checkout whose local `dev` is behind or split plans without the design, and says nothing. Issue [#1009](https://github.com/cbartens/bkit/issues/1009), as made smaller on 1 January 2027.

This branch starts from `feat/1004-workflows-one-start` at `c8c819a52`, where `bkit workflows start` finds the design through `resolvePlanInputs`. The changes of #1009 are only those after `c8c819a52`.

### Narrative

`/bkit-design #N` lands a design document on `origin/dev`. When `/bkit-plan #N` then starts while local `dev` is behind or split from `origin/dev`, the plan still takes the design, read from Git. When there is no design at all, Step 1 says so in one line.

### Success Criteria

- With local `dev` behind or split from `origin/dev` and the design only on `origin/dev`, `bkit fids design` returns it with exit `0`, for the feature's own design and for a `**Parent design:**` link or a named audit report.
  - `bkit workflows start --workflow=plan` takes the same design.
- A finished design always comes before a draft: disk, then the ref, and only then a draft, disk first.
- A plan whose design folder is only on that ref is written to the same month folder, and the next `workflows start` after local `dev` has caught up still exits `0`.
- When no design exists on disk or on that ref, it still exits `1`. It still exits `7` when a named path exists in neither place or is not a file.
- Step 1 of `bkit-plan.md` prints one line when no design was found.
  - `workflows start` puts the line in `advisories`, which Step 1 already emits. [check this first]
- `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, the rendered `bkit-plan.*` snapshots, `dist/` and the installed copies match, within `scripts/gate/bkit-text-ceiling.json`.
  - No workflow or prompt word is added.

### Out of Scope

- The landing mode and its refs: [#936 — Landing mode and local start base](https://github.com/cbartens/bkit/issues/936).
- How Step 2 passes `--design` to `bkit workflows input`.

## Where it fits

- Group 1: Find the design in Git, and say when there is none — done
  - TASK 1: Fall back to Git in the design lookup — done
  - TASK 2: Print one line when no design was found, and refresh the installed copies — done
- Group 2: Landing review findings — this group
  - TASK 3: Prefer a finished design over a draft, and keep the month folder of the design — open

### Skills to read

None.

## The work

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Prefer a finished design over a draft, and keep the month folder of the design
  - **UPDATE:** `designDoc` in `.bkit/core/engine/commands/workflow/fids.ts`: look for a finished design on disk, then on the ref, then for a draft on disk, then on the ref; `--month` first, else the newest folder, in each look
  - **UPDATE:** `devRef` in `.bkit/core/engine/commands/workflow/fids.ts`: exported, so the month comes from the same ref as the design
  - **UPDATE:** `fidsCommand` in `.bkit/core/engine/commands/workflow/fids.ts`: the `design` verb's summary states the new order
  - **UPDATE:** `startFromPrompt` in `.bkit/core/engine/commands/workflow/workflows.ts`: when `monthBuckets` finds no log folder on disk, take the first month of `monthBucketsFromRef` on `devRef`, else `resolveMonth` as today
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the sentence that defines `{YYYYMM}` names the folder on the ref
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated with `pnpm cli:sync`, never edited by hand
  - **READ:** `resolveMonth` in `.bkit/core/engine/commands/workflow/locks.ts`: not edited; two folders on disk still exit `7`
  - **READ:** `docs/testing.md`: § Tiers this project has: real Git in a temporary checkout, with no mock of Git
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both planned tests pass; `fids.test.ts`, `workflows.test.ts` and `tools/cli-doc.test.ts` pass; `pnpm build` has rebuilt `dist/`; `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered the installed copies and `bkit check` reports no drift; `pnpm bkit:text:ceiling check` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design takes a finished design on origin/dev before a draft on disk` fails on `promoted: false` and the draft's path (also asserts a finished design on disk winning over one on the ref, and a draft on disk winning over a draft on the ref)
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan takes the design from origin/dev when local dev is behind` fails on `month` being the current month instead of `202607`, with the design's log folder in `202607` on `origin/dev` (keeps every assertion it has; also asserts exit 0 and the same `month` from a new `workflows start` after local `dev` has caught up)

<!-- bkit:task 3 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Fall back to Git in the design lookup — `.bkit/core/engine/commands/workflow/fids.ts`, `.bkit/core/engine/commands/workflow/plan-versions.ts`, `.bkit/core/.bkit/cli.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `fids design` returns its own design with exit `0` from `origin/dev` when local `dev` is behind | Unit | `.bkit/core/engine/commands/workflow/fids.test.ts` | 1 |
| `fids design` returns a `Parent design` link and a named audit path with exit `0` from `origin/dev` when missing on disk | Unit | `.bkit/core/engine/commands/workflow/fids.test.ts` | 1 |
| `fids design` exits `1` when no design exists in either place, and `7` when a linked design is absent everywhere; without `origin/dev` it reads `dev` | Unit | `.bkit/core/engine/commands/workflow/fids.test.ts` | 1 |
| A plan `workflows start` takes the design from `origin/dev` when local `dev` is behind, and the plan worktree holds the file | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A plan `workflows start` prints one line in `advisories` when no design was found, and none when one was | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `fids design` takes a finished design on `origin/dev` before a draft on disk, and a draft on disk before one on the ref | Unit | `.bkit/core/engine/commands/workflow/fids.test.ts` | 3 |
| A plan `workflows start` takes the design and its month folder from `origin/dev` when local `dev` is behind | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |

### Planned tests taken over from earlier tasks

- TASK 3 `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan takes the design from origin/dev when local dev is behind` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists

## Deviations

Instructions from the manager of this run (managed run #1147):

- `designDoc` returns early when the checkout has no `docs/plans` folder. The fallback to Git must work there too. Cover it inside one of the planned tests.
- The line in `advisories` is right, and so is leaving `bkit-plan.md` alone. Its test belongs in `workflows.test.ts`.
- The branch starts on purpose from the branch of #1004 at `c8c819a52`. Everything between `origin/dev` and `c8c819a52` belongs to #1004: do not change, review or repair it. The changes of #1009 are those after `c8c819a52`.
- Another build is changing `namedFid` in `fids.ts` and the branch words in `workflows.ts` right now. Leave both alone.
- Allowed files: those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Generated files may change exactly as the generators write them. Anything else: stop and report the file, the exact change and the reason.
- Do not change `.husky/pre-push`.
- Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.
- This machine runs as `root` and has no `direnv`. Put no prefix in front of the repo's own test commands. Auto mode may refuse `pnpm bkit:generate`: then report it. Report any refusal word for word, and never try the refused thing another way.
- Never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`.
- Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started.
- Delete only by a full literal path, never through a variable.
- Never run `git stash`, `git reset --hard`, `git clean`, `git rebase`, a push or a commit.
- Start each test run once. If a check is red only from timeouts, rerun it once.
- Read every doc sentence you added or changed once more against the code, whole.

Group 2 only (manager, 2 January 2027):

- Files allowed: `fids.ts`, `workflows.ts`, their two test files, the rebuilt `dist/`, the plan, the ledgers and the docs that describe the lookup, with the copies the repo's generators write. No new flag, exit code or protected file. If a fix needs more than that, stop and say so.
- With local `dev` current nothing changes. A finished design on disk still wins.
- At most 60 words may be added in all to agent-read text.
