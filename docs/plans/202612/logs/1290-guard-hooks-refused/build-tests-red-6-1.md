Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 18 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity swarm plan.json is exempt when brain is a symlink" | red | failure: expected '[bkit GateGuard] `/Users/christian/Do…' not to contain 'lies outside the repository' |
| 19 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity holds another conversation's swarm plan.json and Windows cross-drive plan.json paths" | red | failure: other conversation's plan.json: expected false to be true // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 327ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (392 tests | 2 failed) 62524ms
   ✓ gateguard behaviour parity — advisory content (210)
     ✓ claude (42)
       ✓ first edit to an existing file gets the investigation checklist 97ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 83ms
       ✓ a gate-config path gets the weaken-the-gate advisory 79ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 84ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 89ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 86ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 81ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 87ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 86ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 85ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 90ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 86ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 90ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 94ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 82ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 70ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 87ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 105ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 95ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 74ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 84ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 95ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 83ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 84ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 111ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 101ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 101ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 94ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 85ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 79ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 81ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 82ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 96ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 97ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 130ms
       ✓ ordinary file README.md is not treated as a gate config 105ms
       ✓ ordinary file src/index.ts is not treated as a gate config 113ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 115ms
       ✓ mixed-purpose package.json is not treated as a gate config 91ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 123ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 92ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 84ms
     ✓ cursor (42)
       ✓ first edit to an existing file gets the investigation checklist 119ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 97ms
       ✓ a gate-config path gets the weaken-the-gate advisory 105ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 109ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 110ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 111ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 96ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 95ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 111ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 96ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 107ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 95ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 88ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 87ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 86ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 90ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 86ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 90ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 91ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 94ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 94ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 94ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 100ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 103ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 97ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 81ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 86ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 78ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 84ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 73ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 86ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 92ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 81ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 82ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 102ms
       ✓ ordinary file README.md is not treated as a gate config 105ms
       ✓ ordinary file src/index.ts is not treated as a gate config 92ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 86ms
       ✓ mixed-purpose package.json is not treated as a gate config 79ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 83ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 119ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 94ms
     ✓ opencode (42)
       ✓ first edit to an existing file gets the investigation checklist 87ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 7ms
       ✓ a gate-config path gets the weaken-the-gate advisory 4ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 4ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 6ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 4ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 12ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 7ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 5ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 7ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 4ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 5ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 5ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 4ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 4ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 5ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 5ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 6ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 5ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 4ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 4ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 4ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 5ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 5ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 5ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 7ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 8ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 11ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 5ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 5ms
       ✓ ordinary file README.md is not treated as a gate config 6ms
       ✓ ordinary file src/index.ts is not treated as a gate config 6ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 5ms
       ✓ mixed-purpose package.json is not treated as a gate config 4ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 4ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 4ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 5ms
     ✓ codex (42)
       ✓ first edit to an existing file gets the investigation checklist 83ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 94ms
       ✓ a gate-config path gets the weaken-the-gate advisory 100ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 145ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 106ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 111ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 96ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 98ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 153ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 101ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 101ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 109ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 91ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 94ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 119ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 104ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 130ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 138ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 101ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 97ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 146ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 85ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 102ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 107ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 110ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 116ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 93ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 113ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 89ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 103ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 112ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 94ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 107ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 101ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 105ms
       ✓ ordinary file README.md is not treated as a gate config 99ms
       ✓ ordinary file src/index.ts is not treated as a gate config 124ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 99ms
       ✓ mixed-purpose package.json is not treated as a gate config 131ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 120ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 167ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 99ms
     ✓ antigravity (42)
       ✓ first edit to an existing file gets the investigation checklist 162ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 172ms
       ✓ a gate-config path gets the weaken-the-gate advisory 110ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 119ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 152ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 96ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 146ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 158ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 114ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 138ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 119ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 96ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 102ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 94ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 112ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 104ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 152ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 127ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 110ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 110ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 122ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 90ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 111ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 126ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 100ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 97ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 117ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 254ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 153ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 126ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 179ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 202ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 127ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 122ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 113ms
       ✓ ordinary file README.md is not treated as a gate config 113ms
       ✓ ordinary file src/index.ts is not treated as a gate config 117ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 123ms
       ✓ mixed-purpose package.json is not treated as a gate config 112ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 128ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 88ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 96ms
   ✓ gateguard behaviour parity — template copies (45)
     ✓ claude: a consumer's .bkit/templates/.vale.ini is not a gate config 174ms
     ✓ claude: a consumer's root .vale.ini is a gate config 101ms
     ✓ claude: bkit's own .bkit/templates/.vale.ini is a gate config 105ms
     ✓ claude: bkit's own .bkit/templates/prettierignore.example sample is a gate config 105ms
     ✓ claude: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 109ms
     ✓ claude: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 177ms
     ✓ claude: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 116ms
     ✓ claude: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 92ms
     ✓ claude: a folder that merely ends in .bkit/templates is not a template copy 118ms
     ✓ cursor: a consumer's .bkit/templates/.vale.ini is not a gate config 130ms
     ✓ cursor: a consumer's root .vale.ini is a gate config 110ms
     ✓ cursor: bkit's own .bkit/templates/.vale.ini is a gate config 127ms
     ✓ cursor: bkit's own .bkit/templates/prettierignore.example sample is a gate config 113ms
     ✓ cursor: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 118ms
     ✓ cursor: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 143ms
     ✓ cursor: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 222ms
     ✓ cursor: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 79ms
     ✓ cursor: a folder that merely ends in .bkit/templates is not a template copy 104ms
     ✓ opencode: a consumer's .bkit/templates/.vale.ini is not a gate config 43ms
     ✓ opencode: a consumer's root .vale.ini is a gate config 14ms
     ✓ opencode: bkit's own .bkit/templates/.vale.ini is a gate config 8ms
     ✓ opencode: bkit's own .bkit/templates/prettierignore.example sample is a gate config 8ms
     ✓ opencode: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 8ms
     ✓ opencode: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 33ms
     ✓ opencode: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 37ms
     ✓ opencode: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 7ms
     ✓ opencode: a folder that merely ends in .bkit/templates is not a template copy 6ms
     ✓ codex: a consumer's .bkit/templates/.vale.ini is not a gate config 143ms
     ✓ codex: a consumer's root .vale.ini is a gate config 114ms
     ✓ codex: bkit's own .bkit/templates/.vale.ini is a gate config 94ms
     ✓ codex: bkit's own .bkit/templates/prettierignore.example sample is a gate config 111ms
     ✓ codex: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 113ms
     ✓ codex: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 133ms
     ✓ codex: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 135ms
     ✓ codex: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 92ms
     ✓ codex: a folder that merely ends in .bkit/templates is not a template copy 102ms
     ✓ antigravity: a consumer's .bkit/templates/.vale.ini is not a gate config 193ms
     ✓ antigravity: a consumer's root .vale.ini is a gate config 94ms
     ✓ antigravity: bkit's own .bkit/templates/.vale.ini is a gate config 95ms
     ✓ antigravity: bkit's own .bkit/templates/prettierignore.example sample is a gate config 139ms
     ✓ antigravity: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 93ms
     ✓ antigravity: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 115ms
     ✓ antigravity: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 127ms
     ✓ antigravity: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 103ms
     ✓ antigravity: a folder that merely ends in .bkit/templates is not a template copy 86ms
   ✓ gateguard behaviour parity — docs density advisory (25)
     ✓ claude: fires on docs/architecture.md (a docs markdown file) 89ms
     ✓ claude: fires on .bkit/shared/docs/architecture.md (nested docs tree) 94ms
     ✓ claude: does not fire on Documents/architecture.md (segment match, not substring) 97ms
     ✓ claude: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 115ms
     ✓ claude: does not fire on docs/knowledge.jsonl (gated on .md) 112ms
     ✓ cursor: fires on docs/architecture.md (a docs markdown file) 93ms
     ✓ cursor: fires on .bkit/shared/docs/architecture.md (nested docs tree) 119ms
     ✓ cursor: does not fire on Documents/architecture.md (segment match, not substring) 107ms
     ✓ cursor: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 103ms
     ✓ cursor: does not fire on docs/knowledge.jsonl (gated on .md) 89ms
     ✓ opencode: fires on docs/architecture.md (a docs markdown file) 6ms
     ✓ opencode: fires on .bkit/shared/docs/architecture.md (nested docs tree) 10ms
     ✓ opencode: does not fire on Documents/architecture.md (segment match, not substring) 7ms
     ✓ opencode: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 6ms
     ✓ opencode: does not fire on docs/knowledge.jsonl (gated on .md) 2ms
     ✓ codex: fires on docs/architecture.md (a docs markdown file) 110ms
     ✓ codex: fires on .bkit/shared/docs/architecture.md (nested docs tree) 118ms
     ✓ codex: does not fire on Documents/architecture.md (segment match, not substring) 105ms
     ✓ codex: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 104ms
     ✓ codex: does not fire on docs/knowledge.jsonl (gated on .md) 86ms
     ✓ antigravity: fires on docs/architecture.md (a docs markdown file) 93ms
     ✓ antigravity: fires on .bkit/shared/docs/architecture.md (nested docs tree) 123ms
     ✓ antigravity: does not fire on Documents/architecture.md (segment match, not substring) 100ms
     ✓ antigravity: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 107ms
     ✓ antigravity: does not fire on docs/knowledge.jsonl (gated on .md) 87ms
   ✓ gateguard behaviour parity — dedup (10)
     ✓ claude: second touch of the same file in the same session is silent 193ms
     ✓ claude: a different file in the same session warns again 231ms
     ✓ cursor: second touch of the same file in the same session is silent 197ms
     ✓ cursor: a different file in the same session warns again 213ms
     ✓ opencode: second touch of the same file in the same session is silent 10ms
     ✓ opencode: a different file in the same session warns again 12ms
     ✓ codex: second touch of the same file in the same session is silent 187ms
     ✓ codex: a different file in the same session warns again 226ms
     ✓ antigravity: second touch of the same file in the same session is silent 220ms
     ✓ antigravity: a different file in the same session warns again 250ms
   ✓ gateguard behaviour parity — modes (15)
     ✓ claude: BKIT_GATEGUARD=off is a total no-op 88ms
     ✓ claude: BKIT_GATEGUARD=deny blocks the first touch with the checklist 101ms
     ✓ claude: deny mode allows the retry (dedup lets the second call through) 180ms
     ✓ cursor: BKIT_GATEGUARD=off is a total no-op 103ms
     ✓ cursor: BKIT_GATEGUARD=deny blocks the first touch with the checklist 108ms
     ✓ cursor: deny mode allows the retry (dedup lets the second call through) 254ms
     ✓ opencode: BKIT_GATEGUARD=off is a total no-op 4ms
     ✓ opencode: BKIT_GATEGUARD=deny blocks the first touch with the checklist 9ms
     ✓ opencode: deny mode allows the retry (dedup lets the second call through) 10ms
     ✓ codex: BKIT_GATEGUARD=off is a total no-op 95ms
     ✓ codex: BKIT_GATEGUARD=deny blocks the first touch with the checklist 91ms
     ✓ codex: deny mode allows the retry (dedup lets the second call through) 180ms
     ✓ antigravity: BKIT_GATEGUARD=off is a total no-op 100ms
     ✓ antigravity: BKIT_GATEGUARD=deny blocks the first touch with the checklist 132ms
     ✓ antigravity: deny mode allows the retry (dedup lets the second call through) 187ms
   ✓ gateguard behaviour parity — no-op and fail-open (5)
     ✓ claude: an edit payload with no file path is ignored 75ms
     ✓ cursor: an edit payload with no file path is ignored 77ms
     ✓ opencode: an edit payload with no file path is ignored 2ms
     ✓ codex: an edit payload with no file path is ignored 108ms
     ✓ antigravity: an edit payload with no file path is ignored 90ms
   ✓ gateguard behaviour parity — corrupt state (4)
     ✓ claude: unparseable session state still advises, and deny does not loop 170ms
     ✓ cursor: unparseable session state still advises, and deny does not loop 180ms
     ✓ opencode: unparseable session state still advises, and deny does not loop 7ms
     ✓ codex: unparseable session state still advises, and deny does not loop 199ms
   ✓ gateguard behaviour parity — state folders (21)
     ✓ claude: dedup state lives in a per-user folder 88ms
     ✓ claude: another user's shared folder does not cost the session its dedup 213ms
     ✓ claude: an unwritable state folder still delivers the checklist 94ms
     ✓ claude: deny mode with an unwritable state folder never blocks the retry 280ms
     ✓ cursor: dedup state lives in a per-user folder 107ms
     ✓ cursor: another user's shared folder does not cost the session its dedup 171ms
     ✓ cursor: an unwritable state folder still delivers the checklist 125ms
     ✓ cursor: deny mode with an unwritable state folder never blocks the retry 167ms
     ✓ opencode: dedup state lives in a per-user folder 4ms
     ✓ opencode: another user's shared folder does not cost the session its dedup 5ms
     ✓ opencode: an unwritable state folder still delivers the checklist 3ms
     ✓ opencode: deny mode with an unwritable state folder never blocks the retry 4ms
     ✓ codex: dedup state lives in a per-user folder 87ms
     ✓ codex: another user's shared folder does not cost the session its dedup 167ms
     ✓ codex: an unwritable state folder still delivers the checklist 91ms
     ✓ codex: deny mode with an unwritable state folder never blocks the retry 211ms
     ✓ antigravity: dedup state lives in a per-user folder 91ms
     ✓ antigravity: another user's shared folder does not cost the session its dedup 225ms
     ✓ antigravity: an unwritable state folder still delivers the checklist 107ms
     ✓ antigravity: deny mode with an unwritable state folder never blocks the retry 253ms
     ✓ opencode: an unwritable state folder warns once per session, not on every edit 6ms
   ✓ antigravity deny-once delivery — retry folder (3)
     ✓ another user's shared retry folder does not cost the checklist 223ms
     ✓ an unwritable retry folder allows the call instead of denying it with no way through 230ms
     ✓ adviseOnce returns allow, never throws, when the retry folder cannot be written 4ms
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
     ✓ claude and cursor blocks are byte-identical 1ms
     ✓ every host's generated block carries the shared engine verbatim 1ms
     ✓ the codex block carries the same advisory texts as the claude twin 1ms
     ✓ the codex block matches apply_patch and parses the V4A envelope 0ms
     ✓ codex advises on the *** Move to: target of a renaming patch 192ms
     ✓ the opencode block carries the same advisory texts as the CJS twins 1ms
   ✓ gateguard parity — documented deviations (4)
     ✓ only Claude distinguishes Edit from Write for the new-file nudge 138ms
     ✓ blocking is expressed differently per host but means the same thing 249ms
     ✓ Antigravity delivers the checklist by denying the first edit once; the retry passes 263ms
     ✓ malformed stdin is a CJS-hook concern only 172ms
   ✓ codex gateguard — complete-block batching (2)
     ✓ reserves notices inside conservative host budgets 196ms
     ✓ acknowledges only complete selected blocks on verified routes 299ms
   ✓ codex gateguard — complete patches and shell (1)
     ✓ routes Codex complete patches and initial shell commands 965ms
   ✓ opencode gateguard — edit coverage and boundary (1)
     ✓ preserves OpenCode edit coverage and after-execute boundary 87ms
   ✓ gateguard parity — rendered shell advice (3)
     ✓ keeps rendered classification advice and acknowledgement equivalent 3396ms
     ✓ keeps a fetch-plus-edit command advised within each host budget 615ms
     ✓ bounds rendered cold-start time and complete response size 2593ms
   ✓ edit tiers › a live hook or permission file edit is a hard deny on all five hosts 1421ms
   ✓ edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny 1329ms
   ✓ edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file 2074ms
   ✓ edit tiers › a ledger hand edit is a hard deny 1394ms
   ✓ edit tiers › a .github/workflows edit is refused once, then runs 1605ms
   ✓ edit tiers › a write in a system temp folder is refused once, then runs with no checklist 1567ms
   ✓ edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist 1612ms
   ✓ scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does 997ms
   ✓ scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts 1169ms
   ✓ scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host 400ms
   ✓ scratch › a Codex patch with a tmp/ target and a repo target advises only the repo target 108ms
   ✓ edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other 1369ms
   ✓ edit tiers › an absolute path to a ledger or live file is a hard deny from a subfolder 1450ms
   ✓ shell advice › a shell edit from a subfolder acknowledges the file the edit tools name 1294ms
   ✓ scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 1247ms
   ✓ shell advice › every gateguard bundle holds what shellTargetBlocks calls 18ms
   ✓ each host exempts only its own plan file 915ms
   ✓ Antigravity's swarm plan.json write is not held 633ms
   ✓ Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold 88ms
   × Antigravity swarm plan.json is exempt when brain is a symlink 109ms
   × Antigravity holds another conversation's swarm plan.json and Windows cross-drive plan.json paths 92ms
   ✓ a Codex subagent gets its own first-edit checklist 434ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > Antigravity swarm plan.json is exempt when brain is a symlink
AssertionError: expected '[bkit GateGuard] `/Users/christian/Do…' not to contain 'lies outside the repository'

- Expected
+ Received

- lies outside the repository
+ [bkit GateGuard] `/Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused/tmp/gg-parity-brain-1Pi10N/gg-parity-4226-556-q1trzr6f4vs/.system_generated/swarm/plan.json` is a CI workflow file or lies outside the repository, so this first edit call is refused.
+ Check the change is intended before you repeat it.
+ This call was held once so you see this advisory. Repeat the same call to proceed.

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1982:32
    1980|       const env = { ANTIGRAVITY_APP_DATA_DIR: appData };
    1981|       const own = await run("antigravity", { file: planViaSymlink, ses…
    1982|       expect(own.advisory).not.toContain("lies outside the repository"…
       |                                ^
    1983|       expect(own.blocked).toBe(false);
    1984|       expect(own.advisory).toBe("");
 ❯ inEditTierRepo .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1535:12
 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1979:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > Antigravity holds another conversation's swarm plan.json and Windows cross-drive plan.json paths
AssertionError: other conversation's plan.json: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:2015:63
    2013|       const env = { ANTIGRAVITY_APP_DATA_DIR: appData };
    2014|       const other = await run("antigravity", { file: otherPlan, sessio…
    2015|       expect(other.blocked, "other conversation's plan.json").toBe(tru…
       |                                                               ^
    2016|       expect(other.advisory, "other conversation's plan.json").toConta…
    2017|         "lies outside the repository",
 ❯ inEditTierRepo .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1535:12
 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:2012:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 390 passed (392)
   Start at  16:53:44
   Duration  63.33s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-cRzVzQ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
