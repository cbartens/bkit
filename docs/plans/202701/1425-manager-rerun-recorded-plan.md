# A re-run's sentence names whoever its record names Implementation Plan

## Context

`bkit decisions route --rerun` always writes "the owner resumed the run" beside its record, also when the record says `by: manager` ([#1425](https://github.com/cbartens/bkit/issues/1425)). The records decide what the owner has approved, so the sentence must not name someone else.

## Narrative

The manager of a managed run tells a stopped build to run its red gate again, and the record of that re-run names the manager both in its `by` field and in its sentence.

## Success Criteria

- When the record of a directed re-run says `by: manager`, its sentence reads `Try again — the manager resumed the run, so the gate runs again first ({date})`.
- When it says `by: owner`, the sentence stays as it is today.

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The sentence of a re-run names the manager when the record does, and the owner otherwise | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| "who the record names. That already works where the `active` file exists, and the test `route --rerun in a bound managed run records Try again by manager with why rerun` in `decisions.test.ts` covers it. [#1391 — Cloud build workers on Claude that land on local dev](https://github.com/cbartens/bkit/issues/1391) makes the file a standing rule for cloud builds." | `Exempt` | #1391 |
| "Who the record names does not change (`managedRunFor`). Neither does the migration in `.bkit/core/engine/ledgers/`, which reads old rows." | `Exempt` | Stays as it is |
| Dropped: "**Item 1:** already built." [check this first] | `Exempt` | Already in `answerRerun` |
| Dropped: "**The blocker #1391:** the remaining item does not need it." | `Exempt` | #1391 |
| Dropped: "A marker of its own. One marker, from #1391, is enough." | `Exempt` | #1391 |

## Breaking Changes & Naming Review

None.

**Sensitive-file changes:**

- `.bkit/core/engine/commands/workflow/decisions.ts`: Task 1, in `answerRerun` only, `by` is worked out once and used for both the row and its sentence, so a `by: manager` row reads "the manager resumed the run"; the owner's sentence, who the record names, what counts as an approval and every refusal stay the same.
- `dist/commands/workflow/decisions.js`: Task 1, its built copy, written by `pnpm build`.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** suggested by the issue, copied verbatim: "The sentence names whoever the record names, and a test proves it for the owner and for the manager." It leaves out any change to who the record names. It gives up nothing that the Success Criteria ask for. Decision order: the smallest change that meets them (goal `Quality code out`).
- **How it was found:** "Seen on a real run, the cloud build of [#1318 — Protect the GitHub token in the Antigravity setup advice](https://github.com/cbartens/bkit/issues/1318). Confirmed by reading the code on 30 December 2026 and 1 January 2027."
- **Rule the fix follows:** "The fix follows the rules that already say who may answer what (`docs/decisions.jsonl` keys `1300-by-names-who-decided` and `1300-rerun-answers-only-through-route`)."
- **Rejected:** a `--by=manager` flag on `route --rerun`, which the first `docs/failures.jsonl` row of this bug suggested. The owner's 1 January 2027 plan change keeps one marker, the `active` file (goal `One home per fact`).
- **Assumption:** no code reads the sentence to learn who answered [check this first]. The text search found readers of the leading option label only (`Try again`, `Stop`, `Accept`, `Fix now`), and the full sentence only in tests. **If** the build finds code that reads who from the sentence → stop and report it.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — an engine command changes | `docs/architecture.md` § File placement | covered | None. |
| technology | `docs/technology.md` | yes — compiled output and test naming | `docs/technology.md` § Build & Output, § Conventions | covered | None. Task 1 rebuilds `dist/`. |
| security | `docs/security.md` | yes — the row records who decided | `docs/security.md` § Authorization; `docs/decisions.jsonl` keys `1300-by-names-who-decided`, `1300-rerun-answers-only-through-route` | partial | The document does not cover decision records. The two ledger rows do. Who may answer does not change. |
| testing | `docs/testing.md` | yes — one test-first unit test | `docs/testing.md` § Where tests live, § Which tier does a behaviour need?, § Unit, § Test first, § Key test files (the `commands/workflow/decisions.test.ts` row) | covered | That row says the `--rerun` sentence names the owner. Task 1 updates that clause only. |
| capabilities | `docs/capabilities.md` | yes — reuse search | `docs/capabilities.md` (searched for decision, managed and rerun) | none | No row covers the sentence. The Reuse Inventory records the code search. |
| data schema | `docs/data-schema.md` | no — no database | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| observability | `docs/observability.md` | no — no log name or span changes | none | none | None. |
| deployments | `docs/deployments.md` | no — no release or CI change | none | none | None. |
| noise and setup | `docs/noise.md`, `docs/setup.md` | no — no signal downgrade and no local setup change | none | none | None. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Name the record's author in the re-run sentence | `.bkit/core/engine/commands/workflow/decisions.ts` | `grep -n "answerRerun\|resumed the run\|managedRunFor"` on the file, `grep -rln "resumed the run"` over the repo, `grep -rn "\.answer\b" .bkit/core/engine`, `grep -n -i "decision\|managed\|rerun" docs/capabilities.md`; no framework built-in applies to this string | `answerRerun` already works out `by` from `managedRunFor` for the row, and the sentence ignores it | EXTEND | Work out `by` once and use it for both the row and the sentence |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: The sentence names whoever the record names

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

<!-- bkit:group 1 end -->
