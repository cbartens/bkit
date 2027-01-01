passed: true
skipped: null
files: 3

[bkit:gate:changed] types: pnpm typecheck
tmp/1287-preview-045a8427f               |  WARN  The field "pnpm.overrides" was found in tmp/1287-preview-045a8427f/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/1287-preview-045a8427f               |  WARN  The field "pnpm.patchedDependencies" was found in tmp/1287-preview-045a8427f/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.3.0 typecheck .
> tsc --noEmit && pnpm bkit:typecheck:tests

tmp/1287-preview-045a8427f               |  WARN  The field "pnpm.overrides" was found in tmp/1287-preview-045a8427f/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/1287-preview-045a8427f               |  WARN  The field "pnpm.patchedDependencies" was found in tmp/1287-preview-045a8427f/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.3.0 bkit:typecheck:tests .
> tsc -p tsconfig.test.json


[bkit:gate:changed] failed: related, named
 ELIFECYCLE  Command failed with exit code 1.
