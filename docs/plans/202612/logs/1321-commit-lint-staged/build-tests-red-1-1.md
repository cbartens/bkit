Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1321-commit-lint-staged-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a staged engine file with a lint error" | red | failure: ⋯ Backing up original state… ✔ Done backing up original state (612e0bd)! ⋯ Running tasks for staged files… !(docs/{plans,audits}/**/*.md) — 1 file ⋯ prettier --write --ignore-unknown ✔ prettier --write --ignore-unknown ✔ Done running tasks for staged files! ⋯ Staging changes from tasks… ✔ Done staging changes from tasks! ⋯ Cleaning up temporary files… ✔ Done cleaning up temporary files! → prettier --write --ignore-unknown: .bkit/core/engine/lint-error.test.ts 27ms (unchanged) : expected +0 not to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted hook source and leaves it unchanged" | red | failure: ⋯ Backing up original state… ✔ Done backing up original state (4086309)! ⋯ Running tasks for staged files… !(docs/{plans,audits}/**/*.md) — 1 file ⋯ prettier --write --ignore-unknown ✔ prettier --write --ignore-unknown ✔ Done running tasks for staged files! ⋯ Staging changes from tasks… ✔ Done staging changes from tasks! ⋯ Cleaning up temporary files… ✔ Done cleaning up temporary files! → prettier --write --ignore-unknown: .bkit/core/hooks/badly-formatted.js 17ms : expected 'const a = { b: 1, c: 2 };\n' to be 'const a = { b:1,\n c:2 }\n' // Object.is equality |
| 1 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "ignores a lint error in an unstaged file" | red | failure: expected '⋯ Backing up original state…\n✔ Done …' to match /bkit:lint:file[\s\S]*…/staged\.test\.ts |
| 1 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "lintstagedrc.example.json" | red | failure: expected '{\n "docs/{plans,audits}/**/*.md": […' to be '{\n "docs/{plans,audits}/**/*.md": […' // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/lint-staged.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/lint-staged.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts (3 tests | 3 failed) 829ms
   ❯ the commit checks of this repo's lint-staged config (3)
     × refuses a staged engine file with a lint error 276ms
     × refuses a badly formatted hook source and leaves it unchanged 273ms
     × ignores a lint error in an unstaged file 277ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/lint-staged.integration.test.ts > the commit checks of this repo's lint-staged config > refuses a staged engine file with a lint error
AssertionError: ⋯ Backing up original state…
✔ Done backing up original state (612e0bd)!
⋯ Running tasks for staged files…
    !(docs/{plans,audits}/**/*.md) — 1 file
      ⋯ prettier --write --ignore-unknown

✔ prettier --write --ignore-unknown

✔ Done running tasks for staged files!
⋯ Staging changes from tasks…
✔ Done staging changes from tasks!
⋯ Cleaning up temporary files…
✔ Done cleaning up temporary files!

→ prettier --write --ignore-unknown:
.bkit/core/engine/lint-error.test.ts 27ms (unchanged)

: expected +0 not to be +0 // Object.is equality
 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts:98:40
     96|     const run = lintStaged();
     97|
     98|     expect(run.status, run.output).not.toBe(0);
       |                                        ^
     99|     expect(run.output).toContain("expect-expect");
    100|     expect(run.output).toContain("lint-error.test.ts");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/repo/lint-staged.integration.test.ts > the commit checks of this repo's lint-staged config > refuses a badly formatted hook source and leaves it unchanged
AssertionError: ⋯ Backing up original state…
✔ Done backing up original state (4086309)!
⋯ Running tasks for staged files…
    !(docs/{plans,audits}/**/*.md) — 1 file
      ⋯ prettier --write --ignore-unknown

✔ prettier --write --ignore-unknown

✔ Done running tasks for staged files!
⋯ Staging changes from tasks…
✔ Done staging changes from tasks!
⋯ Cleaning up temporary files…
✔ Done cleaning up temporary files!

→ prettier --write --ignore-unknown:
.bkit/core/hooks/badly-formatted.js 17ms

: expected 'const a = { b: 1, c: 2 };\n' to be 'const   a  =   { b:1,\n c:2 }\n' // Object.is equality

- Expected
+ Received

- const   a  =   { b:1,
-  c:2 }
+ const a = { b: 1, c: 2 };


 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts:112:35
    110|     const run = lintStaged();
    111|
    112|     expect(read(rel), run.output).toBe(bytes);
       |                                   ^
    113|     expect(git("show", `:${rel}`)).toBe(bytes);
    114|     expect(run.status, run.output).not.toBe(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/repo/lint-staged.integration.test.ts > the commit checks of this repo's lint-staged config > ignores a lint error in an unstaged file
AssertionError: expected '⋯ Backing up original state…\n✔ Done …' to match /bkit:lint:file[\s\S]*…/staged\.test\.ts

- Expected:
/bkit:lint:file[\s\S]*oxlint .*\/staged\.test\.ts/

+ Received:
"⋯ Backing up original state…
✔ Done backing up original state (682ced0)!
⋯ Running tasks for staged files…
    !(docs/{plans,audits}/**/*.md) — 1 file
      ⋯ prettier --write --ignore-unknown

✔ prettier --write --ignore-unknown

✔ Done running tasks for staged files!
⋯ Staging changes from tasks…
✔ Done staging changes from tasks!
⋯ Cleaning up temporary files…
✔ Done cleaning up temporary files!

→ prettier --write --ignore-unknown:
.bkit/core/engine/staged.test.ts 29ms (unchanged)

"

 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts:131:24
    129|     expect(run.status, run.output).toBe(0);
    130|     // The lint command ran, and its file list holds the staged file o…
    131|     expect(run.output).toMatch(/bkit:lint:file[\s\S]*oxlint .*\/staged…
       |                        ^
    132|     expect(run.output).not.toContain("unstaged.test.ts");
    133|     expect(read(unstaged)).toBe(LINT_ERROR_TEST);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed (3)
   Start at  02:09:11
   Duration  972ms (tests 96%, setup 2%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-h8QEN4/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/dogfood-templates.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/dogfood-templates.test.ts


 RUN  v5.1.2 /home/user/bkit

(node:1932) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:1932) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ❯ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests | 1 failed) 82ms
   ❯ this repo adopts its own templates (90)
     ✓ every template has an entry, and every entry is a template 5ms
     ✓ .github/workflows/bkit-health.yml 0ms
     ✓ .github/dependabot.yml 0ms
     ✓ scripts/ci/bkit-unit-budget.mjs 0ms
     ✓ scripts/ci/bkit-check-accepted-divergences.mjs 0ms
     ✓ scripts/ci/bkit-check-accepted-divergences.test.mjs 0ms
     ✓ scripts/ci/bkit-accepted-divergences.json 0ms
     ✓ scripts/ci/bkit-gate-changed.mjs 0ms
     ✓ scripts/cleanup/bkit-disk-prune.machine.mjs 0ms
     ✓ scripts/launchd/bkit-launchd.plist 0ms
     ✓ scripts/launchd/bkit-launchd.env.example 0ms
     ✓ docs/capabilities.md 0ms
     ✓ .claude/hooks/bkit-cloud-bootstrap.sh 1ms
     ✓ .github/workflows/bkit-ci.yml 4ms
     ✓ .github/renovate.json5 1ms
     ✓ .github/ISSUE_TEMPLATE/bkit-feature.yml 0ms
     ✓ .github/ISSUE_TEMPLATE/bkit-task.yml 0ms
     ✓ .github/ISSUE_TEMPLATE/bkit-bug.yml 0ms
     ✓ .husky/pre-commit 0ms
     ✓ .husky/post-merge 0ms
     ✓ .husky/pre-push 1ms
     ✓ prettierignore.example 0ms
     × lintstagedrc.example.json 7ms
     ✓ .oxlintrc.json 0ms
     ✓ scripts/ci/lanes/bkit-resolve-push-base.mjs 0ms
     ✓ scripts/ci/lanes/bkit-resolve-push-base.test.mjs 0ms
     ✓ scripts/ci/bkit-machine-lock.sh 0ms
     ✓ scripts/ci/bkit-test-awake.mjs 0ms
     ✓ scripts/ci/bkit-test-awake.test.mjs 2ms
     ✓ scripts/ci/bkit-check-capstone.mjs 0ms
     ✓ scripts/ci/bkit-check-capstone.test.mjs 0ms
     ✓ scripts/ci/bkit-check-dependency-audit.mjs 0ms
     ✓ scripts/ci/bkit-check-dependency-audit.test.mjs 0ms
     ✓ scripts/ci/bkit-accepted-advisories.json 0ms
     ✓ .vale.ini 0ms
     ✓ .vale/styles/Bkit/Filler.yml 0ms
     ✓ .vale/styles/Bkit/Hedging.yml 0ms
     ✓ .vale/styles/Bkit/LLMSlop.yml 0ms
     ✓ .vale/styles/Bkit/Verbose.yml 0ms
     ✓ slop-scan.config.json 0ms
     ✓ .envrc 0ms
     ✓ .cursor/settings.json 0ms
     ✓ .cursor/environment.json 0ms
     ✓ .cursor/Dockerfile 0ms
     ✓ .graphifyignore 0ms
     ✓ .serena/project.yml 0ms
     ✓ docs/architecture.md 0ms
     ✓ docs/technology.md 0ms
     ✓ docs/security.md 0ms
     ✓ docs/data-schema.md 0ms
     ✓ docs/testing.md 1ms
     ✓ docs/deployments.md 1ms
     ✓ docs/observability.md 0ms
     ✓ docs/design.md 0ms
     ✓ docs/noise.md 0ms
     ✓ docs/setup.md 0ms
     ✓ docs/areas.md 0ms
     ✓ scripts/graphify/bkit-graph-drift-rules.json 0ms
     ✓ scripts/graphify/bkit-graph-external-rules.json 0ms
     ✓ scripts/graphify/bkit-graph-drift.py 0ms
     ✓ scripts/graphify/bkit-graph-eager.py 0ms
     ✓ scripts/graphify/bkit-graph-imports.py 0ms
     ✓ scripts/graphify/bkit-graph-eager-rules.json 0ms
     ✓ scripts/graphify/bkit-graph-embed.py 0ms
     ✓ scripts/graphify/bkit-graph-pre-push.sh 0ms
     ✓ scripts/graphify/bkit-graph-repair.py 0ms
     ✓ scripts/graphify/bkit-graph-surface.py 0ms
     ✓ scripts/graphify/bkit-graphify-graphml.py 2ms
     ✓ scripts/cleanup/bkit-disk-prune.mjs 0ms
     ✓ scripts/cleanup/bkit-tmp-prune.mjs 0ms
     ✓ scripts/prettier/bkit-insert-ignore.mjs 0ms
     ✓ scripts/secrets/bkit-secrets.mjs 0ms
     ✓ scripts/secrets/bkit-secrets.config.mjs 0ms
     ✓ scripts/slop/bkit-slop-type-suppression.mjs 0ms
     ✓ scripts/serena/bkit-serena.context.yml 0ms
     ✓ scripts/serena/bkit-serena-mcp.sh 0ms
     ✓ scripts/serena/bkit-serena.mcp.json 0ms
     ✓ scripts/serena/bkit-serena.codex.toml 0ms
     ✓ scripts/serena/bkit-serena.opencode.json 0ms
     ✓ scripts/serena/bkit-serena.locked.context.yml 0ms
     ✓ scripts/serena/bkit-serena.cursor.json 0ms
     ✓ .agents/plugins/bkit-serena/plugin.json 0ms
     ✓ .agents/plugins/bkit-serena/mcp_config.json 0ms
     ✓ scripts/launchd/bkit-launchd-env.sh 0ms
     ✓ scripts/graphify/bkit-graphify.sh 0ms
     ✓ scripts/graphify/bkit-graphify-rollup.py 1ms
     ✓ .github/workflows/bkit-cloud.yml 29ms
     ✓ .github/workflows/bkit-renovate.yml 3ms
     ✓ .github/workflows/bkit-trivy.yml 3ms
     ✓ adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/dogfood-templates.test.ts > this repo adopts its own templates > lintstagedrc.example.json
AssertionError: expected '{\n  "docs/{plans,audits}/**/*.md": […' to be '{\n  "docs/{plans,audits}/**/*.md": […' // Object.is equality

- Expected
+ Received

  {
    "docs/{plans,audits}/**/*.md": [
      "node scripts/prettier/bkit-insert-ignore.mjs",
      "prettier --write --ignore-unknown"
    ],
-   ".bkit/core/engine/**/*.ts": ["prettier --write --ignore-unknown", "pnpm bkit:lint:file"],
-   ".bkit/core/hooks/*.js": "prettier --check",
-   "!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)": "prettier --write --ignore-unknown"
+   "!(docs/{plans,audits}/**/*.md)": "prettier --write --ignore-unknown"
  }


 ❯ expectCopyMatchesTemplate .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1057:18
    1055|     const applied = apply(template, copy, entry.edits, rel);
    1056|     expect(applied.problems).toEqual([]);
    1057|     expect(copy).toBe(applied.text);
       |                  ^
    1058|     return { template, copy };
    1059|   }
 ❯ .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1063:32

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 89 passed (90)
   Start at  02:09:13
   Duration  310ms (tests 39%, import 27%, transform 24%, setup 8%, worker 2%)

JUNIT report written to /tmp/bkit-test-report-rMBe4q/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
