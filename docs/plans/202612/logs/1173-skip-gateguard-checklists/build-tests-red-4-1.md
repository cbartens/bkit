Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1173-skip-gateguard-checklists-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict" | red | failure: expected undefined to be 'edit' // Object.is equality |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository" | red | failure: expected true to be false // Object.is equality |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder" | red | failure: expected true to be false // Object.is equality |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict" | red | failure: expected undefined to be 'edit' // Object.is equality |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/" | red | failure: expected true to be false // Object.is equality |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout" | taken-over | taken over from TASK 6 and passing after its rewrite: changed hands, not proven failing |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is true for a path outside the repository" | taken-over | taken over from TASK 1 and passing after its rewrite: changed hands, not proven failing |
| 10 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist" | red | failure: claude #2: expected '' to match /First edit to\|New file/ |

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

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (55 tests | 5 failed) 224ms
   ✓ hold-once › an identical retry in the same session is allowed and marked retried 3ms
   ✓ hold-once › a different command or another session is refused again 2ms
   ✓ redactCommand › replaces tokens, KEY=value values and URL credentials 1ms
   ✓ hard tier › a --force-with-lease push is refused on every call 3ms
   ✓ hard tier › a --force-if-includes push is refused on every call 1ms
   ✓ hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused 2ms
   ✓ hard tier › sudo and doas are refused 1ms
   ✓ hard tier › publish, gh repo delete, text ceiling raise and manage end are refused 1ms
   ✓ hard tier › root deletes and root chmod are refused 1ms
   ✓ refuse-once tier › recoverable git commands are refused once 2ms
   ✓ refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once 1ms
   ✓ allow tier › git stash list and show are allowed anywhere 4ms
   ✓ allow tier › a bkit [skip ci] commit is not refused 2ms
   ✓ chained and wrapped forms keep their tier 2ms
   ✓ a command past the analysis limit is a hard deny with split advice 14ms
   ✓ a command past the parse deadline is refused once 1ms
   ✓ fetch tier › curl to an off-allowlist host is refused once 4ms
   ✓ secret tier › sending a .env file off the machine is a hard deny 1ms
   ✓ secret tier › a shell read of a .env file is refused once 7ms
   ✓ secret tier › a private-key content read is a hard deny on every host 1ms
   ✓ secret tier › an inline script or a grep pattern is not a file read; real reads still are 2ms
   ✓ secret tier › fixture commands that send .env values off the machine are hard denies 1ms
   ✓ lost-work tier › plain git restore and git clean are refused once, a forced clean is denied 1ms
   ✓ lost-work tier › one call checks each checkout once, however many places a cd leaves 1ms
   ✓ production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production 1ms
   ✓ production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production 1ms
   ✓ production tier › a push to a feature branch that tracks main is refused once 52ms
   ✓ production tier › an empty DEFAULT_BRANCH render reads as main 4ms
   ✓ production tier › no verdict is ask unless production, chat and a prompting host 36ms
   ✓ edit tiers › a shell redirect into a ledger file is a hard deny 2ms
   ✓ edit tiers › a numbered-descriptor redirect into a ledger file is a hard deny 1ms
   ✓ chained forms › a ledger or live-file write after a refused-once or production command is a hard deny 8ms
   ✓ production › matching, wildcard and tag-glob refspecs and --follow-tags are production 5ms
   ✓ production tier › gh release create is production 3ms
   ✓ edit tiers › a shell write to a live hook or permission file is a hard deny 6ms
   ✓ chained forms › a shell write into a live hook or permission file is a hard deny 3ms
   ✓ edit tiers › a ledger or live-file write from a subfolder resolves against the checkout's top folder 3ms
   ✓ edit tiers › rm, unlink, truncate, shred, mv, cp, tee and dd of a ledger or live file are hard denies 13ms
   ✓ edit tiers › an in-place edit under an unreadable folder keeps the push and refuse-once verdicts 2ms
   ✓ edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical 1ms
   ✓ production tier › the fixture lists of gh writes and reads keep their tiers 0ms
   ✓ scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder 1ms
   ✓ scratch › isScratchPath is true for a path outside the repository 1ms
   ✓ scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory 1ms
   ✓ scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it 1ms
   ✓ scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout 2ms
   ✓ scratch › a shell write naming a repo file and a tmp/ file lists only the repo file 1ms
   ✓ scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target 1ms
   ✓ scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict 2ms
   × scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/ 4ms
   × scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict 2ms
   × scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository 1ms
   × scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder 1ms
   × scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict 2ms
   ✓ scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1105:71
    1103|   const { main, worktree } = linkedWorktree("scratch-main");
    1104|   expect(isScratchPath(path.join(main, "src", "a.ts"), worktree)).toBe…
    1105|   expect(isScratchPath(path.join(main, "tmp", "notes.md"), worktree)).…
       |                                                                       ^
    1106|   expect(isScratchPath(path.join(main, "elsewhere-notes.md"), worktree…
    1107| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict
AssertionError: expected undefined to be 'edit' // Object.is equality

- Expected:
"edit"

+ Received:
undefined

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1130:25
    1128|   };
    1129|   const verdict = classifyShell("sed -i s/a/b/ ../../src/a.ts", "claud…
    1130|   expect(verdict?.tier).toBe("edit");
       |                         ^
    1131| });
    1132|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1140:68
    1138|   const consumer = path.join(outer, "tmp", "consumer");
    1139|   fs.mkdirSync(path.join(consumer, ".git"), { recursive: true });
    1140|   expect(isScratchPath(path.join(outer, "src", "a.ts"), consumer)).toB…
       |                                                                    ^
    1141|   expect(isScratchPath("../../src/a.ts", consumer)).toBe(false);
    1142|   expect(isScratchPath("tmp/notes.md", consumer)).toBe(true);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1151:76
    1149|   fs.mkdirSync(path.join(repo, ".git"), { recursive: true });
    1150|   fs.mkdirSync(path.join(fixture, "elsewhere"));
    1151|   expect(isScratchPath(path.join(fixture, "elsewhere", "notes.md"), re…
       |                                                                            ^
    1152|   expect(isScratchPath("../elsewhere/notes.md", repo)).toBe(false);
    1153|   expect(isScratchPath(path.join(os.tmpdir(), "bkit-scratch-notes.md")…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict
AssertionError: expected undefined to be 'edit' // Object.is equality

- Expected:
"edit"

+ Received:
undefined

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1168:21
    1166|     checkoutCtx(repo),
    1167|   ) as EditVerdict;
    1168|   expect(opt?.tier).toBe("edit");
       |                     ^
    1169|   // the parent of the repository root is outside it
    1170|   const parent = classifyShell("prettier --write ..", "claude", checko…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 50 passed (55)
   Start at  17:09:07
   Duration  324ms (tests 90%, setup 7%, transform 2%, import 1%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-krPWyp/junit.xml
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

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (386 tests | 1 failed) 13500ms
   ✓ gateguard behaviour parity — advisory content (210)
     ✓ claude (42)
       ✓ first edit to an existing file gets the investigation checklist 22ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 22ms
       ✓ a gate-config path gets the weaken-the-gate advisory 21ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 22ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 22ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 21ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 23ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 21ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 20ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 20ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 20ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 21ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 20ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 21ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 21ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 20ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 21ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 20ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 21ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 21ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 23ms
       ✓ ordinary file README.md is not treated as a gate config 20ms
       ✓ ordinary file src/index.ts is not treated as a gate config 21ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 21ms
       ✓ mixed-purpose package.json is not treated as a gate config 20ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 22ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 21ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 21ms
     ✓ cursor (42)
       ✓ first edit to an existing file gets the investigation checklist 22ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 21ms
       ✓ a gate-config path gets the weaken-the-gate advisory 22ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 25ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 22ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 23ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 22ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 21ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 22ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 20ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 20ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 21ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 21ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 21ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 21ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 20ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 21ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 22ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 22ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 22ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 21ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 20ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 20ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 21ms
       ✓ ordinary file README.md is not treated as a gate config 21ms
       ✓ ordinary file src/index.ts is not treated as a gate config 21ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 22ms
       ✓ mixed-purpose package.json is not treated as a gate config 23ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 21ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 21ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 21ms
     ✓ opencode (42)
       ✓ first edit to an existing file gets the investigation checklist 16ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 1ms
       ✓ a gate-config path gets the weaken-the-gate advisory 1ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 1ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 1ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 1ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 1ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 1ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 1ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 1ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 1ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 1ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 1ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 1ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 1ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 1ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 1ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 1ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 1ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 1ms
       ✓ ordinary file README.md is not treated as a gate config 1ms
       ✓ ordinary file src/index.ts is not treated as a gate config 1ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 1ms
       ✓ mixed-purpose package.json is not treated as a gate config 1ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 1ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 1ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 1ms
     ✓ codex (42)
       ✓ first edit to an existing file gets the investigation checklist 23ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 22ms
       ✓ a gate-config path gets the weaken-the-gate advisory 22ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 22ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 23ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 24ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 22ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 21ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 22ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 22ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 22ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 22ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 23ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 23ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 23ms
       ✓ ordinary file README.md is not treated as a gate config 22ms
       ✓ ordinary file src/index.ts is not treated as a gate config 22ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 22ms
       ✓ mixed-purpose package.json is not treated as a gate config 24ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 22ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 23ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 22ms
     ✓ antigravity (42)
       ✓ first edit to an existing file gets the investigation checklist 23ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 24ms
       ✓ a gate-config path gets the weaken-the-gate advisory 24ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 23ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 22ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 23ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 23ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 25ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 23ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 24ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 24ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 23ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 23ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 25ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 23ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 22ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 23ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 23ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 24ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 24ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 23ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 24ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 22ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 22ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 22ms
       ✓ ordinary file README.md is not treated as a gate config 22ms
       ✓ ordinary file src/index.ts is not treated as a gate config 23ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 24ms
       ✓ mixed-purpose package.json is not treated as a gate config 22ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 23ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 24ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 24ms
   ✓ gateguard behaviour parity — template copies (45)
     ✓ claude: a consumer's .bkit/templates/.vale.ini is not a gate config 29ms
     ✓ claude: a consumer's root .vale.ini is a gate config 21ms
     ✓ claude: bkit's own .bkit/templates/.vale.ini is a gate config 22ms
     ✓ claude: bkit's own .bkit/templates/prettierignore.example sample is a gate config 23ms
     ✓ claude: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 22ms
     ✓ claude: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 30ms
     ✓ claude: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 29ms
     ✓ claude: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 23ms
     ✓ claude: a folder that merely ends in .bkit/templates is not a template copy 22ms
     ✓ cursor: a consumer's .bkit/templates/.vale.ini is not a gate config 32ms
     ✓ cursor: a consumer's root .vale.ini is a gate config 23ms
     ✓ cursor: bkit's own .bkit/templates/.vale.ini is a gate config 22ms
     ✓ cursor: bkit's own .bkit/templates/prettierignore.example sample is a gate config 22ms
     ✓ cursor: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 23ms
     ✓ cursor: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 33ms
     ✓ cursor: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 30ms
     ✓ cursor: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 25ms
     ✓ cursor: a folder that merely ends in .bkit/templates is not a template copy 23ms
     ✓ opencode: a consumer's .bkit/templates/.vale.ini is not a gate config 10ms
     ✓ opencode: a consumer's root .vale.ini is a gate config 1ms
     ✓ opencode: bkit's own .bkit/templates/.vale.ini is a gate config 1ms
     ✓ opencode: bkit's own .bkit/templates/prettierignore.example sample is a gate config 1ms
     ✓ opencode: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 1ms
     ✓ opencode: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 8ms
     ✓ opencode: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 8ms
     ✓ opencode: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 2ms
     ✓ opencode: a folder that merely ends in .bkit/templates is not a template copy 1ms
     ✓ codex: a consumer's .bkit/templates/.vale.ini is not a gate config 30ms
     ✓ codex: a consumer's root .vale.ini is a gate config 25ms
     ✓ codex: bkit's own .bkit/templates/.vale.ini is a gate config 26ms
     ✓ codex: bkit's own .bkit/templates/prettierignore.example sample is a gate config 23ms
     ✓ codex: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 24ms
     ✓ codex: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 33ms
     ✓ codex: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 30ms
     ✓ codex: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 23ms
     ✓ codex: a folder that merely ends in .bkit/templates is not a template copy 23ms
     ✓ antigravity: a consumer's .bkit/templates/.vale.ini is not a gate config 29ms
     ✓ antigravity: a consumer's root .vale.ini is a gate config 23ms
     ✓ antigravity: bkit's own .bkit/templates/.vale.ini is a gate config 23ms
     ✓ antigravity: bkit's own .bkit/templates/prettierignore.example sample is a gate config 23ms
     ✓ antigravity: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 24ms
     ✓ antigravity: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 29ms
     ✓ antigravity: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 29ms
     ✓ antigravity: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 23ms
     ✓ antigravity: a folder that merely ends in .bkit/templates is not a template copy 24ms
   ✓ gateguard behaviour parity — docs density advisory (25)
     ✓ claude: fires on docs/architecture.md (a docs markdown file) 23ms
     ✓ claude: fires on .bkit/shared/docs/architecture.md (nested docs tree) 23ms
     ✓ claude: does not fire on Documents/architecture.md (segment match, not substring) 23ms
     ✓ claude: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 21ms
     ✓ claude: does not fire on docs/knowledge.jsonl (gated on .md) 20ms
     ✓ cursor: fires on docs/architecture.md (a docs markdown file) 24ms
     ✓ cursor: fires on .bkit/shared/docs/architecture.md (nested docs tree) 23ms
     ✓ cursor: does not fire on Documents/architecture.md (segment match, not substring) 22ms
     ✓ cursor: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 23ms
     ✓ cursor: does not fire on docs/knowledge.jsonl (gated on .md) 21ms
     ✓ opencode: fires on docs/architecture.md (a docs markdown file) 2ms
     ✓ opencode: fires on .bkit/shared/docs/architecture.md (nested docs tree) 1ms
     ✓ opencode: does not fire on Documents/architecture.md (segment match, not substring) 1ms
     ✓ opencode: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 1ms
     ✓ opencode: does not fire on docs/knowledge.jsonl (gated on .md) 0ms
     ✓ codex: fires on docs/architecture.md (a docs markdown file) 23ms
     ✓ codex: fires on .bkit/shared/docs/architecture.md (nested docs tree) 23ms
     ✓ codex: does not fire on Documents/architecture.md (segment match, not substring) 27ms
     ✓ codex: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 24ms
     ✓ codex: does not fire on docs/knowledge.jsonl (gated on .md) 20ms
     ✓ antigravity: fires on docs/architecture.md (a docs markdown file) 24ms
     ✓ antigravity: fires on .bkit/shared/docs/architecture.md (nested docs tree) 23ms
     ✓ antigravity: does not fire on Documents/architecture.md (segment match, not substring) 25ms
     ✓ antigravity: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 25ms
     ✓ antigravity: does not fire on docs/knowledge.jsonl (gated on .md) 21ms
   ✓ gateguard behaviour parity — dedup (10)
     ✓ claude: second touch of the same file in the same session is silent 42ms
     ✓ claude: a different file in the same session warns again 45ms
     ✓ cursor: second touch of the same file in the same session is silent 44ms
     ✓ cursor: a different file in the same session warns again 46ms
     ✓ opencode: second touch of the same file in the same session is silent 3ms
     ✓ opencode: a different file in the same session warns again 2ms
     ✓ codex: second touch of the same file in the same session is silent 43ms
     ✓ codex: a different file in the same session warns again 45ms
     ✓ antigravity: second touch of the same file in the same session is silent 45ms
     ✓ antigravity: a different file in the same session warns again 46ms
   ✓ gateguard behaviour parity — modes (15)
     ✓ claude: BKIT_GATEGUARD=off is a total no-op 19ms
     ✓ claude: BKIT_GATEGUARD=deny blocks the first touch with the checklist 22ms
     ✓ claude: deny mode allows the retry (dedup lets the second call through) 43ms
     ✓ cursor: BKIT_GATEGUARD=off is a total no-op 21ms
     ✓ cursor: BKIT_GATEGUARD=deny blocks the first touch with the checklist 22ms
     ✓ cursor: deny mode allows the retry (dedup lets the second call through) 44ms
     ✓ opencode: BKIT_GATEGUARD=off is a total no-op 1ms
     ✓ opencode: BKIT_GATEGUARD=deny blocks the first touch with the checklist 2ms
     ✓ opencode: deny mode allows the retry (dedup lets the second call through) 2ms
     ✓ codex: BKIT_GATEGUARD=off is a total no-op 23ms
     ✓ codex: BKIT_GATEGUARD=deny blocks the first touch with the checklist 22ms
     ✓ codex: deny mode allows the retry (dedup lets the second call through) 43ms
     ✓ antigravity: BKIT_GATEGUARD=off is a total no-op 21ms
     ✓ antigravity: BKIT_GATEGUARD=deny blocks the first touch with the checklist 23ms
     ✓ antigravity: deny mode allows the retry (dedup lets the second call through) 44ms
   ✓ gateguard behaviour parity — no-op and fail-open (5)
     ✓ claude: an edit payload with no file path is ignored 20ms
     ✓ cursor: an edit payload with no file path is ignored 20ms
     ✓ opencode: an edit payload with no file path is ignored 1ms
     ✓ codex: an edit payload with no file path is ignored 19ms
     ✓ antigravity: an edit payload with no file path is ignored 20ms
   ✓ gateguard behaviour parity — corrupt state (4)
     ✓ claude: unparseable session state still advises, and deny does not loop 42ms
     ✓ cursor: unparseable session state still advises, and deny does not loop 41ms
     ✓ opencode: unparseable session state still advises, and deny does not loop 2ms
     ✓ codex: unparseable session state still advises, and deny does not loop 43ms
   ✓ gateguard behaviour parity — state folders (21)
     ✓ claude: dedup state lives in a per-user folder 21ms
     ✓ claude: another user's shared folder does not cost the session its dedup 43ms
     ✓ claude: an unwritable state folder still delivers the checklist 22ms
     ✓ claude: deny mode with an unwritable state folder never blocks the retry 43ms
     ✓ cursor: dedup state lives in a per-user folder 21ms
     ✓ cursor: another user's shared folder does not cost the session its dedup 41ms
     ✓ cursor: an unwritable state folder still delivers the checklist 21ms
     ✓ cursor: deny mode with an unwritable state folder never blocks the retry 45ms
     ✓ opencode: dedup state lives in a per-user folder 1ms
     ✓ opencode: another user's shared folder does not cost the session its dedup 1ms
     ✓ opencode: an unwritable state folder still delivers the checklist 1ms
     ✓ opencode: deny mode with an unwritable state folder never blocks the retry 1ms
     ✓ codex: dedup state lives in a per-user folder 22ms
     ✓ codex: another user's shared folder does not cost the session its dedup 46ms
     ✓ codex: an unwritable state folder still delivers the checklist 23ms
     ✓ codex: deny mode with an unwritable state folder never blocks the retry 42ms
     ✓ antigravity: dedup state lives in a per-user folder 22ms
     ✓ antigravity: another user's shared folder does not cost the session its dedup 44ms
     ✓ antigravity: an unwritable state folder still delivers the checklist 22ms
     ✓ antigravity: deny mode with an unwritable state folder never blocks the retry 42ms
     ✓ opencode: an unwritable state folder warns once per session, not on every edit 2ms
   ✓ antigravity deny-once delivery — retry folder (3)
     ✓ another user's shared retry folder does not cost the checklist 75ms
     ✓ an unwritable retry folder allows the call instead of denying it with no way through 62ms
     ✓ adviseOnce returns allow, never throws, when the retry folder cannot be written 1ms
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
     ✓ every host's generated block carries the shared engine verbatim 0ms
     ✓ the codex block carries the same advisory texts as the claude twin 0ms
     ✓ the codex block matches apply_patch and parses the V4A envelope 0ms
     ✓ codex advises on the *** Move to: target of a renaming patch 52ms
     ✓ the opencode block carries the same advisory texts as the CJS twins 0ms
   ✓ gateguard parity — documented deviations (4)
     ✓ only Claude distinguishes Edit from Write for the new-file nudge 24ms
     ✓ blocking is expressed differently per host but means the same thing 46ms
     ✓ Antigravity delivers the checklist by denying the first edit once; the retry passes 48ms
     ✓ malformed stdin is a CJS-hook concern only 44ms
   ✓ codex gateguard — complete-block batching (2)
     ✓ reserves notices inside conservative host budgets 45ms
     ✓ acknowledges only complete selected blocks on verified routes 66ms
   ✓ codex gateguard — complete patches and shell (1)
     ✓ routes Codex complete patches and initial shell commands 237ms
   ✓ opencode gateguard — edit coverage and boundary (1)
     ✓ preserves OpenCode edit coverage and after-execute boundary 18ms
   ✓ gateguard parity — rendered shell advice (3)
     ✓ keeps rendered classification advice and acknowledgement equivalent 755ms
     ✓ keeps a fetch-plus-edit command advised within each host budget 165ms
     ✓ bounds rendered cold-start time and complete response size 566ms
   ✓ edit tiers › a live hook or permission file edit is a hard deny on all five hosts 358ms
   ✓ edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny 348ms
   ✓ edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file 583ms
   ✓ edit tiers › a ledger hand edit is a hard deny 336ms
   ✓ edit tiers › a .github/workflows edit is refused once, then runs 459ms
   ✓ edit tiers › a write outside the repo is refused once, then runs with no checklist 458ms
   × edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist 110ms
   ✓ scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does 294ms
   ✓ scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts 273ms
   ✓ scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host 89ms
   ✓ scratch › a Codex patch with a tmp/ target and a repo target advises only the repo target 23ms
   ✓ edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other 371ms
   ✓ edit tiers › an absolute path to a ledger or live file is a hard deny from a subfolder 366ms
   ✓ shell advice › a shell edit from a subfolder acknowledges the file the edit tools name 314ms
   ✓ scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 261ms
   ✓ shell advice › every gateguard bundle holds what shellTargetBlocks calls 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist
AssertionError: claude #2: expected '' to match /First edit to|New file/

- Expected:
/First edit to|New file/

+ Received:
""

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1630:52
    1628|         ).toEqual(onceThenRuns(host));
    1629|         expect(outcomes[0].advisory, `${host} #1`).not.toContain("Firs…
    1630|         expect(outcomes[1].advisory, `${host} #2`).toMatch(/First edit…
       |                                                    ^
    1631|         for (const [i, outcome] of outcomes.slice(2).entries()) {
    1632|           expect(outcome.advisory, `${host} #${i + 3}`).toBe("");
 ❯ inEditTierRepo .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1497:12
 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1621:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 385 passed (386)
   Start at  17:09:08
   Duration  13.63s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-hc12FI/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
