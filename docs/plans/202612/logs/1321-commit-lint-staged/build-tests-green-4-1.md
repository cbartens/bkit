Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1321-commit-lint-staged-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "lintstagedrc.example.json" | updated | passed |

## Gaps

None.

## Updated tests

- Task 8 `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "lintstagedrc.example.json" — an existing test the tests step changed since `726feefb7`; the update may add expectations, never remove or loosen one. not additive: a line of the test was removed or changed — read the diff for an expectation removed or loosened

  ```diff
  -  "lintstagedrc.example.json": { status: "adopted", copyAs: ".lintstagedrc.json", edits: [] },
  +  "lintstagedrc.example.json": {
  +    status: "adopted",
  +    copyAs: ".lintstagedrc.json",
  +    edits: [
  +      {
  +        kind: "bkit-only",
  +        what: "the catch-all leaves hook sources out: the staged check of bkit:gate:format only checks them, so their rendered mirrors cannot drift",
  +        fill: '"!(docs/{plans,audits}/**/*.md)"',
  +        with: '"!(docs/{plans,audits}/**/*.md|.bkit/core/hooks/*.js|.bkit/core/.opencode/plugin/*.js|.bkit/core/.agents/plugins/bkit/hooks/*.cjs)"',
  +      },
  +    ],
  +  },
  ```


## Taken over

- Task 8 `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "lintstagedrc.example.json" — taken over from Task 1; recorded `updated` after the rewrite

  ```diff
     "lintstagedrc.example.json": {
       status: "adopted",
       copyAs: ".lintstagedrc.json",
       edits: [
         {
           kind: "bkit-only",
  -        what: "staged engine files are linted, and staged hook sources are only checked, so their rendered mirrors cannot drift",
  -        fill: '  "!(docs/',
  -        with: '  ".bkit/core/engine/**/*.ts": ["prettier --write --ignore-unknown", "pnpm bkit:lint:file"],\n  ".bkit/core/hooks/*.js": "prettier --check",\n  "!(docs/',
  -      },
  -      {
  -        kind: "bkit-only",
  -        what: "the catch-all leaves both out, so each staged file matches exactly one entry",
  +        what: "the catch-all leaves hook sources out: the staged check of bkit:gate:format only checks them, so their rendered mirrors cannot drift",
           fill: '"!(docs/{plans,audits}/**/*.md)"',
  -        with: '"!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)"',
  +        with: '"!(docs/{plans,audits}/**/*.md|.bkit/core/hooks/*.js|.bkit/core/.opencode/plugin/*.js|.bkit/core/.agents/plugins/bkit/hooks/*.cjs)"',
         },
       ],
     },
  ```

