Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1169-cut-hardening-stops-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown" | taken-over | taken over from TASK 9 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 182830ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 3721ms
     ✓ isolates two overlapping executed gates sharing requested output paths 5132ms
     ✓ keeps a queue-only contender from changing another gate's evidence 3906ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 5494ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 9854ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 3945ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1927ms
     ✓ uses tested on a local formal row with no source discriminator 5359ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 10900ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 10367ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 14153ms
     ✓ diagnostic comparison runs each unchanged failed file once 4059ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 2828ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1697ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 2217ms
     ✓ cannot verify a comparison when the runner edits the tracked source 3454ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 4957ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 2448ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 10664ms
     ✓ does not attribute a later report generation to the original suite 4371ms
     ✓ compares distinct classes in one file with one runner invocation 4867ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 8961ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2559ms
     ✓ keeps gate generations separate across resume and reused log retries 4766ms
     ✓ recognizes passing reports and custom logs by captured provenance 3242ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 7398ms
     ✓ rejects source edits and unsafe generated output claims 9605ms
     ✓ invalidates passing observations when source or capture changes during comparison 3936ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 2080ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 566ms
     ✓ a failing file absent at the base commit is the branch's 357ms
     ✓ an undeclared bkit:test:file reads unknown 427ms
     ✓ a failed base install reads unknown and removes the worktree 481ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 549ms
     ✓ copies the worktreeCopy entries into the base checkout 410ms
     ✓ a base file run that writes no report reads unknown 407ms
     ✓ a CI run that cannot settle the base falls back to the local run 2478ms
     ✓ a pull_request-event CI run at the base sha does not settle none 461ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 443ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 414ms
     ✓ the base test run does not inherit the hooks-off git config 405ms
     ✓ adopt follows the run's runtimeWorktrees 886ms
     ✓ preserves pinned plain base numbers and nested-report case order 2152ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1759ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 4045ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 2187ms
     ✓ refuses to overwrite a symlink target at --out 2009ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 935ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1697ms

 Test Files  1 passed (1)
      Tests  54 passed (54)
   Start at  11:23:48
   Duration  183.90s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-YmFCh9/junit.xml
```
