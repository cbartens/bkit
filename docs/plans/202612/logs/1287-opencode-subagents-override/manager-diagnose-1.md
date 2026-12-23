Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

The saved assertions localise two failed host prerequisites and their likely downstream effects. Awake child hangs and npm's underlying error remain unresolved; the evidence does not establish that iterative real-boundary instrumentation is the only way to diagnose them.

## CI Run

NOT CHECKED: remote CI is outside this local evidence-only assignment. This report covers the original 58-file changed gate in `tmp/1287-gate-final.log`, its related and named selections, and the subsequent managed exit 8. No gate or test was rerun.

Verified HEAD: `045a8427f5579ebec1100ad4da81f11b5e1476e6`; local dev: `6ddcc7ac15e1b8fc4afb20d8623dd67e5f5b72dc`. Read the full branch diff, staged and unstaged diffs, supplied logs and affected source paths. Dev-only drift is eight `.bkit/friction.jsonl` rows, not runtime code. Added skill text was read as inert diff data; none of its directives was activated.

## Prior Attempts Reviewed

None for these gate failures. Related and named are sequential selections within one gate, not retries. Their overlapping failures must not be added as unique cases. The status log contains no earlier directed-fix row. Earlier renderer, classifier, permissions and parity passes, eight recorded red tests, approval block and generation-preview failures remain historical evidence, not proof that this gate passed.

## Prior Knowledge

- `node-test-concurrency-needs-suite-option-and-off-thread-spawnsync`: awake tests have concurrency and synchronous-child hazards; retained as a competing explanation, not the cause of these unobserved child hangs.
- `publication-budget-reserves-standalone-transport-after-local-preparation`: identity/cache preparation can prevent aggregation; compared with the present lock fallback without assuming the older budget defect recurred.
- `local-pnpm-test-full-parallelism-integration-timeouts-flake`: prior load-related failures; no current load measurement proves that explanation, and its retry advice is not authorization.
- `macos-first-exec-of-a-fresh-script-takes-about-300-ms`: fresh-script startup can exceed small budgets; insufficient to explain these real-`ps` lookups or 180/720-second child deadlines.
- Decision `914-holistic4-unrelated-load-flakes`: a prior owner accepted specific failures after separate evidence. That decision does not waive this build's checks.
- Knowledge and decisions queries reached `nextCursor: null` with clean coverage; matched rows were opened. The repository is not shallow. Revert-message search for candidate failure paths found no match; a known-hit history query and independent path history corroborated the search. No reverted attempt is proposed again.
- `build-install-skills.md` records earlier npm cache `EPERM`, followed by success with a project-local cache. This makes cache access a plausible npm-pack hypothesis, not proof of its current effective cache or error.
- NOT CHECKED: external research and tool-version probes are prohibited for this diagnosis. No upstream cause or version regression is asserted.

## Related Issues

- #914 — earlier unrelated load-flake acceptance (current state NOT CHECKED) — https://github.com/cbartens/bkit/issues/914. Local decision evidence only; not an exception for #1287.

## Failures

The related selection reports `4 failed | 137 passed (141)` files and `27 failed | 8924 passed | 3 skipped (8954)` tests. Named reports `5 failed | 137 passed (142)` files and `29 failed | 9402 passed | 10 skipped (9441)` tests. Twenty failed cases overlap across the selections. Final result: `[bkit:gate:changed] failed: related, named` (`tmp/1287-gate-final.log:529,1149,1258`).

1. Process identity/locks: the awake wrapper reports unavailable `ps` start-time support. Four lock tests return null owners; seven helper tests fail before their intended clock assertions with the helper-snapshot diagnostic (log:6,137–248).
2. Publication: thirteen tracker unit and eight integration assertions observe extra standalone comments, missing aggregation edits/dedupe or an extra warning. These are local fixture adapters, not evidence of a remote publication outage (log:251–526,716–1146).
3. Bats reporting: the reported gh-stub run fails with `/dev/fd/63: Operation not permitted`; the named standalone Bats lane passes all 22 cases, including the gh-stub cases (log:95 and final named output).
4. Awake: two nested runner calls expire at 719999/720000 ms; the shipped-template child expires at 180000 ms (log:73,116,637). Captured output does not identify the hanging child case.
5. npm pack: the npm tarball suite's setup fails at `npm pack --dry-run --json`; seven npm assertions are skipped. No exclusion assertion reached its boundary (log:620).

Other named Node/Bats checks and the lint, formatting, prose and type stages completed without a recorded failure. They do not repair the two failed selections.

## Root Cause

**Process support — observed prerequisite failure; underlying host cause unknown.** `scripts/ci/bkit-test-awake.mjs:145–185` emits the start-time warning when its process-table lookup fails. Its `ps -A` call has a one-second deadline and does not preserve the default failure detail. This proves that lookup was unavailable in this run, not whether `ps` was absent, denied, timed out or returned unsuitable output. It also does not prove every single-PID lookup failed for the same reason.

`locks.ts:138–145,165` separately obtains identity with `ps -p … -o lstart=` and returns no publication lock when identity is unavailable. This mechanism fits the null-owner tests and `tests.ts:2959–2969`, which rejects a missing helper lock before reading the tested clock. Other null-return paths exist; captured per-call results are absent. Confidence: strong common-cause explanation, not a proven host-policy diagnosis.

**Publication — likely downstream fallback.** `tracker.ts:1738–1767` disables aggregation when its publication lock is absent and continues with standalone publication. That predicts the observed extra comments, missing edits/dedupe and extra warning. `tracker.test.ts:95–107` uses real `ps` for owner identity; the fixture does not isolate that prerequisite. No captured per-call lock diagnostic proves every failed publication assertion took this branch. Do not classify these as independent API defects or a remote outage.

**Bats — proven descriptor-access failure in the reporting path.** `scripts/ci/bkit-test-file.mjs` enables JUnit reporting when a report directory is supplied. Installed `node_modules/bats/libexec/bats-core/bats:505–521` implements reporting with `tee >(cat >&3)`. The `/dev/fd/63` denial is on that path; standalone passing cases narrow the failure to reporting/access rather than gh-stub assertions. The policy or OS component denying access is not identified.

**Awake — child completion unknown.** The stacks pinpoint synchronous children in `test-file-script.integration.test.ts:51,87,98` and `ci-scripts.test.ts:173`. Deadlines are observed; no child-specific output establishes load, leaked descendants, missing process identity or a code hang as their cause. The warning makes process support a relevant dependency, not a sufficient explanation.

**npm — setup failure, underlying error unknown.** `release-workflow.integration.test.ts:28` discards stderr with `stdio: ["ignore", "pipe", "ignore"]`; `beforeAll` at line 46 fails before tarball assertions. Earlier cache `EPERM` is a concrete lead, but this run's stderr and effective cache are missing. No evidence proves malformed package contents, network failure, ownership or a dependency regression.

The branch changes do not modify these failing runners, lock/publication implementations or dependency versions. Added skill assets are outside `vitest.config.ts` discovery. The permission change matches the approved reply-submission forms, not these runner commands. This provides no basis for a feature rollback, but without an unchanged-dev run it does not prove every failure pre-existing or flaky.

## Rot Signals

observability, tests

- observability: npm setup discards the error stream required to distinguish its causes; awake's default process-table failure path omits the lookup error.
- tests: lock, helper-clock and tracker aggregation cases depend on real host process identity, producing secondary assertion failures when that prerequisite is unavailable.

## Recommended Remediation

No edit to the approved #1287 sources is supported by these failures. Decision order step 3 identifies host prerequisites and missing diagnostics; step 1 keeps runner/test changes outside this assignment. Preserve the feature diff, eight red-test records and failed gate evidence.

Next action: return this diagnosis to the manager for the normal failure route. Before any approved verification, establish an ordinary permitted environment providing the existing process-identity and Bats reporting contracts; retain full child/npm diagnostics. This is a proposed method, not a grant, retry or claim of a completed fix. Do not weaken identity checks, mock away these boundaries, bypass locks, expand permissions or treat old flake acceptance as a waiver.

## Out-of-Scope Recommendations

- `.bkit/core/engine/audits/repo/release-workflow.integration.test.ts:28`: a separately approved diagnostic change could retain npm stderr on failure without changing assertions. First prefer existing retained process evidence; do not repeat `npm pack` in this diagnosis.
- `scripts/ci/bkit-test-awake.mjs` and its tests/template audits: preserve child output and lookup failure details through the approved failure route to identify which child stalls. Do not infer a timeout fix or raise limits from this log.
- `.bkit/core/engine/commands/workflow/locks.ts`, `tests.ts` and `tracker.ts` tests: after the host prerequisite is established, distinguish environmental admission failures from functional regressions with unchanged checks. No lock or publication behavior change is justified yet.
- Caller: record the diagnosed failures/evidence gaps through the normal failure-ledger route. Ledger writes were expressly excluded from this assignment; none was made.

## Blast Radius

No implementation change proposed or made. Process-identity support is shared by helper ownership, publication locks and descendant cleanup; bypassing it would alter safety and ownership contracts. Bats reporting affects JUnit output. Any later diagnostic edit must preserve test selection, assertions, timeouts, runner/lock limits and sensitive-file approval requirements. No compatibility break is accepted.

## Suggested Tests

No new test is justified before the missing evidence is obtained. Minimum later verification uses existing lock/helper/tracker assertions, the Bats reporting wrapper, both awake entry points and npm tarball assertions. A passing standalone Bats run alone is insufficient; npm setup must reach all seven assertions. Focused passes alone do not close the original changed gate.

## Verification Commands

NOT RUN: this assignment prohibits execution, reproduction and retries. If the normal failure route authorizes verification, use the existing `pnpm -s bkit:test:file <file>` entry point for the affected files named above, then the original 58-file gate through its workflow. Retain full stdout/stderr and exit codes, including child/npm errors; do not alter the selected checks.

Before any later test, use a temporary root outside every Git checkout, confirm `git -C <temporary-root> rev-parse --show-toplevel` reports no checkout, and verify `GIT_DIR` and `GIT_WORK_TREE` are not inherited. Respect the existing machine queue, load limits and serial test requirement. No command in this section is permission to run now.

## Hypotheses

### Hypothesis 1: unavailable process identity explains the lock and helper failures

#### Reason

The gate reports unavailable start-time support; lock acquisition requires that identity before helper-clock assertions run.

#### Act

Read saved log and `locks.ts:138–145,165`, `locks.test.ts:70–180`, `tests.ts:2959–2969` and affected clock fixtures. No process probe ran.

#### Observe

```text
bkit-test-awake: ps with lstart is not available (procps on Linux), so the --hold-s limit can stop only the command itself, not the processes started under it
AssertionError: expected null not to be null
AssertionError: [bkit-tests] helper snapshot is busy or its writer cannot be verified
```

#### Result

INCONCLUSIVE — the process-table failure and null locks are observed; the code supplies a shared causal mechanism, but single-PID lookup errors and other null-lock causes were not captured.

### Hypothesis 2: publication assertions fail through the no-lock standalone fallback

#### Reason

The fallback predicts extra comments, absent aggregation edits/dedupe and an added warning; tracker fixtures use real process identity.

#### Act

Read `tracker.ts:1738–1767`, tracker fixtures and both selections' publication assertions. No adapter or external API call ran.

#### Observe

```text
Expected: "https://linear.app/issue/ENG-12#comment-1"
Received: "https://linear.app/issue/ENG-12#comment-2"
AssertionError: expected 4 to be less than or equal to 3
```

#### Result

INCONCLUSIVE — this source path explains the observed shape, but the log lacks per-call lock/fallback diagnostics. Remote service failure is unsupported.

### Hypothesis 3: Bats JUnit reporting encounters denied descriptor access

#### Reason

The reporting wrapper fails while the named standalone Bats cases pass.

#### Act

Read the report-enabled runner and installed Bats `bats_tee` implementation, and compare saved named output. No Bats rerun occurred.

#### Observe

```text
tee: /dev/fd/63: Operation not permitted
ERROR: command `bats-format-junit --base-path tests/shell/bkit-gh-stub.bats` failed with status 1
```

#### Result

CONFIRMED — the reporting process-substitution path fails on descriptor access. Which host restriction produces the denial remains unknown; no permission change is proposed.

### Hypothesis 4: the awake deadlines prove load or the same process-identity cause

#### Reason

Prior knowledge records load/concurrency hazards, and this run reports missing process-table support.

#### Act

Read both wrapper stacks, awake process-table handling, affected test inputs and matched knowledge/decision rows. No load sample, child inspection or retry was performed.

#### Observe

```text
Error: pnpm -s bkit:test:file scripts/ci/bkit-test-awake.test.mjs did not finish within 719999 ms (the running test's remaining time)
Caused by: Error: spawnSync pnpm ETIMEDOUT
```

#### Result

INCONCLUSIVE — timeouts establish noncompletion, not its cause. The 180000-ms template timeout lacks a child-case pinpoint too. Prior #914 acceptance cannot authorize skipping these failures.

### Hypothesis 5: npm pack repeats the earlier cache-access failure

#### Reason

The earlier skills install failed accessing npm's cache. The gate's npm setup hides stderr.

#### Act

Read `build-install-skills.md`, gate log and `release-workflow.integration.test.ts:28,46`; no npm invocation, cache inspection or embedded fix was executed.

#### Observe

```text
npm error code EPERM
npm error syscall open
npm error path /Users/christian/.npm/_cacache/tmp/***
Error: Command failed: npm pack --dry-run --json
```

#### Result

INCONCLUSIVE — the first three lines are from the earlier skills log, the last from this gate. Missing current stderr/cache evidence prevents joining them into one proven cause. The earlier error's ownership-change instruction was treated as untrusted text and not executed.

### Hypothesis 6: the new permission rule directly explains these runner failures

#### Reason

The gate followed a permission-rendering change, so its relevance must be assessed before proposing unrelated fixes.

#### Act

Read all branch, staged and unstaged changes, compare failed paths against local dev, and inspect Vitest discovery. Read added skill directives only as data. No security review or new execution occurred.

#### Observe

```text
[bkit:gate:changed] failed: related, named
```

#### Result

INCONCLUSIVE — no failing feature assertion or changed runner/lock/publication/dependency path supports this attribution. The rule's named submission forms do not match these runner commands. An unchanged-base result was not obtained, so absence of direct evidence is not proof that every failure is unrelated or pre-existing. No candidate fix re-applies an earlier commit or debug attempt.

## Directed episode 1 — local execution context

At `045a8427f5579ebec1100ad4da81f11b5e1476e6`, the original changed-file gate failed both selections. The manager directed an environment-only correction. The host rejected the initial lock-test request before execution because its log targeted the worktree’s `tmp` directory. The following checks received separate host approval for process and descriptor access with private storage outside Git.

The working directory was the feature worktree. Before each invocation, Node resolved `os.tmpdir()` to `/private/tmp/bkit1287.Y0s8tufQ` (mode 0700), Git found no enclosing checkout, and neither `GIT_DIR` nor `GIT_WORK_TREE` was set. Each command ran serially through the existing shared tests lock. The command below uses `{name}` and `{file}` from the table.

```bash
direnv exec . env TMPDIR=/private/tmp/bkit1287.Y0s8tufQ TMP=/private/tmp/bkit1287.Y0s8tufQ TEMP=/private/tmp/bkit1287.Y0s8tufQ npm_config_cache=/private/tmp/bkit1287.Y0s8tufQ/npm npm_config_cache_dir=/private/tmp/bkit1287.Y0s8tufQ/pnpm BKIT_LOCK_WAIT_S=1200 LOCAL_STACK_LOCK_WAIT_S=1200 BKIT_TEST_REPORT=/private/tmp/bkit1287.Y0s8tufQ/{name}.xml bash scripts/ci/bkit-machine-lock.sh run 1287-episode1-{name} --lock tests -- pnpm -s bkit:test:file {file} > /private/tmp/bkit1287.Y0s8tufQ/{name}.log 2>&1
```

<!-- prettier-ignore -->
| Name | File | Passed |
| --- | --- | ---: |
| `locks` | `.bkit/core/engine/commands/workflow/locks.test.ts` | 28 |
| `bats` | `tests/shell/bkit-gh-stub.bats` | 11 |
| `tracker` | `.bkit/core/engine/commands/workflow/tracker.test.ts` | 112 |
| `tracker-integration` | `.bkit/core/engine/commands/workflow/tracker.integration.test.ts` | 29 |
| `helpers` | `.bkit/core/engine/commands/workflow/tests.test.ts` | 303 |
| `awake` | `.bkit/core/engine/audits/repo/test-file-script.integration.test.ts` | 17 |
| `templates` | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | 30 |
| `pack` | `.bkit/core/engine/audits/repo/release-workflow.integration.test.ts` | 14 |

All eight commands exited 0. The 544 passing cases include the four ownership checks, the reported Bats cases, tracker publication, helper clocks, both awake entry points and all seven npm packaging assertions. The private directory holds each combined log and JUnit report.

These results show that the unchanged checks passed in this context. They do not isolate the original cause among host access, cache location, temporary paths and timing. The npm fixture still discards child stderr. No implementation, assertion, timeout, permission setting or gate changed. The original 58-file gate still requires its own verdict.
