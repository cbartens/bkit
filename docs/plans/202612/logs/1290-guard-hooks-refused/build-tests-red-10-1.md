Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 10, attempt 1

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 27 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity swarm plan.json is allowed when workspacePaths[0] has no git root" | red | failure: expected { decision: 'deny', …(1) } to deeply equal { decision: 'allow' } |
| 27 | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` "plan-mode write under ~/.claude/plans is not held when cwd has no git root" | red | failure: expected '{"hookSpecificOutput":{"hookEventName…' to be '' // Object.is equality |
| 28 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "mayNameKeyFile classifies POSIX negated bracket classes containing a literal closing bracket" | red | failure: id_rs[!]]: expected null to be 'key' // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 453ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (394 tests | 1 failed) 63249ms
   ✓ gateguard behaviour parity — advisory content (210)
     ✓ claude (42)
       ✓ first edit to an existing file gets the investigation checklist 126ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 88ms
       ✓ a gate-config path gets the weaken-the-gate advisory 102ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 84ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 99ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 122ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 81ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 93ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 90ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 103ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 131ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 122ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 124ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 93ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 99ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 104ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 93ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 92ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 122ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 104ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 110ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 83ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 94ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 99ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 117ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 99ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 103ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 86ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 112ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 90ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 113ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 102ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 93ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 84ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 91ms
       ✓ ordinary file README.md is not treated as a gate config 84ms
       ✓ ordinary file src/index.ts is not treated as a gate config 86ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 84ms
       ✓ mixed-purpose package.json is not treated as a gate config 85ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 90ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 96ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 122ms
     ✓ cursor (42)
       ✓ first edit to an existing file gets the investigation checklist 91ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 82ms
       ✓ a gate-config path gets the weaken-the-gate advisory 94ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 102ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 78ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 92ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 86ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 96ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 107ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 93ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 179ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 84ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 88ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 84ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 81ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 78ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 86ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 79ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 84ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 89ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 93ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 83ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 90ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 100ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 85ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 91ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 81ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 123ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 94ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 84ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 101ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 82ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 85ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 105ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 111ms
       ✓ ordinary file README.md is not treated as a gate config 95ms
       ✓ ordinary file src/index.ts is not treated as a gate config 99ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 88ms
       ✓ mixed-purpose package.json is not treated as a gate config 110ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 110ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 101ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 81ms
     ✓ opencode (42)
       ✓ first edit to an existing file gets the investigation checklist 102ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 6ms
       ✓ a gate-config path gets the weaken-the-gate advisory 5ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 4ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 4ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 4ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 4ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 6ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 4ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 4ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 4ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 4ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 4ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 4ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 4ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 5ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 4ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 6ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 5ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 6ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 11ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 5ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 6ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 4ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 8ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 4ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 3ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 5ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 4ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 4ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 4ms
       ✓ ordinary file README.md is not treated as a gate config 4ms
       ✓ ordinary file src/index.ts is not treated as a gate config 4ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 4ms
       ✓ mixed-purpose package.json is not treated as a gate config 10ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 17ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 4ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 4ms
     ✓ codex (42)
       ✓ first edit to an existing file gets the investigation checklist 96ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 88ms
       ✓ a gate-config path gets the weaken-the-gate advisory 85ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 90ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 104ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 92ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 107ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 103ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 74ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 77ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 84ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 82ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 84ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 90ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 110ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 94ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 102ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 79ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 88ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 102ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 82ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 94ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 91ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 115ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 89ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 103ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 88ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 91ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 81ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 80ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 78ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 88ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 91ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 94ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 88ms
       ✓ ordinary file README.md is not treated as a gate config 88ms
       ✓ ordinary file src/index.ts is not treated as a gate config 91ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 78ms
       ✓ mixed-purpose package.json is not treated as a gate config 94ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 89ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 99ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 127ms
     ✓ antigravity (42)
       ✓ first edit to an existing file gets the investigation checklist 99ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 102ms
       ✓ a gate-config path gets the weaken-the-gate advisory 105ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 124ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 94ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 92ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 137ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 92ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 97ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 101ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 93ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 91ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 97ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 100ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 107ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 105ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 103ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 105ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 100ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 90ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 108ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 102ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 108ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 83ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 85ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 87ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 110ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 85ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 91ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 97ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 85ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 101ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 96ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 106ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 88ms
       ✓ ordinary file README.md is not treated as a gate config 100ms
       ✓ ordinary file src/index.ts is not treated as a gate config 89ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 93ms
       ✓ mixed-purpose package.json is not treated as a gate config 131ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 133ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 110ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 94ms
   ✓ gateguard behaviour parity — template copies (45)
     ✓ claude: a consumer's .bkit/templates/.vale.ini is not a gate config 136ms
     ✓ claude: a consumer's root .vale.ini is a gate config 90ms
     ✓ claude: bkit's own .bkit/templates/.vale.ini is a gate config 96ms
     ✓ claude: bkit's own .bkit/templates/prettierignore.example sample is a gate config 83ms
     ✓ claude: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 115ms
     ✓ claude: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 122ms
     ✓ claude: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 105ms
     ✓ claude: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 120ms
     ✓ claude: a folder that merely ends in .bkit/templates is not a template copy 176ms
     ✓ cursor: a consumer's .bkit/templates/.vale.ini is not a gate config 107ms
     ✓ cursor: a consumer's root .vale.ini is a gate config 109ms
     ✓ cursor: bkit's own .bkit/templates/.vale.ini is a gate config 81ms
     ✓ cursor: bkit's own .bkit/templates/prettierignore.example sample is a gate config 89ms
     ✓ cursor: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 84ms
     ✓ cursor: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 99ms
     ✓ cursor: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 98ms
     ✓ cursor: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 93ms
     ✓ cursor: a folder that merely ends in .bkit/templates is not a template copy 91ms
     ✓ opencode: a consumer's .bkit/templates/.vale.ini is not a gate config 25ms
     ✓ opencode: a consumer's root .vale.ini is a gate config 10ms
     ✓ opencode: bkit's own .bkit/templates/.vale.ini is a gate config 6ms
     ✓ opencode: bkit's own .bkit/templates/prettierignore.example sample is a gate config 7ms
     ✓ opencode: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 8ms
     ✓ opencode: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 30ms
     ✓ opencode: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 24ms
     ✓ opencode: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 7ms
     ✓ opencode: a folder that merely ends in .bkit/templates is not a template copy 6ms
     ✓ codex: a consumer's .bkit/templates/.vale.ini is not a gate config 95ms
     ✓ codex: a consumer's root .vale.ini is a gate config 82ms
     ✓ codex: bkit's own .bkit/templates/.vale.ini is a gate config 79ms
     ✓ codex: bkit's own .bkit/templates/prettierignore.example sample is a gate config 79ms
     ✓ codex: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 93ms
     ✓ codex: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 119ms
     ✓ codex: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 119ms
     ✓ codex: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 89ms
     ✓ codex: a folder that merely ends in .bkit/templates is not a template copy 92ms
     ✓ antigravity: a consumer's .bkit/templates/.vale.ini is not a gate config 106ms
     ✓ antigravity: a consumer's root .vale.ini is a gate config 92ms
     ✓ antigravity: bkit's own .bkit/templates/.vale.ini is a gate config 120ms
     ✓ antigravity: bkit's own .bkit/templates/prettierignore.example sample is a gate config 94ms
     ✓ antigravity: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 98ms
     ✓ antigravity: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 111ms
     ✓ antigravity: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 108ms
     ✓ antigravity: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 91ms
     ✓ antigravity: a folder that merely ends in .bkit/templates is not a template copy 85ms
   ✓ gateguard behaviour parity — docs density advisory (25)
     ✓ claude: fires on docs/architecture.md (a docs markdown file) 94ms
     ✓ claude: fires on .bkit/shared/docs/architecture.md (nested docs tree) 90ms
     ✓ claude: does not fire on Documents/architecture.md (segment match, not substring) 89ms
     ✓ claude: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 106ms
     ✓ claude: does not fire on docs/knowledge.jsonl (gated on .md) 90ms
     ✓ cursor: fires on docs/architecture.md (a docs markdown file) 92ms
     ✓ cursor: fires on .bkit/shared/docs/architecture.md (nested docs tree) 89ms
     ✓ cursor: does not fire on Documents/architecture.md (segment match, not substring) 82ms
     ✓ cursor: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 93ms
     ✓ cursor: does not fire on docs/knowledge.jsonl (gated on .md) 75ms
     ✓ opencode: fires on docs/architecture.md (a docs markdown file) 6ms
     ✓ opencode: fires on .bkit/shared/docs/architecture.md (nested docs tree) 7ms
     ✓ opencode: does not fire on Documents/architecture.md (segment match, not substring) 5ms
     ✓ opencode: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 7ms
     ✓ opencode: does not fire on docs/knowledge.jsonl (gated on .md) 2ms
     ✓ codex: fires on docs/architecture.md (a docs markdown file) 94ms
     ✓ codex: fires on .bkit/shared/docs/architecture.md (nested docs tree) 91ms
     ✓ codex: does not fire on Documents/architecture.md (segment match, not substring) 103ms
     ✓ codex: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 105ms
     ✓ codex: does not fire on docs/knowledge.jsonl (gated on .md) 111ms
     ✓ antigravity: fires on docs/architecture.md (a docs markdown file) 116ms
     ✓ antigravity: fires on .bkit/shared/docs/architecture.md (nested docs tree) 106ms
     ✓ antigravity: does not fire on Documents/architecture.md (segment match, not substring) 116ms
     ✓ antigravity: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 118ms
     ✓ antigravity: does not fire on docs/knowledge.jsonl (gated on .md) 111ms
   ✓ gateguard behaviour parity — dedup (10)
     ✓ claude: second touch of the same file in the same session is silent 243ms
     ✓ claude: a different file in the same session warns again 204ms
     ✓ cursor: second touch of the same file in the same session is silent 204ms
     ✓ cursor: a different file in the same session warns again 260ms
     ✓ opencode: second touch of the same file in the same session is silent 8ms
     ✓ opencode: a different file in the same session warns again 16ms
     ✓ codex: second touch of the same file in the same session is silent 212ms
     ✓ codex: a different file in the same session warns again 207ms
     ✓ antigravity: second touch of the same file in the same session is silent 186ms
     ✓ antigravity: a different file in the same session warns again 183ms
   ✓ gateguard behaviour parity — modes (15)
     ✓ claude: BKIT_GATEGUARD=off is a total no-op 120ms
     ✓ claude: BKIT_GATEGUARD=deny blocks the first touch with the checklist 127ms
     ✓ claude: deny mode allows the retry (dedup lets the second call through) 191ms
     ✓ cursor: BKIT_GATEGUARD=off is a total no-op 90ms
     ✓ cursor: BKIT_GATEGUARD=deny blocks the first touch with the checklist 120ms
     ✓ cursor: deny mode allows the retry (dedup lets the second call through) 197ms
     ✓ opencode: BKIT_GATEGUARD=off is a total no-op 3ms
     ✓ opencode: BKIT_GATEGUARD=deny blocks the first touch with the checklist 7ms
     ✓ opencode: deny mode allows the retry (dedup lets the second call through) 10ms
     ✓ codex: BKIT_GATEGUARD=off is a total no-op 88ms
     ✓ codex: BKIT_GATEGUARD=deny blocks the first touch with the checklist 101ms
     ✓ codex: deny mode allows the retry (dedup lets the second call through) 195ms
     ✓ antigravity: BKIT_GATEGUARD=off is a total no-op 121ms
     ✓ antigravity: BKIT_GATEGUARD=deny blocks the first touch with the checklist 130ms
     ✓ antigravity: deny mode allows the retry (dedup lets the second call through) 266ms
   ✓ gateguard behaviour parity — no-op and fail-open (5)
     ✓ claude: an edit payload with no file path is ignored 84ms
     ✓ cursor: an edit payload with no file path is ignored 100ms
     ✓ opencode: an edit payload with no file path is ignored 5ms
     ✓ codex: an edit payload with no file path is ignored 97ms
     ✓ antigravity: an edit payload with no file path is ignored 100ms
   ✓ gateguard behaviour parity — corrupt state (4)
     ✓ claude: unparseable session state still advises, and deny does not loop 233ms
     ✓ cursor: unparseable session state still advises, and deny does not loop 196ms
     ✓ opencode: unparseable session state still advises, and deny does not loop 19ms
     ✓ codex: unparseable session state still advises, and deny does not loop 226ms
   ✓ gateguard behaviour parity — state folders (21)
     ✓ claude: dedup state lives in a per-user folder 95ms
     ✓ claude: another user's shared folder does not cost the session its dedup 250ms
     ✓ claude: an unwritable state folder still delivers the checklist 109ms
     ✓ claude: deny mode with an unwritable state folder never blocks the retry 261ms
     ✓ cursor: dedup state lives in a per-user folder 125ms
     ✓ cursor: another user's shared folder does not cost the session its dedup 272ms
     ✓ cursor: an unwritable state folder still delivers the checklist 101ms
     ✓ cursor: deny mode with an unwritable state folder never blocks the retry 256ms
     ✓ opencode: dedup state lives in a per-user folder 5ms
     ✓ opencode: another user's shared folder does not cost the session its dedup 6ms
     ✓ opencode: an unwritable state folder still delivers the checklist 3ms
     ✓ opencode: deny mode with an unwritable state folder never blocks the retry 7ms
     ✓ codex: dedup state lives in a per-user folder 93ms
     ✓ codex: another user's shared folder does not cost the session its dedup 200ms
     ✓ codex: an unwritable state folder still delivers the checklist 90ms
     ✓ codex: deny mode with an unwritable state folder never blocks the retry 170ms
     ✓ antigravity: dedup state lives in a per-user folder 88ms
     ✓ antigravity: another user's shared folder does not cost the session its dedup 195ms
     ✓ antigravity: an unwritable state folder still delivers the checklist 120ms
     ✓ antigravity: deny mode with an unwritable state folder never blocks the retry 221ms
     ✓ opencode: an unwritable state folder warns once per session, not on every edit 7ms
   ✓ antigravity deny-once delivery — retry folder (3)
     ✓ another user's shared retry folder does not cost the checklist 200ms
     ✓ an unwritable retry folder allows the call instead of denying it with no way through 227ms
     ✓ adviseOnce returns allow, never throws, when the retry folder cannot be written 4ms
   ✓ gateguard structural parity (21)
     ✓ claude: carries slash-comment markers with start before end 0ms
     ✓ claude: the managed block never emits or reads stdin 0ms
     ✓ claude: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ cursor: carries slash-comment markers with start before end 0ms
     ✓ cursor: the managed block never emits or reads stdin 0ms
     ✓ cursor: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ opencode: carries slash-comment markers with start before end 2ms
     ✓ opencode: the managed block never emits or reads stdin 1ms
     ✓ opencode: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ codex: carries slash-comment markers with start before end 0ms
     ✓ codex: the managed block never emits or reads stdin 1ms
     ✓ codex: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ antigravity: carries slash-comment markers with start before end 0ms
     ✓ antigravity: the managed block never emits or reads stdin 0ms
     ✓ antigravity: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ claude and cursor blocks are byte-identical 1ms
     ✓ every host's generated block carries the shared engine verbatim 3ms
     ✓ the codex block carries the same advisory texts as the claude twin 1ms
     ✓ the codex block matches apply_patch and parses the V4A envelope 0ms
     ✓ codex advises on the *** Move to: target of a renaming patch 186ms
     ✓ the opencode block carries the same advisory texts as the CJS twins 1ms
   ✓ gateguard parity — documented deviations (4)
     ✓ only Claude distinguishes Edit from Write for the new-file nudge 95ms
     ✓ blocking is expressed differently per host but means the same thing 210ms
     ✓ Antigravity delivers the checklist by denying the first edit once; the retry passes 216ms
     ✓ malformed stdin is a CJS-hook concern only 182ms
   ✓ codex gateguard — complete-block batching (2)
     ✓ reserves notices inside conservative host budgets 196ms
     ✓ acknowledges only complete selected blocks on verified routes 300ms
   ✓ codex gateguard — complete patches and shell (1)
     ✓ routes Codex complete patches and initial shell commands 964ms
   ✓ opencode gateguard — edit coverage and boundary (1)
     ✓ preserves OpenCode edit coverage and after-execute boundary 132ms
   ✓ gateguard parity — rendered shell advice (3)
     ✓ keeps rendered classification advice and acknowledgement equivalent 3813ms
     ✓ keeps a fetch-plus-edit command advised within each host budget 917ms
     ✓ bounds rendered cold-start time and complete response size 2945ms
   ✓ edit tiers › a live hook or permission file edit is a hard deny on all five hosts 1881ms
   ✓ edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny 1562ms
   ✓ edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file 2249ms
   ✓ edit tiers › a ledger hand edit is a hard deny 1357ms
   ✓ edit tiers › a .github/workflows edit is refused once, then runs 1899ms
   ✓ edit tiers › a write in a system temp folder is refused once, then runs with no checklist 1525ms
   ✓ edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist 1639ms
   ✓ scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does 1026ms
   ✓ scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts 968ms
   ✓ scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host 307ms
   ✓ scratch › a Codex patch with a tmp/ target and a repo target advises only the repo target 95ms
   ✓ edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other 1247ms
   ✓ edit tiers › an absolute path to a ledger or live file is a hard deny from a subfolder 1576ms
   ✓ shell advice › a shell edit from a subfolder acknowledges the file the edit tools name 1488ms
   ✓ scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 1347ms
   ✓ shell advice › every gateguard bundle holds what shellTargetBlocks calls 25ms
   ✓ each host exempts only its own plan file 1085ms
   ✓ Antigravity's swarm plan.json write is not held 718ms
   ✓ Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold 116ms
   ✓ Antigravity swarm plan.json is exempt when brain is a symlink 182ms
   ✓ Antigravity holds another conversation's swarm plan.json and Windows cross-drive plan.json paths 184ms
   ✓ a Codex subagent gets its own first-edit checklist 349ms
   ✓ GateGuard keeps in-repo checklists and outside-repo holds when os.homedir throws 6ms
   × Antigravity swarm plan.json is allowed when workspacePaths[0] has no git root 119ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > Antigravity swarm plan.json is allowed when workspacePaths[0] has no git root
AssertionError: expected { decision: 'deny', …(1) } to deeply equal { decision: 'allow' }

- Expected
+ Received

  {
-   "decision": "allow",
+   "decision": "deny",
+   "reason": "[bkit GateGuard] First edit to `plan.json` this session. Before you edit, confirm each point below, and investigate any you cannot answer:
+ - Confirm you read this file and the exact symbols and lines you are about to change.
+ - Confirm the exact field names, types and signatures you are changing.
+ - Confirm the callers and importers the change affects, by searching or reading the code.
+ - Confirm the symbols, flags and configs the change needs exist, by searching or reading the code.
+ - Confirm the external data contracts (database schemas, APIs and SDKs) the change affects, by checking their actual shape.
+ - Confirm the change follows the patterns and conventions already in this file or its neighbours where feasible, by reading the code.
+ - Confirm the user instructions or plan tasks the change serves, by quoting them, not from memory.
+ Advisory: proceed once satisfied.
+ This call was held once so you see this advisory. Repeat the same call to proceed.",
  }

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:2204:17
    2202|     expect(res.status).toBe(0);
    2203|     const out = JSON.parse(res.stdout.trim()) as { decision?: string; …
    2204|     expect(out).toEqual({ decision: "allow" });
       |                 ^
    2205|   } finally {
    2206|     fs.rmSync(appData, { recursive: true, force: true });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 393 passed (394)
   Start at  23:29:53
   Duration  64.08s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Co9vRr/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 346ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

 ❯ .bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts (36 tests | 1 failed) 5627ms
   ✓ gateguard hook — advisory (default mode) (4)
     ✓ injects an investigation checklist on first edit, never blocks 115ms
     ✓ matches Write and MultiEdit too 237ms
     ✓ dedups: second edit of the same file in the same session is a no-op 184ms
     ✓ warns again for a different file in the same session 187ms
   ✓ gateguard hook — reuse advisory (new-file Write) (3)
     ✓ emits a reuse/anti-duplicate checklist for a Write to a new (nonexistent) path 84ms
     ✓ a Write to an EXISTING path gets the investigation checklist, not reuse 96ms
     ✓ an Edit to a nonexistent path stays on the investigation checklist (reuse is Write-only) 93ms
   ✓ gateguard hook — config protection (item D) (10)
     ✓ emits the gate-config advisory for tsconfig.json 88ms
     ✓ tells agents inside /bkit-* workflows to record the block, never self-approve 90ms
     ✓ flags vitest.config.ts as a gate config 80ms
     ✓ flags eslint.config.mjs as a gate config 99ms
     ✓ flags .prettierrc as a gate config 153ms
     ✓ flags slop-scan.config.json as a gate config 151ms
     ✓ flags .vale.ini as a gate config 104ms
     ✓ flags .lintstagedrc.json as a gate config 91ms
     ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a config edit to the normal checklist 84ms
     ✓ a normal source file is not treated as a gate config 80ms
   ✓ gateguard hook — deny flip (BKIT_GATEGUARD=deny) (2)
     ✓ denies the first touch with the checklist as the reason 119ms
     ✓ allows the retry (dedup) after the first deny 212ms
   ✓ gateguard hook — no-op / fail-open cases (7)
     ✓ BKIT_GATEGUARD=off disables the hook 112ms
     ✓ subagents are NOT exempt — an agent_id payload still gets the checklist 94ms
     ✓ a subagent sharing its parent's session_id gets its own checklist, once 339ms
     ✓ ignores non-edit tools 102ms
     ✓ ignores an edit payload with no file path 90ms
     ✓ fails open on malformed JSON stdin 83ms
     ✓ fails open on empty stdin 108ms
   ✓ gateguard hook — docs/*.md density advisory (#422) (5)
     ✓ appends the density advisory for a docs/ markdown file 91ms
     ✓ does NOT match a Documents/ ancestor (segment match, not substring) 78ms
     ✓ excludes docs/plans/ (plan template governs those, not the docs register) 84ms
     ✓ does NOT match a docs/ jsonl file below the ledger folder (gated on .md) 85ms
     ✓ matches a nested docs/ tree via segment match (.bkit/shared/docs/architecture.md) 75ms
   ✓ gateguard hook — shell and notebook advice (shared identity) (1)
     ✓ routes Claude notebook and shell targets through shared advice 1099ms
   ❯ gateguard hook — host plan file (4)
     ✓ plan-mode write under ~/.claude/plans is not held 284ms
     ✓ plan-mode write under ~/.claude/plans is not held when BKIT_GATEGUARD is deny 131ms
     × plan-mode write under ~/.claude/plans is not held when cwd has no git root 120ms
     ✓ other out-of-repo edits are still held once 273ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts > gateguard hook — host plan file > plan-mode write under ~/.claude/plans is not held when cwd has no git root
AssertionError: expected '{"hookSpecificOutput":{"hookEventName…' to be '' // Object.is equality

- Expected
+ Received

+ {"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":"[bkit GateGuard] New file `bkit-plan-mode-nogit-test.md` this session. Before you add it, confirm each point below, and investigate any you cannot answer:\n- Confirm existing code does not already provide the capability, by searching or reading the code.\n- Confirm existing code cannot be reused or extended to provide the capability, by searching or reading the code.\n- Confirm anything the new code supersedes is deleted rather than left as duplicate work, by checking the removal.\n- Confirm the location and naming fit the project's architecture, topology and standards, by searching or reading the code.\n- Confirm the structures, patterns and conventions follow the closest equivalent files where feasible, by reading the code.\nEvolve existing code first.\nAdvisory: proceed once satisfied."}}

 ❯ .bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts:471:32
    469|     });
    470|     expect(planned.status).toBe(0);
    471|     expect(planned.raw.trim()).toBe("");
       |                                ^
    472|     expect(hookOutput(planned)["permissionDecision"]).toBeUndefined();
    473|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 35 passed (36)
   Start at  23:31:00
   Duration  6.78s (tests 96%, setup 2%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-VumaoH/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

Found 0 warnings and 0 errors.
Finished in 292ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (84 tests | 1 failed) 14405ms
   ✓ hold-once › an identical retry in the same session is allowed and marked retried 12ms
   ✓ hold-once › a different command or another session is refused again 9ms
   ✓ redactCommand › replaces tokens, KEY=value values and URL credentials 5ms
   ✓ hard tier › a --force-with-lease push is refused on every call 11ms
   ✓ hard tier › a --force-if-includes push is refused on every call 5ms
   ✓ hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused 14ms
   ✓ hard tier › sudo and doas are refused 4ms
   ✓ hard tier › publish, gh repo delete, text ceiling update and manage end are refused 4ms
   ✓ hard tier › root deletes and root chmod are refused 5ms
   ✓ refuse-once tier › recoverable git commands are refused once 16ms
   ✓ refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once 8ms
   ✓ allow tier › git stash list and show are allowed anywhere 49ms
   ✓ allow tier › a bkit [skip ci] commit is not refused 31ms
   ✓ chained and wrapped forms keep their tier 6ms
   ✓ a command past the analysis limit is a hard deny with split advice 161ms
   ✓ a command past the parse deadline is refused once 4ms
   ✓ fetch tier › curl to an off-allowlist host is refused once 13ms
   ✓ secret tier › sending a .env file off the machine is a hard deny 5ms
   ✓ secret tier › a shell read of a .env file is refused once 45ms
   ✓ secret tier › a command substitution inside a ${VAR:-...} default is still a secret read 9ms
   ✓ secret tier › a private-key content read is a hard deny on every host 5ms
   ✓ secret tier › an inline script or a grep pattern is not a file read; real reads still are 11ms
   ✓ secret tier › fixture commands that send .env values off the machine are hard denies 6ms
   ✓ secret tier › a secret-named variable sent to a host off the allowlist is a hard deny on every call and host 48ms
   ✓ secret tier › a secret-named variable sent to an allowlisted host keeps today's tier 15ms
   ✓ secret tier › a secret-named variable sent only to this machine is not a hard deny 19ms
   ✓ secret tier › a non-secret variable or an unexpanded secret name is only the fetch tier 12ms
   ✓ lost-work tier › plain git restore and git clean are refused once, a forced clean is denied 6ms
   ✓ lost-work tier › one call checks each checkout once, however many places a cd leaves 5ms
   ✓ production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production 62ms
   ✓ production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production 6ms
   ✓ production tier › a push to a feature branch that tracks main is refused once 235ms
   ✓ production tier › an empty DEFAULT_BRANCH render reads as main 14ms
   ✓ production tier › no verdict is ask unless production, chat and a prompting host 309ms
   ✓ edit tiers › a shell redirect into a ledger file is a hard deny 40ms
   ✓ edit tiers › a numbered-descriptor redirect into a ledger file is a hard deny 7ms
   ✓ chained forms › a ledger or live-file write after a refused-once or production command is a hard deny 62ms
   ✓ production › matching, wildcard and tag-glob refspecs and --follow-tags are production 75ms
   ✓ production tier › gh release create is production 14ms
   ✓ edit tiers › a shell write to a live hook or permission file is a hard deny 32ms
   ✓ chained forms › a shell write into a live hook or permission file is a hard deny 81ms
   ✓ edit tiers › a ledger or live-file write from a subfolder resolves against the checkout's top folder 12ms
   ✓ edit tiers › rm, unlink, truncate, mv, cp, tee and dd of a ledger or live file are hard denies 170ms
   ✓ edit tiers › an in-place edit under an unreadable folder keeps the push and refuse-once verdicts 16ms
   ✓ edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical 3ms
   ✓ production tier › the fixture lists of gh writes and reads keep their tiers 3ms
   ✓ scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder 6ms
   ✓ scratch › isScratchPath is true for a path outside the repository 4ms
   ✓ scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory 6ms
   ✓ scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it 7ms
   ✓ scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout 18ms
   ✓ scratch › a shell write naming a repo file and a tmp/ file lists only the repo file 6ms
   ✓ scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target 29ms
   ✓ scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict 11ms
   ✓ scratch › isScratchPath from a linked worktree is false for a main-checkout file and for the main checkout's tmp/ 14ms
   ✓ scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict 19ms
   ✓ scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository 7ms
   ✓ scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder 7ms
   ✓ scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict 23ms
   ✓ scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file 25ms
   ✓ shell-lex reads $'...' as one quoted word and does not decode its escapes 4ms
   ✓ decisions apply --by=owner asks on Claude, Cursor and Antigravity in every mode, and a managed run refuses it on Codex and OpenCode without proof of a prompt 2036ms
   ✓ "$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner 1246ms
   ✓ an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own 710ms
   ✓ an owner answer chained with a production command in a direct chat is refused, not asked as production alone 25ms
   ✓ on Codex the npx bkit owner answer is the standard form and every other spelling is refused with the npx retry command 454ms
   ✓ a managed run on Codex leaves the owner answer to the host prompt when the reviewer is user 380ms
   ✓ a managed run on Codex names the unreadable session log instead of the reviewer setting 215ms
   ✓ a managed run on Codex refuses the owner answer when the checkout lacks bkit's prompt rule 259ms
   ✓ a managed run on OpenCode leaves the owner answer to the host prompt only when the bkit policy is present 581ms
   ✓ a managed run on OpenCode refuses the owner answer when a higher-ranked config allows auto-approval 966ms
   ✓ Antigravity asks for the owner answer in every mode and still denies production commands 321ms
   ✓ decisions apply --by=manager and --by=headless get no ask and no refusal on any host in any mode 200ms
   ✓ managed sensitive-file owner answers ask on Claude and keep the Codex managed-run refusal 253ms
   ✓ on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command 626ms
   ✓ every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path 3403ms
   ✓ the guard's bkit path lookup matches resolveBkitBinary for a pinned bkit, a PATH bkit and a worktree 483ms
   ✓ secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget 4ms
   ✓ secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret 10ms
   ✓ secretFileKind stays linear on large brace alternations with unclosed brackets or braces 74ms
   ✓ mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping .ssh/*.pub non-secret 11ms
   ✓ advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny 151ms
   ✓ mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insensitively 13ms
   × mayNameKeyFile classifies POSIX negated bracket classes containing a literal closing bracket 107ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > mayNameKeyFile classifies POSIX negated bracket classes containing a literal closing bracket
AssertionError: id_rs[!]]: expected null to be 'key' // Object.is equality

- Expected:
"key"

+ Received:
null

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:2406:46
    2404|     "~/.ssh/id_rs[^]]",
    2405|   ]) {
    2406|     expect(secretFileKind(keyGlob), keyGlob).toBe("key");
       |                                              ^
    2407|   }
    2408|   expect(secretFileKind("id_rs[!]a]")).toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 83 passed (84)
   Start at  23:31:10
   Duration  15.28s (tests 98%, transform 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-HoK6um/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
