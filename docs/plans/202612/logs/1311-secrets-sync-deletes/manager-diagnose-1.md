Verdict: FAIL
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning
The config mismatch is localised and its correction is concrete. The FAIL concerns the incorrect debug route, not an unknown runtime cause; iterative instrumentation is unnecessary.

## CI Run
NOT CHECKED: no CI failure was supplied or selected. The journal records `ciSelection.mode: local` and `reason: automatic-no-red`. No suite ran and this diagnosis requested no remote run.

## Prior Attempts Reviewed
None. The supplied 22-row status journal has setup, route and escalation calls, but no directed-fix or test-run row. The offline proof is the original reproduction, not a failed remediation retry.

## Prior Knowledge
Knowledge ledger: all 155 active winners scanned; clean coverage, no matching secrets-sync lesson. Decision ledger: all 1007 active winners scanned across six pages; clean coverage, no malformed lines.

- `719-cloud-router-secrets-bkit-prefixed`: the router reads BKIT-prefixed secret names — applied as the destination-name contract. Decision order step 2 decides the destination; step 3 confirms it in `.github/workflows/bkit-cloud.yml:145` and `:234`.
- `592-cloud-lane-disabled-in-bkit-repo`: historical decision to disable the cloud lane rather than provision credentials — applied as a limit on claims about live impact. Its older unprefixed-name description is superseded by the later 719 decision and current workflow. Current remote enablement was not checked.
- `cloud-router-prefixed-secrets-sync-mismatch`: existing HIGH, TRIAGED failure already records this same issue and correction. No new bug was discovered; the caller can attach this diagnosis to that existing key without creating another item.

Scar tissue: repository is not shallow. The candidate-file revert-message search and a second secrets-directory search for revert/back-out/rollback subjects returned no matches; a positive-control log returned five candidate-file commits, including `40de1947a`. This covers identifiable revert subjects in reachable local history, not unlabelled reversals or unfetched history.

Investigation limitations: Serena returned `Cannot extract symbols from file .worktrees/1311-secrets-sync-deletes/scripts/secrets/bkit-secrets.mjs. Active language servers: ['typescript']`; targeted text reads supplied the fallback. Initial combined documentation/ledger output was truncated; the pertinent documentation sections were read separately and ledger queries were completed with filtering before display. Unrelated documentation sections were not investigated. No dependency/version-shaped or upstream hypothesis surfaced, so version checks and external web research were not applicable.

## Related Issues
- #1311 — Secrets sync deletes the BKIT_ANTHROPIC_API_KEY repo secret (locally recorded TRIAGED; remote state not checked) — https://github.com/cbartens/bkit/issues/1311

NOT CHECKED: remote related-issue search is outside this local evidence-only assignment.

## Failures
The supplied `tmp/1311-dry-run.z5ZoHh/proof-1797854634921.txt` records a failed offline expectation: with a populated source, sync plans an unprefixed write and prefixed deletion. Both actual dry-run subprocesses exited 0; the fixture expectation failed. This is not a suite or CI failure.

The separate workflow failure is an incorrect route: `debug-error.md` explicitly stops the known fix before Step 3. `git diff dev...HEAD` contains workflow bookkeeping and a friction row, with no implementation change. Inspected HEAD: `f38a4c376d4230ceb23bac2576ad17a774eac1d9`, branch `feat/1311-secrets-sync-deletes`.

## Root Cause
At `scripts/secrets/bkit-secrets.config.mjs:56`, `ANTHROPIC_API_KEY: { to: "github", from: "BKIT_ANTHROPIC_API_KEY" }` gives the store the wrong destination name. `loadConfig` preserves the row key as the remote name (`bkit-secrets.mjs:547-559`). `runTarget` builds desired names only from populated sources and treats other unprotected live names as extras (`:646-669`). The cloud workflow consumes `secrets.BKIT_ANTHROPIC_API_KEY`, so the configured destination and consumer disagree.

The fragility is a separately maintained destructive mirror configuration and consumer naming contract. The stale adjacent `claude.yml` comment contributes to that drift. Membership in `optional` affects check warnings (`:751`), not preservation. The pre-existing source-of-truth policy deliberately permits deletion for an empty individual source when another desired source resolves; the mapping correction does not alter it.

The workflow root cause is separately localised: the catalog excludes a known fix with no failing suite/CI and no `[repro]`. Decision order step 1 blocks continuing under that incorrect premise; step 3 establishes the exclusion at `.bkit/workflows.md:70`.

## Rot Signals
config, docs-drift

- config: the destination at config line 56 disagrees with the actual workflow reads at lines 145 and 234; the offline proof shows destructive planned reconciliation.
- docs-drift: config line 55 describes the obsolete unprefixed routing and references `claude.yml`; the present consumer uses the prefixed name.

## Recommended Remediation
BLOCKED — the recorded debug route is inapplicable to this known correction with no failed suite or CI run. Return this diagnosis to the caller for the supported handover; this report grants no gate override or workflow release.

After the caller resolves that route, the concrete in-scope correction is limited to the sensitive file `scripts/secrets/bkit-secrets.config.mjs:55-56`: remove the stale adjacent comment and replace the mapping with `BKIT_ANTHROPIC_API_KEY: "github"`. This names the exact sensitive change for the caller to validate against direct owner approval; the diagnosis itself makes no change and does not treat a relayed answer as owner approval.

Keep the engine, template, workflow, protected list and real local sources unchanged. The supplied engine file is an investigation target; it needs no correction. The populated case is addressed by the new desired name. Empty-source deletion remains as documented and must remain explicit in the handoff.

## Out-of-Scope Recommendations
None. Preserving a remote secret despite an empty local source would change sync policy and is not part of this correction. No such change is proposed.

## Blast Radius
- `.github/workflows/bkit-cloud.yml:145,234`: compatible; the corrected destination matches the existing secret reads. No workflow edit is needed. Live cloud behavior was not exercised.
- GitHub secret plan: populated source selects the prefixed name; an existing unprefixed remote secret becomes an extra subject to the existing deletion policy. No inspected workflow consumes that unprefixed name. Remote consumers outside this repository were not checked; no live sync is authorized.
- Source resolution: compatible; `from` defaults to the new row name, still `BKIT_ANTHROPIC_API_KEY`, so source lookup is unchanged.
- Empty source: compatible with existing behavior; another populated mapped source permits deletion of the prefixed remote name. All mapped sources empty retains the existing deletion safeguard.
- State tracking: state keys include the destination name; an old unprefixed record cannot verify the prefixed destination. The resulting planned write is expected. No state or remote mutation occurs in dry-run mode.

## Suggested Tests
Reuse the supplied isolated fixture after the correction; do not add or edit protected tests for this bounded change. Assert that the populated case plans a prefixed write, no prefixed deletion and no unprefixed write. In the empty case with the other mapped source populated, explicitly retain and report the prefixed deletion. Both cases must retain exit 0 for the script, no attempted writes, no state file, no values in output, isolated HOME/PATH and the fake `gh` refusal fallback. The fixture itself exits 1 on the original populated mismatch; a later pass would prove only these offline cases, not a formal suite gate or live remote behavior.

## Verification Commands
For the remediator after the exact correction and supported handover:

```bash
BKIT_LOCK_WAIT_S=1200 LOCAL_STACK_LOCK_WAIT_S=1200 node tmp/1311-dry-run.z5ZoHh/verify.mjs
git diff --check
git diff -- scripts/secrets/bkit-secrets.config.mjs
```

The supplied fixture invokes the actual copied script as `node scripts/secrets/bkit-secrets.mjs sync --dry-run` in two fresh isolated directories. This diagnosis did not run these commands, a suite, a real sync or any live check. The bounded config import performed by that script checks its syntax. Keep sanitized before/after proof and report the unchanged empty-source deletion explicitly.

## Hypotheses

### Hypothesis 1: The destination name mismatch deletes the prefixed secret even with a populated source

#### Reason

The supplied config maps the prefixed source to an unprefixed destination, while the workflow reads the prefixed destination. This is the first code diagnosis, not a retry of an applied correction. No earlier directed-fix row or reverted correction was found. The proposed correction follows decision `719-cloud-router-secrets-bkit-prefixed` rather than reversing it.

#### Act

Read the supplied proof and fixture driver, inspected its fake `gh`, and traced `loadConfig`, `sourcesFor` and `runTarget` in the actual script. Checked workflow consumers by text search after the language server could not extract symbols from the worktree `.mjs` file. No fixture or live command was executed in this diagnosis.

#### Observe

Verbatim supplied proof:

```text
Populated source
ANTHROPIC_API_KEY — would write
BKIT_ANTHROPIC_API_KEY — would delete
Dry run exit 0. No write attempts or state file.
```

The script returns `from: s.from ?? name` in `loadConfig` and filters extras using `!isProtected(n) && !desired.some((d) => d.name === n)`.

#### Result

CONFIRMED — the row key is the remote name; correcting it to the prefixed name retains the same source lookup and puts the workflow-required name in the populated desired set. Post-change execution remains for the helper.

### Hypothesis 2: Renaming the row also preserves a remote value when its local source is empty

#### Reason

The requested correction must not silently promise changed empty-source semantics. The fixture keeps the other mapped source populated so the all-empty safeguard does not hide deletion.

#### Act

Read the empty-case proof, the desired-set construction and the deletion safeguard at script lines 646-700; checked `optional` use at line 751.

#### Observe

Verbatim supplied proof:

```text
Empty source
ANTHROPIC_API_KEY — empty in source
BKIT_ANTHROPIC_API_KEY — would delete
Dry run exit 0. No write attempts or state file.
```

The deletion safeguard is `const deletes = desired.length === 0 && scoped.length > 0 ? [] : extras;`.

#### Result

REFUTED — the correction changes naming only. An empty Anthropic source stays outside `desired`; with another mapped source populated, the remote prefixed name remains deletable. `optional` suppresses source-check warnings, not deletion. If all mapped sources are empty, the existing safeguard skips deletes; that additional case was inspected in code, not executed.

### Hypothesis 3: The recorded debug workflow can continue as a failed-suite remediation

#### Reason

The supplied error and journal describe an incorrect route, not a failing suite or failed CI run. The diagnosis must not convert offline proof into a formal gate result.

#### Act

Read the complete supplied status journal and error artifact, the requested `git diff dev...HEAD`, and `.bkit/workflows.md` section When to Run.

#### Observe

Verbatim error artifact:

```text
The manager stopped the debug run before Step 3 because the fix is known, no failing suite or CI run was identified, and the request omitted `[repro]`. No suite ran. The manager routed the config correction to a small-fix helper under `.bkit/workflows.md` § When to Run.
```

Verbatim catalog row:

```text
| `/bkit-debug` | Tests or CI are actually failing, and the cause is not already known. | Nothing is red and no `[repro]`. The request is new work. The fix is already known and there is no failure to reproduce. |
```

#### Result

REFUTED — continuing this route would rest on an incorrect workflow premise. The bounded config fix is concrete, but this diagnosis does not release workflow locks, authorize sensitive edits or bypass the supported handover.
