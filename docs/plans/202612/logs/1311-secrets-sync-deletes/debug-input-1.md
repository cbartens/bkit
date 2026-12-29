## Session Prompt — this run's, newer than everything below

/bkit-debug #1311 publish=false. Adopt local branch feat/1311-secrets-sync-deletes already created at 2e781011c by manager, standard worktree setup. Repo-only bug, no failing CI. Q17 A confirms exact sensitive edit: in scripts/secrets/bkit-secrets.config.mjs change only the mapping to BKIT_ANTHROPIC_API_KEY: "github" and remove stale claude.yml comment. Verify by sync --dry-run ONLY with existing credentials, no real sync, secret writes, remote modifications, printing values, engine/template/workflow edits or new credentials. Keep sanitized evidence of before/after planned actions on the prefixed and unprefixed names. Follow debug workflow, report handoff if it routes to build. Removes: sync planning deletion of the secret the workflow reads. Issue records and local workflow artifacts only in addition to approved file.

## Issue description — oldest

### Failing test or CI run

none yet

### What happened

bkit's own secrets config, `scripts/secrets/bkit-secrets.config.mjs:56`, has the row `ANTHROPIC_API_KEY: { to: "github", from: "BKIT_ANTHROPIC_API_KEY" }`. So a sync writes the local `BKIT_ANTHROPIC_API_KEY` value to a GitHub Actions secret named `ANTHROPIC_API_KEY`.

Nothing in `.github/workflows/` reads `ANTHROPIC_API_KEY`. The workflow that needs the key, `.github/workflows/bkit-cloud.yml:145` and `:234`, reads `secrets.BKIT_ANTHROPIC_API_KEY`. The row's comment says `claude.yml` reads it too, but this repo has no `claude.yml`.

The sync deletes every live secret in a store that no row lists, unless it is protected (`scripts/secrets/bkit-secrets.config.mjs:6-9`). `BKIT_ANTHROPIC_API_KEY` is listed under `optional` but not under `protected`, and no row writes it to `github`. So a live `node scripts/secrets/bkit-secrets.mjs sync` would delete the `BKIT_ANTHROPIC_API_KEY` repo secret, and the claude job in `bkit-cloud.yml` would then turn into a no-op (`bkit-cloud.yml:163`).

### What should happen

A sync keeps the GitHub secret under the name `bkit-cloud.yml` reads, `BKIT_ANTHROPIC_API_KEY`, and writes no secret that nothing reads.

### Steps to reproduce

1. Read `scripts/secrets/bkit-secrets.config.mjs:54-56` (the `secrets` rows).
2. Read `.github/workflows/bkit-cloud.yml:145` and `:234` (the secret the router and claude job read).
3. Run `node scripts/secrets/bkit-secrets.mjs sync --dry-run` and check that it plans to delete `BKIT_ANTHROPIC_API_KEY` from `github`. Do not run a live sync.

### How often

Every live sync.

### Affected area

bkit's own repo only: `scripts/secrets/bkit-secrets.config.mjs`. The shipped example config in `.bkit/templates/` has no Anthropic row.

### Smallest fix

Change the row to `BKIT_ANTHROPIC_API_KEY: "github"` and drop the stale `claude.yml` comment. This leaves out any change to the shipped template or to the sync engine.

### How it was found

Found only by reading code, during project-doc adoption. Re-checked against the code on 2026-12-21 by the failures ledger updater: the row is unchanged.

### References

- `docs/failures.jsonl` key `cloud-router-prefixed-secrets-sync-mismatch`
- `docs/security.md`
