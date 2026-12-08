Enforced: true
Red: 13
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1173-skip-gateguard-checklists-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder" | red | failure: isScratchPath is not defined |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is true for a path outside the repository" | red | failure: isScratchPath is not defined |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory" | red | failure: isScratchPath is not defined |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it" | red | failure: isScratchPath is not defined |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does" | red | failure: claude edit: expected '[bkit GateGuard] First edit to `notes…' to be '' // Object.is equality |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts" | red | failure: claude: tmp/docs/guide.md: expected '[bkit GateGuard] First edit to `guide…' not to match /\[bkit GateGuard\]\|First edit to\|New …/ |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host" | red | failure: claude: expected true to be false // Object.is equality |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › a write outside the repo is refused once, then runs with no checklist" | red | failure: claude #2: expected '[bkit GateGuard] First edit to `notes…' to be '' // Object.is equality |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › a Codex patch with a tmp/ target and a repo target advises only the repo target" | red | failure: expected '[bkit GateGuard] First edit to `scrat…' to contain 'app-real.ts' |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout" | red | failure: expected { …(2) } to deeply equal { …(2) } |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write naming a repo file and a tmp/ file lists only the repo file" | red | failure: expected [ 'src/a.md', 'tmp/b.md' ] to not include 'tmp/b.md' |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target" | red | failure: expected [ 'tmp/a.md' ] to not include 'tmp/a.md' |
| 3 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts" | red | failure: claude: tmp/ write: expected 'bkit guardrails: this command edits f…' not to contain 'edits files through the shell' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (48 tests | 7 failed) 566ms
   ✓ hold-once › an identical retry in the same session is allowed and marked retried 8ms
   ✓ hold-once › a different command or another session is refused again 4ms
   ✓ redactCommand › replaces tokens, KEY=value values and URL credentials 3ms
   ✓ hard tier › a --force-with-lease push is refused on every call 7ms
   ✓ hard tier › a --force-if-includes push is refused on every call 2ms
   ✓ hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused 4ms
   ✓ hard tier › sudo and doas are refused 2ms
   ✓ hard tier › publish, gh repo delete, text ceiling raise and manage end are refused 3ms
   ✓ hard tier › root deletes and root chmod are refused 3ms
   ✓ refuse-once tier › recoverable git commands are refused once 7ms
   ✓ refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once 4ms
   ✓ allow tier › git stash list and show are allowed anywhere 11ms
   ✓ allow tier › a bkit [skip ci] commit is not refused 5ms
   ✓ chained and wrapped forms keep their tier 4ms
   ✓ a command past the analysis limit is a hard deny with split advice 37ms
   ✓ a command past the parse deadline is refused once 3ms
   ✓ fetch tier › curl to an off-allowlist host is refused once 9ms
   ✓ secret tier › sending a .env file off the machine is a hard deny 4ms
   ✓ secret tier › a shell read of a .env file is refused once 19ms
   ✓ secret tier › a private-key content read is a hard deny on every host 3ms
   ✓ secret tier › an inline script or a grep pattern is not a file read; real reads still are 4ms
   ✓ secret tier › fixture commands that send .env values off the machine are hard denies 4ms
   ✓ lost-work tier › plain git restore and git clean are refused once, a forced clean is denied 3ms
   ✓ lost-work tier › one call checks each checkout once, however many places a cd leaves 4ms
   ✓ production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production 4ms
   ✓ production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production 4ms
   ✓ production tier › a push to a feature branch that tracks main is refused once 141ms
   ✓ production tier › an empty DEFAULT_BRANCH render reads as main 13ms
   ✓ production tier › no verdict is ask unless production, chat and a prompting host 101ms
   ✓ edit tiers › a shell redirect into a ledger file is a hard deny 5ms
   ✓ edit tiers › a numbered-descriptor redirect into a ledger file is a hard deny 3ms
   ✓ chained forms › a ledger or live-file write after a refused-once or production command is a hard deny 22ms
   ✓ production › matching, wildcard and tag-glob refspecs and --follow-tags are production 13ms
   ✓ production tier › gh release create is production 9ms
   ✓ edit tiers › a shell write to a live hook or permission file is a hard deny 14ms
   ✓ chained forms › a shell write into a live hook or permission file is a hard deny 7ms
   ✓ edit tiers › a ledger or live-file write from a subfolder resolves against the checkout's top folder 6ms
   ✓ edit tiers › rm, unlink, truncate, shred, mv, cp, tee and dd of a ledger or live file are hard denies 32ms
   ✓ edit tiers › an in-place edit under an unreadable folder keeps the push and refuse-once verdicts 7ms
   ✓ edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical 1ms
   ✓ production tier › the fixture lists of gh writes and reads keep their tiers 1ms
   × scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder 5ms
   × scratch › isScratchPath is true for a path outside the repository 1ms
   × scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory 2ms
   × scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it 1ms
   × scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout 7ms
   × scratch › a shell write naming a repo file and a tmp/ file lists only the repo file 5ms
   × scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder
ReferenceError: isScratchPath is not defined
 ❯ evalmachine.<anonymous>:496:10
 ❯ evalmachine.<anonymous>:497:3
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:64:13
     62|     queueMicrotask,
     63|   });
     64|   return vm.runInContext(script, context) as Record<string, any>;
       |             ^
     65| }
     66|
 ❯ isScratchPathOf .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:944:3
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:950:25

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › isScratchPath is true for a path outside the repository
ReferenceError: isScratchPath is not defined
 ❯ evalmachine.<anonymous>:496:10
 ❯ evalmachine.<anonymous>:497:3
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:64:13
     62|     queueMicrotask,
     63|   });
     64|   return vm.runInContext(script, context) as Record<string, any>;
       |             ^
     65| }
     66|
 ❯ isScratchPathOf .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:944:3
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:960:25

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/7]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory
ReferenceError: isScratchPath is not defined
 ❯ evalmachine.<anonymous>:496:10
 ❯ evalmachine.<anonymous>:497:3
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:64:13
     62|     queueMicrotask,
     63|   });
     64|   return vm.runInContext(script, context) as Record<string, any>;
       |             ^
     65| }
     66|
 ❯ isScratchPathOf .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:944:3
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:968:25

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/7]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it
ReferenceError: isScratchPath is not defined
 ❯ evalmachine.<anonymous>:496:10
 ❯ evalmachine.<anonymous>:497:3
 ❯ loadParts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:64:13
     62|     queueMicrotask,
     63|   });
     64|   return vm.runInContext(script, context) as Record<string, any>;
       |             ^
     65| }
     66|
 ❯ isScratchPathOf .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:944:3
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:980:25

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/7]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout
AssertionError: expected { …(2) } to deeply equal { …(2) }

- Expected
+ Received

  {
    "command": "echo x > tmp/notes.md",
-   "edit": false,
+   "edit": true,
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1008:57
    1006|   for (const command of ["echo x > tmp/notes.md", `echo x > ${outside}…
    1007|     const verdict = classifyShell(command, "claude", checkoutCtx(repo)…
    1008|     expect({ command, edit: verdict?.tier === "edit" }).toEqual({ comm…
       |                                                         ^
    1009|   }
    1010|   // a repo file still gets the edit verdict

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › a shell write naming a repo file and a tmp/ file lists only the repo file
AssertionError: expected [ 'src/a.md', 'tmp/b.md' ] to not include 'tmp/b.md'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1034:39
    1032|   expect(verdict?.tier).toBe("edit");
    1033|   expect(verdict?.edits?.targets).toContain("src/a.md");
    1034|   expect(verdict?.edits?.targets).not.toContain("tmp/b.md");
       |                                       ^
    1035| });
    1036|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target
AssertionError: expected [ 'tmp/a.md' ] to not include 'tmp/a.md'
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1049:39
    1047|   expect(verdict?.tier).toBe("edit");
    1048|   expect(verdict?.edits?.uncertain).toContain("unresolved-target");
    1049|   expect(verdict?.edits?.targets).not.toContain("tmp/a.md");
       |                                       ^
    1050| });
    1051|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯


 Test Files  1 failed (1)
      Tests  7 failed | 41 passed (48)
   Start at  14:22:22
   Duration  840ms (tests 90%, setup 7%, transform 2%, import 1%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NXn9xo/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (385 tests | 6 failed) 24070ms
   ✓ gateguard behaviour parity — advisory content (210)
     ✓ claude (42)
       ✓ first edit to an existing file gets the investigation checklist 46ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 41ms
       ✓ a gate-config path gets the weaken-the-gate advisory 45ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 42ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 38ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 37ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 39ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 41ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 39ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 39ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 38ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 36ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 35ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 36ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 37ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 107ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 115ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 45ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 42ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 43ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 40ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 37ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 38ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 43ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 42ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 42ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 42ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 41ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 38ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 35ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 35ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 35ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 35ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 36ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 36ms
       ✓ ordinary file README.md is not treated as a gate config 35ms
       ✓ ordinary file src/index.ts is not treated as a gate config 34ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 35ms
       ✓ mixed-purpose package.json is not treated as a gate config 35ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 33ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 34ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 32ms
     ✓ cursor (42)
       ✓ first edit to an existing file gets the investigation checklist 32ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 33ms
       ✓ a gate-config path gets the weaken-the-gate advisory 35ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 34ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 34ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 40ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 41ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 37ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 41ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 41ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 40ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 36ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 39ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 37ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 39ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 36ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 39ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 43ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 36ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 34ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 31ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 32ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 34ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 33ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 33ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 37ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 34ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 34ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 34ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 36ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 36ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 37ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 37ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 40ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 40ms
       ✓ ordinary file README.md is not treated as a gate config 38ms
       ✓ ordinary file src/index.ts is not treated as a gate config 41ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 36ms
       ✓ mixed-purpose package.json is not treated as a gate config 36ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 36ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 36ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 37ms
     ✓ opencode (42)
       ✓ first edit to an existing file gets the investigation checklist 46ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 2ms
       ✓ a gate-config path gets the weaken-the-gate advisory 2ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 2ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 2ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 2ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 2ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 1ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 2ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 1ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 2ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 2ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 2ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 2ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 2ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 1ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 2ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 2ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 2ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 2ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 2ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 2ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 2ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 2ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 2ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 2ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 2ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 2ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 2ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 2ms
       ✓ ordinary file README.md is not treated as a gate config 2ms
       ✓ ordinary file src/index.ts is not treated as a gate config 2ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 2ms
       ✓ mixed-purpose package.json is not treated as a gate config 2ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 2ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 2ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 2ms
     ✓ codex (42)
       ✓ first edit to an existing file gets the investigation checklist 39ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 40ms
       ✓ a gate-config path gets the weaken-the-gate advisory 41ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 44ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 45ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 42ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 45ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 44ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 45ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 45ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 48ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 46ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 46ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 42ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 42ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 40ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 43ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 42ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 42ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 45ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 42ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 45ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 45ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 60ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 49ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 41ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 40ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 50ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 47ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 57ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 52ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 49ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 46ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 49ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 43ms
       ✓ ordinary file README.md is not treated as a gate config 48ms
       ✓ ordinary file src/index.ts is not treated as a gate config 48ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 51ms
       ✓ mixed-purpose package.json is not treated as a gate config 54ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 63ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 108ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 60ms
     ✓ antigravity (42)
       ✓ first edit to an existing file gets the investigation checklist 60ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 56ms
       ✓ a gate-config path gets the weaken-the-gate advisory 52ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 53ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 56ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 59ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 54ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 57ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 55ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 53ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 53ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 54ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 55ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 58ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 58ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 54ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 54ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 55ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 54ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 50ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 44ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 45ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 44ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 45ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 46ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 47ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 45ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 45ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 47ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 43ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 47ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 44ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 43ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 43ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 41ms
       ✓ ordinary file README.md is not treated as a gate config 44ms
       ✓ ordinary file src/index.ts is not treated as a gate config 46ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 41ms
       ✓ mixed-purpose package.json is not treated as a gate config 40ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 39ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 39ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 38ms
   ✓ gateguard behaviour parity — template copies (45)
     ✓ claude: a consumer's .bkit/templates/.vale.ini is not a gate config 49ms
     ✓ claude: a consumer's root .vale.ini is a gate config 37ms
     ✓ claude: bkit's own .bkit/templates/.vale.ini is a gate config 39ms
     ✓ claude: bkit's own .bkit/templates/prettierignore.example sample is a gate config 39ms
     ✓ claude: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 38ms
     ✓ claude: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 50ms
     ✓ claude: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 48ms
     ✓ claude: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 46ms
     ✓ claude: a folder that merely ends in .bkit/templates is not a template copy 39ms
     ✓ cursor: a consumer's .bkit/templates/.vale.ini is not a gate config 54ms
     ✓ cursor: a consumer's root .vale.ini is a gate config 39ms
     ✓ cursor: bkit's own .bkit/templates/.vale.ini is a gate config 40ms
     ✓ cursor: bkit's own .bkit/templates/prettierignore.example sample is a gate config 40ms
     ✓ cursor: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 44ms
     ✓ cursor: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 54ms
     ✓ cursor: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 53ms
     ✓ cursor: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 41ms
     ✓ cursor: a folder that merely ends in .bkit/templates is not a template copy 46ms
     ✓ opencode: a consumer's .bkit/templates/.vale.ini is not a gate config 17ms
     ✓ opencode: a consumer's root .vale.ini is a gate config 4ms
     ✓ opencode: bkit's own .bkit/templates/.vale.ini is a gate config 3ms
     ✓ opencode: bkit's own .bkit/templates/prettierignore.example sample is a gate config 3ms
     ✓ opencode: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 3ms
     ✓ opencode: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 13ms
     ✓ opencode: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 14ms
     ✓ opencode: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 3ms
     ✓ opencode: a folder that merely ends in .bkit/templates is not a template copy 3ms
     ✓ codex: a consumer's .bkit/templates/.vale.ini is not a gate config 53ms
     ✓ codex: a consumer's root .vale.ini is a gate config 38ms
     ✓ codex: bkit's own .bkit/templates/.vale.ini is a gate config 39ms
     ✓ codex: bkit's own .bkit/templates/prettierignore.example sample is a gate config 37ms
     ✓ codex: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 39ms
     ✓ codex: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 50ms
     ✓ codex: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 54ms
     ✓ codex: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 48ms
     ✓ codex: a folder that merely ends in .bkit/templates is not a template copy 47ms
     ✓ antigravity: a consumer's .bkit/templates/.vale.ini is not a gate config 55ms
     ✓ antigravity: a consumer's root .vale.ini is a gate config 43ms
     ✓ antigravity: bkit's own .bkit/templates/.vale.ini is a gate config 41ms
     ✓ antigravity: bkit's own .bkit/templates/prettierignore.example sample is a gate config 38ms
     ✓ antigravity: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 39ms
     ✓ antigravity: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 49ms
     ✓ antigravity: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 52ms
     ✓ antigravity: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 47ms
     ✓ antigravity: a folder that merely ends in .bkit/templates is not a template copy 49ms
   ✓ gateguard behaviour parity — docs density advisory (25)
     ✓ claude: fires on docs/architecture.md (a docs markdown file) 47ms
     ✓ claude: fires on .bkit/shared/docs/architecture.md (nested docs tree) 46ms
     ✓ claude: does not fire on Documents/architecture.md (segment match, not substring) 44ms
     ✓ claude: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 46ms
     ✓ claude: does not fire on docs/knowledge.jsonl (gated on .md) 40ms
     ✓ cursor: fires on docs/architecture.md (a docs markdown file) 40ms
     ✓ cursor: fires on .bkit/shared/docs/architecture.md (nested docs tree) 39ms
     ✓ cursor: does not fire on Documents/architecture.md (segment match, not substring) 38ms
     ✓ cursor: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 39ms
     ✓ cursor: does not fire on docs/knowledge.jsonl (gated on .md) 34ms
     ✓ opencode: fires on docs/architecture.md (a docs markdown file) 3ms
     ✓ opencode: fires on .bkit/shared/docs/architecture.md (nested docs tree) 3ms
     ✓ opencode: does not fire on Documents/architecture.md (segment match, not substring) 3ms
     ✓ opencode: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 3ms
     ✓ opencode: does not fire on docs/knowledge.jsonl (gated on .md) 1ms
     ✓ codex: fires on docs/architecture.md (a docs markdown file) 47ms
     ✓ codex: fires on .bkit/shared/docs/architecture.md (nested docs tree) 49ms
     ✓ codex: does not fire on Documents/architecture.md (segment match, not substring) 52ms
     ✓ codex: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 49ms
     ✓ codex: does not fire on docs/knowledge.jsonl (gated on .md) 47ms
     ✓ antigravity: fires on docs/architecture.md (a docs markdown file) 56ms
     ✓ antigravity: fires on .bkit/shared/docs/architecture.md (nested docs tree) 55ms
     ✓ antigravity: does not fire on Documents/architecture.md (segment match, not substring) 45ms
     ✓ antigravity: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 52ms
     ✓ antigravity: does not fire on docs/knowledge.jsonl (gated on .md) 39ms
   ✓ gateguard behaviour parity — dedup (10)
     ✓ claude: second touch of the same file in the same session is silent 80ms
     ✓ claude: a different file in the same session warns again 83ms
     ✓ cursor: second touch of the same file in the same session is silent 73ms
     ✓ cursor: a different file in the same session warns again 78ms
     ✓ opencode: second touch of the same file in the same session is silent 4ms
     ✓ opencode: a different file in the same session warns again 5ms
     ✓ codex: second touch of the same file in the same session is silent 75ms
     ✓ codex: a different file in the same session warns again 77ms
     ✓ antigravity: second touch of the same file in the same session is silent 76ms
     ✓ antigravity: a different file in the same session warns again 82ms
   ✓ gateguard behaviour parity — modes (15)
     ✓ claude: BKIT_GATEGUARD=off is a total no-op 37ms
     ✓ claude: BKIT_GATEGUARD=deny blocks the first touch with the checklist 40ms
     ✓ claude: deny mode allows the retry (dedup lets the second call through) 73ms
     ✓ cursor: BKIT_GATEGUARD=off is a total no-op 35ms
     ✓ cursor: BKIT_GATEGUARD=deny blocks the first touch with the checklist 39ms
     ✓ cursor: deny mode allows the retry (dedup lets the second call through) 71ms
     ✓ opencode: BKIT_GATEGUARD=off is a total no-op 1ms
     ✓ opencode: BKIT_GATEGUARD=deny blocks the first touch with the checklist 2ms
     ✓ opencode: deny mode allows the retry (dedup lets the second call through) 3ms
     ✓ codex: BKIT_GATEGUARD=off is a total no-op 34ms
     ✓ codex: BKIT_GATEGUARD=deny blocks the first touch with the checklist 39ms
     ✓ codex: deny mode allows the retry (dedup lets the second call through) 78ms
     ✓ antigravity: BKIT_GATEGUARD=off is a total no-op 37ms
     ✓ antigravity: BKIT_GATEGUARD=deny blocks the first touch with the checklist 47ms
     ✓ antigravity: deny mode allows the retry (dedup lets the second call through) 90ms
   ✓ gateguard behaviour parity — no-op and fail-open (5)
     ✓ claude: an edit payload with no file path is ignored 39ms
     ✓ cursor: an edit payload with no file path is ignored 40ms
     ✓ opencode: an edit payload with no file path is ignored 1ms
     ✓ codex: an edit payload with no file path is ignored 40ms
     ✓ antigravity: an edit payload with no file path is ignored 41ms
   ✓ gateguard behaviour parity — corrupt state (4)
     ✓ claude: unparseable session state still advises, and deny does not loop 98ms
     ✓ cursor: unparseable session state still advises, and deny does not loop 86ms
     ✓ opencode: unparseable session state still advises, and deny does not loop 4ms
     ✓ codex: unparseable session state still advises, and deny does not loop 89ms
   ✓ gateguard behaviour parity — state folders (21)
     ✓ claude: dedup state lives in a per-user folder 45ms
     ✓ claude: another user's shared folder does not cost the session its dedup 87ms
     ✓ claude: an unwritable state folder still delivers the checklist 40ms
     ✓ claude: deny mode with an unwritable state folder never blocks the retry 79ms
     ✓ cursor: dedup state lives in a per-user folder 42ms
     ✓ cursor: another user's shared folder does not cost the session its dedup 105ms
     ✓ cursor: an unwritable state folder still delivers the checklist 43ms
     ✓ cursor: deny mode with an unwritable state folder never blocks the retry 92ms
     ✓ opencode: dedup state lives in a per-user folder 3ms
     ✓ opencode: another user's shared folder does not cost the session its dedup 3ms
     ✓ opencode: an unwritable state folder still delivers the checklist 1ms
     ✓ opencode: deny mode with an unwritable state folder never blocks the retry 2ms
     ✓ codex: dedup state lives in a per-user folder 43ms
     ✓ codex: another user's shared folder does not cost the session its dedup 85ms
     ✓ codex: an unwritable state folder still delivers the checklist 45ms
     ✓ codex: deny mode with an unwritable state folder never blocks the retry 80ms
     ✓ antigravity: dedup state lives in a per-user folder 43ms
     ✓ antigravity: another user's shared folder does not cost the session its dedup 77ms
     ✓ antigravity: an unwritable state folder still delivers the checklist 41ms
     ✓ antigravity: deny mode with an unwritable state folder never blocks the retry 79ms
     ✓ opencode: an unwritable state folder warns once per session, not on every edit 3ms
   ✓ antigravity deny-once delivery — retry folder (3)
     ✓ another user's shared retry folder does not cost the checklist 74ms
     ✓ an unwritable retry folder allows the call instead of denying it with no way through 75ms
     ✓ adviseOnce returns allow, never throws, when the retry folder cannot be written 2ms
   ✓ gateguard structural parity (21)
     ✓ claude: carries slash-comment markers with start before end 0ms
     ✓ claude: the managed block never emits or reads stdin 0ms
     ✓ claude: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ cursor: carries slash-comment markers with start before end 0ms
     ✓ cursor: the managed block never emits or reads stdin 0ms
     ✓ cursor: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ opencode: carries slash-comment markers with start before end 0ms
     ✓ opencode: the managed block never emits or reads stdin 0ms
     ✓ opencode: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ codex: carries slash-comment markers with start before end 0ms
     ✓ codex: the managed block never emits or reads stdin 0ms
     ✓ codex: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ antigravity: carries slash-comment markers with start before end 0ms
     ✓ antigravity: the managed block never emits or reads stdin 0ms
     ✓ antigravity: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ claude and cursor blocks are byte-identical 0ms
     ✓ every host's generated block carries the shared engine verbatim 1ms
     ✓ the codex block carries the same advisory texts as the claude twin 0ms
     ✓ the codex block matches apply_patch and parses the V4A envelope 0ms
     ✓ codex advises on the *** Move to: target of a renaming patch 80ms
     ✓ the opencode block carries the same advisory texts as the CJS twins 0ms
   ✓ gateguard parity — documented deviations (4)
     ✓ only Claude distinguishes Edit from Write for the new-file nudge 50ms
     ✓ blocking is expressed differently per host but means the same thing 104ms
     ✓ Antigravity delivers the checklist by denying the first edit once; the retry passes 104ms
     ✓ malformed stdin is a CJS-hook concern only 82ms
   ✓ codex gateguard — complete-block batching (2)
     ✓ reserves notices inside conservative host budgets 90ms
     ✓ acknowledges only complete selected blocks on verified routes 127ms
   ✓ codex gateguard — complete patches and shell (1)
     ✓ routes Codex complete patches and initial shell commands 458ms
   ✓ opencode gateguard — edit coverage and boundary (1)
     ✓ preserves OpenCode edit coverage and after-execute boundary 43ms
   ✓ gateguard parity — rendered shell advice (3)
     ✓ keeps rendered classification advice and acknowledgement equivalent 1446ms
     ✓ keeps a fetch-plus-edit command advised within each host budget 324ms
     ✓ bounds rendered cold-start time and complete response size 1104ms
   ✓ edit tiers › a live hook or permission file edit is a hard deny on all five hosts 704ms
   ✓ edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny 862ms
   ✓ edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file 1179ms
   ✓ edit tiers › a ledger hand edit is a hard deny 731ms
   ✓ edit tiers › a .github/workflows edit is refused once, then runs 799ms
   × edit tiers › a write outside the repo is refused once, then runs with no checklist 200ms
   × scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does 52ms
   × scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts 50ms
   × scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host 49ms
   × scratch › a Codex patch with a tmp/ target and a repo target advises only the repo target 54ms
   ✓ edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other 782ms
   ✓ edit tiers › an absolute path to a ledger or live file is a hard deny from a subfolder 758ms
   ✓ shell advice › a shell edit from a subfolder acknowledges the file the edit tools name 701ms
   × scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 93ms
   ✓ shell advice › every gateguard bundle holds what shellTargetBlocks calls 12ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > edit tiers › a write outside the repo is refused once, then runs with no checklist
AssertionError: claude #2: expected '[bkit GateGuard] First edit to `notes…' to be '' // Object.is equality

- Expected
+ Received

+ [bkit GateGuard] First edit to `notes.txt` this session. Before you edit, confirm each point below, and investigate any you cannot answer:
+ - Confirm you read this file and the exact symbols and lines you are about to change.
+ - Confirm the exact field names, types and signatures you are changing.
+ - Confirm the callers and importers the change affects, by searching or reading the code.
+ - Confirm the symbols, flags and configs the change needs exist, by searching or reading the code.
+ - Confirm the external data contracts (database schemas, APIs and SDKs) the change affects, by checking their actual shape.
+ - Confirm the change follows the patterns and conventions already in this file or its neighbours where feasible, by reading the code.
+ - Confirm the user instructions or plan tasks the change serves, by quoting them, not from memory.
+ Advisory: proceed once satisfied.

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1608:55
    1606|       expect(outcomes[0].advisory, `${host} #1`).not.toContain("First …
    1607|       for (const [i, outcome] of outcomes.slice(1).entries()) {
    1608|         expect(outcome.advisory, `${host} #${i + 2}`).toBe("");
       |                                                       ^
    1609|       }
    1610|     }
 ❯ inEditTierRepo .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1497:12
 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1598:3

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does
AssertionError: claude edit: expected '[bkit GateGuard] First edit to `notes…' to be '' // Object.is equality

- Expected
+ Received

+ [bkit GateGuard] First edit to `notes.md` this session. Before you edit, confirm each point below, and investigate any you cannot answer:
+ - Confirm you read this file and the exact symbols and lines you are about to change.
+ - Confirm the exact field names, types and signatures you are changing.
+ - Confirm the callers and importers the change affects, by searching or reading the code.
+ - Confirm the symbols, flags and configs the change needs exist, by searching or reading the code.
+ - Confirm the external data contracts (database schemas, APIs and SDKs) the change affects, by checking their actual shape.
+ - Confirm the change follows the patterns and conventions already in this file or its neighbours where feasible, by reading the code.
+ - Confirm the user instructions or plan tasks the change serves, by quoting them, not from memory.
+ Advisory: proceed once satisfied.

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1630:45
    1628|       const edit = await run(host, { file: "tmp/notes.md", session: ne…
    1629|       expect(edit.blocked, `${host} edit`).toBe(false);
    1630|       expect(edit.advisory, `${host} edit`).toBe("");
       |                                             ^
    1631|       const create = await run(host, {
    1632|         file: "tmp/new.md",
 ❯ inEditTierRepo .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1497:12
 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1624:3

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts
AssertionError: claude: tmp/docs/guide.md: expected '[bkit GateGuard] First edit to `guide…' not to match /\[bkit GateGuard\]|First edit to|New …/

- Expected:
/\[bkit GateGuard\]|First edit to|New file/

+ Received:
"[bkit GateGuard] First edit to `guide.md` this session. Before you edit, confirm each point below, and investigate any you cannot answer:
- Confirm you read this file and the exact symbols and lines you are about to change.
- Confirm the exact field names, types and signatures you are changing.
- Confirm the callers and importers the change affects, by searching or reading the code.
- Confirm the symbols, flags and configs the change needs exist, by searching or reading the code.
- Confirm the external data contracts (database schemas, APIs and SDKs) the change affects, by checking their actual shape.
- Confirm the change follows the patterns and conventions already in this file or its neighbours where feasible, by reading the code.
- Confirm the user instructions or plan tasks the change serves, by quoting them, not from memory.
Advisory: proceed once satisfied.

[bkit GateGuard] docs/*.md authoring:
- Read this file's `> [!CAUTION]` header and follow its `Purpose` and `Rules`.
- Find the topic's home in the `.agents/docs.md` index first, and confirm that it is this doc.
- Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs.
Advisory: proceed once satisfied.

[bkit GateGuard] Agent-read file. Before you edit it:
- Find this file in `.bkit/authoring.md` § Which Sections Apply, and read the sections its row lists.
- Follow those rules in the edit."

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1651:58
    1649|       for (const file of files) {
    1650|         const outcome = await run(host, { file, session: newSession() …
    1651|         expect(outcome.advisory, `${host}: ${file}`).not.toMatch(CHECK…
       |                                                          ^
    1652|         expect(outcome.advisory, `${host}: ${file}`).not.toContain("qu…
    1653|         expect(outcome.advisory, `${host}: ${file}`).toBe("");
 ❯ inEditTierRepo .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1497:12
 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1645:3

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host
AssertionError: claude: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1669:37
    1667|         env: { BKIT_GATEGUARD: "deny" },
    1668|       });
    1669|       expect(outcome.blocked, host).toBe(false);
       |                                     ^
    1670|       expect(outcome.advisory, host).toBe("");
    1671|     }
 ❯ inEditTierRepo .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1497:12
 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1661:3

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > scratch › a Codex patch with a tmp/ target and a repo target advises only the repo target
AssertionError: expected '[bkit GateGuard] First edit to `scrat…' to contain 'app-real.ts'

- Expected
+ Received

- app-real.ts
+ [bkit GateGuard] First edit to `scratch-only.md` this session. Before you edit, confirm each point below, and investigate any you cannot answer:
+ - Confirm you read this file and the exact symbols and lines you are about to change.
+ - Confirm the exact field names, types and signatures you are changing.
+ - Confirm the callers and importers the change affects, by searching or reading the code.
+ - Confirm the symbols, flags and configs the change needs exist, by searching or reading the code.
+ - Confirm the external data contracts (database schemas, APIs and SDKs) the change affects, by checking their actual shape.
+ - Confirm the change follows the patterns and conventions already in this file or its neighbours where feasible, by reading the code.
+ - Confirm the user instructions or plan tasks the change serves, by quoting them, not from memory.
+ Advisory: proceed once satisfied.
+
+ [bkit GateGuard] 1 target omitted (output limit); they stay unacknowledged and are advised on a later edit.

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1682:20
    1680|     const advice = codexPatch(newSession(), ["tmp/scratch-only.md", "s…
    1681|     expect(advice).toContain("First edit to");
    1682|     expect(advice).toContain("app-real.ts");
       |                    ^
    1683|     expect(advice).not.toContain("scratch-only.md");
    1684|   });
 ❯ inEditTierRepo .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1497:18
 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1676:9

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts
AssertionError: claude: tmp/ write: expected 'bkit guardrails: this command edits f…' not to contain 'edits files through the shell'

- Expected
+ Received

- edits files through the shell
+ bkit guardrails: this command edits files through the shell (targets: "tmp/notes.md"). The command is allowed.
+ Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.
+ Use the edit or write tool instead.
+ If this is one of the exceptions in .agents/rules.md (generating files from a script, a bulk mechanical rewrite, or appending a log line to your own step output file with `>>`), proceed.
+
+ [bkit GateGuard] First edit to `notes.md` this session. Before you edit, confirm each point below, and investigate any you cannot answer:
+ - Confirm you read this file and the exact symbols and lines you are about to change.
+ - Confirm the exact field names, types and signatures you are changing.
+ - Confirm the callers and importers the change affects, by searching or reading the code.
+ - Confirm the symbols, flags and configs the change needs exist, by searching or reading the code.
+ - Confirm the external data contracts (database schemas, APIs and SDKs) the change affects, by checking their actual shape.
+ - Confirm the change follows the patterns and conventions already in this file or its neighbours where feasible, by reading the code.
+ - Confirm the user instructions or plan tasks the change serves, by quoting them, not from memory.
+ Advisory: proceed once satisfied.

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1766:53
    1764|       TMPDIR: tmp,
    1765|     });
    1766|     expect(scratch.text, `${host}: tmp/ write`).not.toContain("edits f…
       |                                                     ^
    1767|     expect(scratch.text, `${host}: tmp/ write`).not.toContain("First e…
    1768|     // the same command on a repo file still gets the advisory

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 379 passed (385)
   Start at  14:22:25
   Duration  24.31s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-wuLZOk/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
