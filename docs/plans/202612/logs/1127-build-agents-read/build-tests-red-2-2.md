Enforced: true
Red: 2
Accepted: 2
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 2

Plan: `docs/plans/202612/1127-build-agents-read-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/commands/workflow/skills.test.ts` "retains dotted skill rows from current install bullets and linked Markdown reads" | red | failure: expected '\| folder.name \| installed \| recommend…' to contain 'don\'t promote' |
| 7 | `.bkit/core/engine/commands/workflow/skills.test.ts` "recommends permanent when an earlier feature build-install-skills.md installed the skill" | red | failure: expected '## Pruned Skills\n\n\| Skill \| Status …' to match /keep-me[^\n]*don't promote/ |
| 7 | `.bkit/core/engine/commands/workflow/skills.test.ts` "ignores linked skill reads with dot-dot segments or paths outside the skill folder" | passed-accepted | passes; accepted by the tests step: readSkillsInBuild at skills.ts:73 already rejects dot-dot segments and requires the .agents/skills/<skill>/ prefix |
| 9 | `.bkit/core/engine/commands/workflow/skills.test.ts` "reports both prior build identifiers from current install bullets and current log filenames on resume" | passed-accepted | passes; accepted by the tests step: skills.ts:92 already keeps sorted unique priorBuilds and readLogs and the pinned bullet's path matches the existing install pattern |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/skills.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/skills.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/skills.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/skills.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read

 ❯ .bkit/core/engine/commands/workflow/skills.test.ts (22 tests | 2 failed) 1184ms
   ✓ ignores indented skill paths in historical install references 4ms
   × retains dotted skill rows from current install bullets and linked Markdown reads 27ms
   ✓ returns structured recommendations without an artifact and skips a missing registry 37ms
   ✓ reports both prior build identifiers from current install bullets and current log filenames on resume 152ms
   × recommends permanent when an earlier feature build-install-skills.md installed the skill 31ms
   ✓ ignores linked skill reads with dot-dot segments or paths outside the skill folder 16ms
   ✓ recommends permanent when a build-plan log in this feature read the skill and don't promote otherwise 16ms
   ✓ preserves existing pruned rows in ship-prune-skills.md when recommend and prune --artifact re-run on resume 91ms
   ✓ handles missing .agents/skills.md and failed removals across recommend and prune --artifact without editing .agents/skills.md 85ms
   ✓ rewrites the --artifact report with pruned and failed statuses while keeping prune JSON output unchanged 93ms
   ✓ bkit skills prune (10)
     ✓ uninstalls unlisted skills from the union of folders and lock keys, never bkit-* 101ms
     ✓ matches whole names only: a listed name inside a longer one does not keep it 66ms
     ✓ treats regex characters in a skill name literally 63ms
     ✓ skips the prune with a warning without .agents/skills.md, uninstalling nothing (exit 0) 16ms
     ✓ prunes by folders alone when skills-lock.json is unreadable, and says so 83ms
     ✓ reports a skill the CLI failed to uninstall, carries on with the rest, and exits 0 90ms
     ✓ stops calling a CLI that could not run (127) and lists what is left installed 40ms
     ✓ runs from the checkout top even when called from a subfolder 84ms
     ✓ does nothing when no skills are installed 15ms
     ✓ keeps bkit-* skills, from folders or the lock, even when .agents/skills.md does not list them 68ms
   ✓ helpers (2)
     ✓ listedIn treats - as part of a name 1ms
     ✓ installedSkills ignores files beside the folders 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/skills.test.ts > retains dotted skill rows from current install bullets and linked Markdown reads
AssertionError: expected '| folder.name | installed | recommend…' to contain 'don\'t promote'

Expected: "don't promote"
Received: "| folder.name | installed | recommend permanent | installed in earlier build(s) 1111-earlier |"

 ❯ .bkit/core/engine/commands/workflow/skills.test.ts:192:36
    190|     expect(row(result.text, name)).toContain("recommend permanent");
    191|   for (const name of ["folder.name", "bare.name", "indented.name", "un…
    192|     expect(row(result.text, name)).toContain("don't promote");
       |                                    ^
    193|   expect(result.text).toContain(
    194|     "| old.name | pruned | recommend permanent | read by earlier task …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/skills.test.ts > recommends permanent when an earlier feature build-install-skills.md installed the skill
AssertionError: expected '## Pruned Skills\n\n| Skill | Status …' to match /keep-me[^\n]*don't promote/

- Expected:
/keep-me[^\n]*don't promote/

+ Received:
"## Pruned Skills

| Skill | Status | Recommendation | Reason |
| --- | --- | --- | --- |
| ignore-me | installed | don't promote | No prior installation or current build read |
| keep-me | installed | recommend permanent | installed in earlier build(s) 1111-earlier |
"

 ❯ .bkit/core/engine/commands/workflow/skills.test.ts:362:20
    360|     const r = await skillReport(cwd, "recommend");
    361|     expect(r.code).toBe(0);
    362|     expect(r.text).toMatch(expected);
       |                    ^
    363|     expect(r.text).toMatch(/ignore-me[^\n]*don't promote/);
    364|     expect(called()).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 20 passed (22)
   Start at  23:02:48
   Duration  1.57s (tests 93%, setup 3%, import 2%, transform 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-qLcYLO/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
