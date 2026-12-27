Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 20 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity's swarm plan.json write is not held" | taken-over | taken over from TASK 10 and passing after its rewrite: changed hands, not proven failing |
| 21 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold" | taken-over | taken over from TASK 13 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 417ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

 ✓ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (392 tests) 113614ms
   ✓ gateguard behaviour parity — advisory content (210)
     ✓ codex (42)
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 339ms
     ✓ antigravity (42)
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 322ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 351ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 319ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 348ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 333ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 331ms
   ✓ gateguard behaviour parity — template copies (45)
     ✓ claude: a consumer's .bkit/templates/.vale.ini is not a gate config 353ms
     ✓ claude: a consumer's root .vale.ini is a gate config 323ms
     ✓ claude: bkit's own .bkit/templates/prettierignore.example sample is a gate config 341ms
     ✓ claude: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 319ms
     ✓ cursor: a consumer's root .vale.ini is a gate config 403ms
     ✓ cursor: bkit's own .bkit/templates/.vale.ini is a gate config 313ms
   ✓ gateguard behaviour parity — dedup (10)
     ✓ antigravity: a different file in the same session warns again 399ms
   ✓ gateguard behaviour parity — state folders (21)
     ✓ cursor: another user's shared folder does not cost the session its dedup 360ms
     ✓ cursor: deny mode with an unwritable state folder never blocks the retry 480ms
     ✓ codex: dedup state lives in a per-user folder 315ms
     ✓ codex: deny mode with an unwritable state folder never blocks the retry 418ms
     ✓ antigravity: dedup state lives in a per-user folder 346ms
     ✓ antigravity: another user's shared folder does not cost the session its dedup 579ms
     ✓ antigravity: an unwritable state folder still delivers the checklist 370ms
     ✓ antigravity: deny mode with an unwritable state folder never blocks the retry 365ms
   ✓ antigravity deny-once delivery — retry folder (3)
     ✓ another user's shared retry folder does not cost the checklist 357ms
   ✓ gateguard structural parity (21)
     ✓ codex advises on the *** Move to: target of a renaming patch 681ms
   ✓ gateguard parity — documented deviations (4)
     ✓ blocking is expressed differently per host but means the same thing 566ms
     ✓ Antigravity delivers the checklist by denying the first edit once; the retry passes 399ms
     ✓ malformed stdin is a CJS-hook concern only 376ms
   ✓ codex gateguard — complete-block batching (2)
     ✓ reserves notices inside conservative host budgets 516ms
     ✓ acknowledges only complete selected blocks on verified routes 648ms
   ✓ codex gateguard — complete patches and shell (1)
     ✓ routes Codex complete patches and initial shell commands 1912ms
   ✓ gateguard parity — rendered shell advice (3)
     ✓ keeps rendered classification advice and acknowledgement equivalent 9584ms
     ✓ keeps a fetch-plus-edit command advised within each host budget 1477ms
     ✓ bounds rendered cold-start time and complete response size 8138ms
   ✓ edit tiers › a live hook or permission file edit is a hard deny on all five hosts 3105ms
   ✓ edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny 2696ms
   ✓ edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file 4679ms
   ✓ edit tiers › a ledger hand edit is a hard deny 2512ms
   ✓ edit tiers › a .github/workflows edit is refused once, then runs 3211ms
   ✓ edit tiers › a write in a system temp folder is refused once, then runs with no checklist 3254ms
   ✓ edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist 3686ms
   ✓ scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does 1235ms
   ✓ scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts 1111ms
   ✓ scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host 419ms
   ✓ edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other 1637ms
   ✓ edit tiers › an absolute path to a ledger or live file is a hard deny from a subfolder 2371ms
   ✓ shell advice › a shell edit from a subfolder acknowledges the file the edit tools name 3183ms
   ✓ scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 3288ms
   ✓ each host exempts only its own plan file 2393ms
   ✓ Antigravity's swarm plan.json write is not held 1252ms
   ✓ Antigravity holds another conversation's swarm plan.json and Windows cross-drive plan.json paths 487ms
   ✓ a Codex subagent gets its own first-edit checklist 810ms

 Test Files  1 passed (1)
      Tests  392 passed (392)
   Start at  17:13:19
   Duration  114.76s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-5E8Rcf/junit.xml
```
