Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL`: Vale names both failing lines (`993:1012`, `959:1344`), the sentences are traced to base commit 724848c61, and dev's fix d423cd53b gives the exact replacement text.

## CI Run

NOT CHECKED: the failure is the local gate `pnpm bkit:gate:static-unit-integration` (`run-tests-1.md`), and `origin/feat/1036-build-resume-commits` does not exist, so no remote run covers this branch.

## Prior Attempts Reviewed

None

## Prior Knowledge

kn-lint-prose-gitignored-styles-silently-disable-gate-in-worktrees: in a worktree `bkit:lint:prose` restores the gitignored `.vale/styles/write-good` before it lints — applied as evidence that the two errors are real rule hits, not a worktree artefact (the log shows `... absent (fresh checkout or worktree) - restoring`).
kn-29-bkit-lints-itself-with-a-narrower-lint-prose-than-it-ships: bkit's own `bkit:lint:prose` globs differ from what consumers get — applied as a check that `.bkit/core/.bkit/*.md` and `docs/*.md` are inside bkit's own prose globs (confirmed in `package.json:77`).

## Related Issues

- #958 — Agents and the orchestrator write their own .md files; the engine checks and counts (CLOSED)
- #1036 — A build resume commits the failed run's record, not its refused edits (OPEN)

## Failures

One failing stage, two errors, one shared cause:

- `pnpm bkit:lint:prose` → `.bkit/core/.bkit/workflows.md` `993:1012  error  Don't start a sentence with 'So '.  write-good.So`
- `pnpm bkit:lint:prose` → `docs/testing.md` `959:1344  error  Don't start a sentence with '; so '.  write-good.So`
- Summary line: `✖ 2 errors, 0 warnings and 0 suggestions in 152 files.`, `passed: false`.

`typecheck`, `lint`, `format:check` and `format:tables:check` passed before it. Because the gate chains stages with `&&`, `bkit:slop:delta`, `test:coverage:unit`, `bkit:test:bats`, `bkit:test:awake` and `test:integration` never ran; their state is unknown (Hypothesis 4).

## Root Cause

- **Proximate cause:** two sentences join clauses with "So" / "; so", which Vale rule `write-good.So` reports as an error: `.bkit/core/.bkit/workflows.md:993` (bullet "Resume into a red-gate pause") and `docs/testing.md:959` (row for `commands/workflow/decisions.test.ts`).
- **Origin:** both sentences arrived with 724848c61 `feat(958-agents-orchestrator-write)`, which is in this branch's base. This branch's edits do not touch either line (its hunks are at 1366 and 966). Dev fixed both in d423cd53b `docs(958-agents-orchestrator-write): two sentences pass the prose check`, which is not an ancestor of `HEAD`.
- **Design fragility:** a branch cut from dev inherits any static-gate failure dev holds, and its first gate run fails on text the branch never wrote.
- **Contributing factor:** dev carried a commit that fails `bkit:lint:prose`. Why that commit passed its own gate was not investigated here (out of scope, see Out-of-Scope Recommendations).

## Rot Signals

None

## Recommended Remediation

Both files are in scope: the plan lists `.bkit/core/.bkit/workflows.md` and `docs/testing.md` under `#### [MODIFY]`. Use dev's exact wording so the later merge with dev sees identical lines on both sides.

1. `.bkit/core/.bkit/workflows.md:993`, bullet "Resume into a red-gate pause". Replace
   `So when the checked file holds items against a `Stop` loop question, or no item against a `Decide` one, check exits 6 after the one fix and the run ends in the **Failure Path**.`
   with
   `A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**.`
2. `docs/testing.md:959`, row for `commands/workflow/decisions.test.ts`. Replace
   `header line; so a later `decision-counts` row finds no answer,`
   with
   `header line, which leaves a later `decision-counts` row with no answer,`
3. Re-render the mirror: in the worktree, run `bkit upgrade` (`package.json` maps `bkit` to `node dist/cli.js`; the plan's equivalent is `pnpm tsx .bkit/core/engine/cli.ts upgrade`). Never edit `.bkit/workflows.md` by hand. Expect `.bkit/workflows.md` line 993 and the `".bkit/workflows.md"` hash in `.bkit/version` to change. Check `git status` afterwards: any other rewritten file comes from source edits the branch has not rendered yet; leave it in place and report it.

Do not edit any other sentence: the plan's constraint `No workflow or prompt text changes` holds, because `.bkit/core/.bkit/` is outside the text ceiling's folders (`scripts/gate/bkit-text-ceiling.mjs:37` counts only `.bkit/core/prompts` and `.bkit/core/workflows`).

## Out-of-Scope Recommendations

- `.husky/` pre-commit / pre-push and the commit path of 724848c61 (dev): find out why a commit that fails `bkit:lint:prose` reached dev, since every branch cut from it now fails its first gate run. This is a finding for the owner, not part of this build.

## Blast Radius

- `.bkit/workflows.md` (rendered mirror, read by agents): one sentence changes to dev's wording. Compatible: same meaning, identical to dev.
- `.bkit/version` (`canonicalHashes` read by `bkit check` drift detection): the `".bkit/workflows.md"` hash changes. Compatible: `bkit upgrade` writes it, so drift stays clean. The branch already changed this hash line before the fix (`89e1cc23...` → `99fa3ad0...`), so it differs from dev's line either way; re-run `bkit upgrade` after the merge.
- `pnpm bkit:text:ceiling check` (plan constraint): unaffected, because it counts only `.bkit/core/prompts/*.md` and `.bkit/core/workflows/*.md`.
- Later merge with dev: compatible. The branch's own hunks in both files (1366, 966) do not overlap dev's (993, 959), and identical replacement text merges cleanly.

## Suggested Tests

None new. The failing check is the prose gate itself (`write-good.So`), which already guards this class. Adding a test that pins either sentence would encode wording as behaviour, which `docs/testing.md` warns against for prose.

## Verification Commands

```bash
cd "/Users/christian/Documents/GitHub/bkit/.worktrees/1036-build-resume-commits"
grep -c 'So when the checked file' .bkit/core/.bkit/workflows.md .bkit/workflows.md   # expect 0 and 0
grep -c 'header line; so a later' docs/testing.md                                     # expect 0
diff <(git show dev:.bkit/core/.bkit/workflows.md | sed -n '993p') <(sed -n '993p' .bkit/core/.bkit/workflows.md)   # expect no output
grep -F -c 'header line, which leaves a later `decision-counts` row with no answer,' docs/testing.md                # expect 1
pnpm bkit:lint:prose            # expect passed: true, 0 errors
node dist/cli.js check          # expect no drift on .bkit/workflows.md / .bkit/version
pnpm bkit:text:ceiling check    # expect pass
git status --short              # expect only the two sources, .bkit/workflows.md, .bkit/version (plus the run's log files)
```

The full gate (`pnpm bkit:gate:static-unit-integration`) is then rerun by the build workflow's run-tests step, which is the first time `bkit:slop:delta`, unit, bats, awake and integration run on this branch.

## Hypotheses

### Hypothesis 1: This branch's own edits introduced the two write-good.So errors

#### Reason

The gate failed only at `pnpm bkit:lint:prose`, and the plan lists both flagged files (`.bkit/core/.bkit/workflows.md`, `docs/testing.md`) as MODIFY targets for TASK 2.

#### Act

`git show ce7e5b5c8:<file> | grep -c` on the merge base for both sentences; `git diff -U0 ce7e5b5c8 HEAD -- .bkit/core/.bkit/workflows.md docs/testing.md | grep '^@@'`.

#### Observe

Merge base counts: `1` and `1`. Branch hunks: `@@ -1366 +1366 @@ All phase workflows run in ...` and `@@ -966 +966 @@ Tests that compare against text an older bkit shipped ...`. Flagged lines are `993:1012` and `959:1344`.

#### Result

REFUTED — both sentences already sit in the merge base; the branch edits lines 1366 and 966 only.

### Hypothesis 2: The errors are inherited from the dev base and dev has since fixed them

#### Reason

The orchestrator's run note says dev held two `write-good.So` errors and fixed them.

#### Act

`git log -S` for each sentence; `git show --stat d423cd53b`; `git show dev:<file> | grep -n -o` for dev's wording; `git merge-base --is-ancestor d423cd53b HEAD`.

#### Observe

Both sentences: `724848c61 2026-11-20 04:40:13 +1000 feat(958-agents-orchestrator-write): agents write their own reports and the engine checks them`. Dev fix: `d423cd53b docs(958-agents-orchestrator-write): two sentences pass the prose check`, stat `.bkit/core/.bkit/workflows.md | 2 +-`, `.bkit/version | 2 +-`, `.bkit/workflows.md | 2 +-`, `docs/testing.md | 2 +-`. Dev line 993: `A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**.` Dev line 959: `header line, which leaves a later `decision-counts` row with no answer,`. `ancestor=1` (fix not in HEAD).

#### Result

CONFIRMED — the base commit 724848c61 introduced both sentences; d423cd53b on dev rewrites them and is not in this branch.

### Hypothesis 3: The failure is a worktree prose-gate artefact (missing Vale styles), not real rule hits

#### Reason

Knowledge row `kn-lint-prose-gitignored-styles-silently-disable-gate-in-worktrees` records that the gitignored `.vale/styles/write-good` is absent in every worktree.

#### Act

Read `run-tests-1.md`.

#### Observe

`[bkit-ci] .vale/styles/write-good absent (fresh checkout or worktree) - restoring` followed by `993:1012  error  Don't start a sentence with 'So '.  write-good.So` and `959:1344  error  Don't start a sentence with '; so '.  write-good.So`, `✖ 2 errors, 0 warnings and 0 suggestions in 152 files.`

#### Result

REFUTED — the styles were restored and Vale reported two real rule hits on text that matches the flagged sentences.

### Hypothesis 4: Later gate stages also fail and are hidden behind the prose failure

#### Reason

`bkit:gate:static` chains its checks with `&&`, so the first failure stops the rest.

#### Act

Read the command chain in `run-tests-1.md`.

#### Observe

`pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta`, then `pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake` and `pnpm test:integration`. No output for any stage after `bkit:lint:prose`.

#### Result

INCONCLUSIVE — `bkit:slop:delta`, unit coverage, bats, awake and integration never ran; their state is unknown until the next gate run.

### Hypothesis 5: Applying dev's exact wording creates a merge conflict with this branch

#### Reason

The run note asks for dev's exact wording to keep the merge clean; the branch also edits both files and the rendered mirror.

#### Act

Compared branch hunks with dev's hunks; `git diff -U0 ce7e5b5c8 HEAD -- .bkit/version`; `grep -n 'version\|workflows.md' .gitattributes`.

#### Observe

Branch hunks at 1366 / 966, dev hunks at 993 / 959. `.bkit/version` on the branch: `-    ".bkit/workflows.md": "89e1cc23..."` / `+    ".bkit/workflows.md": "99fa3ad0..."`. `.gitattributes` grep printed nothing.

#### Result

REFUTED — identical text on both sides merges cleanly in both source files and the rendered mirror; the `.bkit/workflows.md` hash line in `.bkit/version` already differs between branch and dev before this fix, so that line conflicts either way and is regenerated by `bkit upgrade` after the merge.
