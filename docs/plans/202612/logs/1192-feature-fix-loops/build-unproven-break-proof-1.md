Verdict: PASS

Each of the three behaviours, broken on its own, made the test fail on the assertion meant for it. The proof comes from breaking the finished code on purpose. The plan's own route, running the test on the code before the feature, does not show it (see below).

Test: `.bkit/core/engine/commands/workflow/decisions.test.ts:5801`, on a copy of `4601282ee`. Every source change is in `.bkit/core/engine/commands/workflow/decisions.ts` of that copy.

Unchanged source: 1 passed, before and after the breaks. The source was byte-identical once restored.

## The three behaviours

<!-- prettier-ignore -->
| Broken behaviour | Source line changed | Failing assertion | Message |
| --- | --- | --- | --- |
| (a) A resumed `decisions check` drops `at the raised tier` | `1328`: `check` removes those words from what it shows; `counts` is untouched | `5810`: `expect(resumed.json.show).toEqual(initial.json.show)` | `expected [ Array(14) ] to deeply equal [ Array(14) ]`: expected `A) Try again — one more fix round runs at the raised tier`, received `A) Try again — one more fix round runs` |
| (b) `debugLoopQuestion` recommends `Stop` for `debug.fix` while rounds remain | `288`: `recommended` is always `"Stop"` | `5888`: `expect(result.json).toMatchObject({...})`, `Fix` case | `recommended`: expected `"Try again"`, received `"Stop"`; trend `stuck` |
| (c) `debug.soak` no longer stays at `Stop` | `287`: `raised` no longer requires `loop.point === "fix"` | `5888`, same assertion, `Soak` case; the three `Fix` cases before it passed | `recommended`: expected `"Stop"`, received `"Try again"`; `raised`: expected `false`, received `true` |

## Extra breaks, to check the result does not depend on how I broke it

<!-- prettier-ignore -->
| Broken behaviour | Source line changed | Failing assertion |
| --- | --- | --- |
| (a) `raised` is not saved on the `decision-counts` row | `1514` | `5812`: the row lacks `raised: true` |
| (b) `raised` is off for `debug.fix` | `287` | `5888`: `raised` and `recommended` both wrong |
| (b) Only the printed `Recommended:` line says `Stop` | `311` | `5896`: text lacks `Recommended: B) Try again — step 7:` |
| (c) `debug.soak` recommends `Try again`, `raised` still false | `288` | `5888`, `Soak` case: `recommended` wrong |

## The plan's route: the test on `330a4034864a88516d550d61b0dab21729b77e00`

- **Why the replay could not load it:** the test file imports `blockHash` from `./test-identity`, and `test-identity.ts` does not exist at that commit. Vitest stops with `Cannot find module '/.bkit/core/engine/commands/workflow/test-identity'` and runs 0 tests. The file also imports `EXIT_OWNER_ONLY`, which `decisions.ts` does not export there; that one does not stop loading. This test's body uses neither.
- **Can it run without changing an assertion?** Yes. I copied `test-identity.ts` from `4601282ee` into the old copy and changed nothing else. The test loads and fails at `5805`, `expect(initial.json.loopRecommended).toBe("Try again")`: `expected 'Stop' to be 'Try again'`.
- **Is that a fair proof of (a), (b) and (c)?** No. It is a real failure caused by the missing feature, but it is the first `build.tests` check. The test stops there, before the resume, `debug.fix` and `debug.soak` checks. This matches what `build-test-proof-1.md` says about the earlier version of the test.
- **Can the old code reach them?** Not fairly.
  - (a): the old code never writes the words, so a resume has nothing to drop.
  - (b): with the first half cut out, which edits the test, the first `Fix` case fails because `recommended` and `raised` do not exist in the old output. The old text does recommend `Stop`, but the assertion reports missing fields, not a wrong recommendation.
  - (c): the old code already recommended `Stop` for soak in its text, so there was no fault to catch.

## What this does and does not show

It shows the current test catches each planned fault. It does not show that anyone saw this test fail for those reasons before the feature was written; the saved record for that is still `vacuous` / `taken-over`.

Tier run: unit, this one test only. All work was in copies under `tmp/proof-1192/`; no branch or worktree was changed.
