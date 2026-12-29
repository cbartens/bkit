Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL: the pnpm 10.34.9 source pins the abort to a `storeDir` mismatch in `node_modules/.modules.yaml`, and a concrete one-call fix exists.

## CI Run

NOT CHECKED: the failure is in the local `bkit worktrees setup` dependency install (Step 2). No remote CI run was involved, and no test or gate ran.

## Prior Attempts Reviewed

Repeated failure: Step 2 Worktree Setup, `bkit worktrees setup --workflow=build --fid=1143-guard-refuse-instead --month=202612 --detect`, exit 5, two runs (`status.jsonl` engine-calls at `2026-12-24T10:20:51Z` and `2026-12-24T10:22:32Z`).

- Attempt 1 (plain re-run): pnpm found a `storeDir` mismatch, tried to purge `node_modules`, and aborted because the engine's `spawnSync` install has no TTY and `CI` is unset.
- Attempt 2 (`npm_config_confirm_modules_purge=false` in the environment): failed identically. pnpm 10.34.9 does not declare `confirm-modules-purge` as a config key, so pnpm never copies the env value into its settings (Hypothesis 4).
- The candidate fix (`CI=true` on the pnpm call only) uses a different mechanism from attempt 2. pnpm reads `CI` through `ci-info` into `opts.ci`, and the purge check is `opts.confirmModulesPurge && !opts.ci`. This is new evidence, not a re-application (Hypothesis 6).

## Prior Knowledge

- `docs/knowledge.jsonl`: None. 176 ACTIVE rows were read (coverage `clean`, `nextCursor: null`), and no row covers the pnpm store, the modules purge or a TTY abort.
- `467-install-failure-stops-build-debug-ship` (decision): a failed dependency install stops build, debug and ship. Applied as the reason the exit 5 is correct engine behaviour and the fix belongs to the install state, not to the stop.
- Scar tissue: `docs/plans/202611/logs/985-install-settings-merge/plan-related-issues.md:2081-2108` (field note). Under the Codex `:workspace` sandbox, "`pnpm` silently fell back to the highest writable directory — the repository root — creating a 4.0 GB `.pnpm-store/` directory". Applied as the origin of this worktree's in-repo store.
- Scar tissue: commit `b5d550ddb` (2026-12-19, "chore(codex): add bkit sandbox profile, pnpm store grants and codex_app approvals") added `"~/Library/pnpm/store" = "write"` at `.codex/config.toml:19`. It did not prevent the fallback on 2026-12-22 (Hypothesis 5). No reverted commit touches `worktrees.ts` or `package-manager.ts` (`git log -i --grep=revert` hit only `ca85faeab`, an unrelated `.bkit/.env` link change).
- Web (pnpm docs): https://pnpm.io/settings/store says "If there is no home on the disk, then the store is created at the root of the filesystem." and "On macOS: ~/Library/pnpm/store". https://pnpm.io/settings/node-modules does not document a `confirmModulesPurge` setting. These are pointers only; the source reading in the Hypotheses is the proof.

## Related Issues

- #1282 — Ship aligned smooth-run host settings across all five hosts (OPEN) — https://github.com/cbartens/bkit/issues/1282 — it owns the Codex sandbox grants whose gap caused the in-repo store.

## Failures

- One failure, seen twice: `[bkit-worktrees] ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY  Aborted removal of modules directory due to no TTY` followed by `[bkit-worktrees] dependency install failed (exit 1)`, and setup exits 5.
- The second run is the same failure with an ineffective env override. The two runs share one cause.
- Related state outside this build: two other worktrees are bound to the same in-repo store (`.pnpm-store/v10/projects/*` → `.worktrees/1287-opencode-subagents-override`, `.worktrees/1192-feature-fix-loops`). They will fail the same way if a later setup resolves the home store.

## Root Cause

- **Proximate cause:** the worktree's `node_modules/.modules.yaml` records `"storeDir": "/Users/christian/Documents/GitHub/bkit/.pnpm-store/v10"`. Today pnpm resolves `/Users/christian/Library/pnpm/store/v10` (`pnpm store path`, worktree cwd). In pnpm 10.34.9, `checkCompatibility` throws `UnexpectedStoreError`, and `validateModules` queues the worktree's `node_modules` for purge. `purgeModulesDirsOfImporters` then throws `ABORTED_REMOVE_MODULES_DIR_NO_TTY` because `process.stdin.isTTY` is false and `confirmModulesPurge && !opts.ci` is true. Every other recorded field matches the main checkout: `layoutVersion: 5`, `nodeLinker: "isolated"`, `virtualStoreDir: ".pnpm"`, `hoistPattern: ["*"]`, `publicHoistPattern: []`, `packageManager: "pnpm@10.34.9"`.
- **Why the store differs:** the first install, on 2026-12-22 (`prunedAt: "Tue, 22 Dec 2026 10:52:37 GMT"`; store registration `.pnpm-store/v10/projects/757ae2025014e43854f4ecb5a76837f1 -> ../../../.worktrees/1143-guard-refuse-instead` at 20:52:35 local), ran in a Codex session (`status.jsonl:1088`, `"platform":"codex"`). pnpm chooses its default store by creating `_tmp_*` inside the pnpm home folder `~/Library/pnpm` (`storePathRelativeToHome` → `canLinkToSubdir(tempFile, pnpmHomeDir)`). `.codex/config.toml:19-20` grants writes only to `~/Library/pnpm/store` and `~/.local/share/pnpm/store`, not to the pnpm home folder itself. The probe therefore fails, and pnpm falls back to the topmost directory it can write: the main checkout root, which gives `.pnpm-store/v10`. Today's setup ran where `~/Library/pnpm` is writable, so pnpm chose the home store.
- **Design fragility:** the engine's `install()` (`.bkit/core/engine/commands/workflow/worktrees.ts:1538-1550`) runs `pnpm install --frozen-lockfile` with no TTY, no pinned store and no recovery. Any store change between hosts or sandboxes on a resume becomes a hard exit 5, although `node_modules` is derived data that pnpm can safely recreate.
- **Contributing factors:** the build moved between hosts mid-run (Codex on 2026-12-22, a host with home write access on 2026-12-24). The Codex grant names the store subfolder, not the folder pnpm actually probes.

## Rot Signals

config, reliability

- config: `.codex/config.toml:19-20` grants `~/Library/pnpm/store`, but pnpm's store probe writes `_tmp_*` in `~/Library/pnpm`, so the grant does not stop the in-repo `.pnpm-store` fallback.
- reliability: `worktrees.ts:1538-1550` `install()` turns a store change between hosts into exit 5 with no recovery; a build that changes hosts mid-run fails on resume.

## Recommended Remediation

The worktree is the work target, and the manager's candidate fix is supported by the evidence. Apply it with one precondition: run it from the same host and shell that will re-run setup.

1. In `/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead`, run `pnpm store path` from the shell that will run setup. It MUST print `/Users/christian/Library/pnpm/store/v10`.
   - **If** it prints `/Users/christian/Documents/GitHub/bkit/.pnpm-store/v10` → that shell is sandboxed like the 2026-12-22 Codex run. Stop: a purge-and-reinstall there would bind `node_modules` to the in-repo store again, and the next unsandboxed setup would fail again. Move the run to the host that failed today.
2. Run `CI=true pnpm install --frozen-lockfile` in the worktree, as its own call, with `CI` set on the pnpm call only. `bkit` must not inherit `CI`, because `.bkit/core/engine/commands/workflow/runtime.ts:123` reads `env.CI` for runtime detection and `.bkit/core/engine/checks/before/env.ts:117` treats it as a remote run. pnpm then logs `Recreating …/node_modules` and reinstalls from the home store. The lockfile, `package.json` and `pnpm-workspace.yaml` are identical to `dev` (`git diff --quiet dev HEAD` passed), and the main checkout already installs from the home store, so every package should already be in that store.
3. Confirm that `jq -r .storeDir node_modules/.modules.yaml` prints `/Users/christian/Library/pnpm/store/v10`.
4. Re-run `bkit worktrees setup --workflow=build --fid=1143-guard-refuse-instead --month=202612 --detect` unchanged, without `CI`.
5. Keep this build on hosts that resolve the home store until the out-of-scope fixes land. A resume under the Codex `:workspace` sandbox resolves the in-repo store again and fails the same way in reverse.

Do not use `npm_config_confirm_modules_purge`. pnpm 10.34.9 ignores it (Hypothesis 4).

## Out-of-Scope Recommendations

- `.codex/config.toml:16-20` (sensitive: agent sandbox settings, owner approval needed): grant write on the pnpm home folders `~/Library/pnpm` and `~/.local/share/pnpm`, not only their `store` subfolders, because pnpm's store probe creates `_tmp_*` directly in the pnpm home folder. Validate the change with a real Codex sandboxed `pnpm store path`, not with a string test. This belongs with #1282, which owns host grants.
- `.bkit/core/engine/commands/workflow/worktrees.ts:1538-1550` (`install()`): make the worktree install independent of the store that host resolves. Either pin the store to the main checkout's `pnpm store path`, or, when the output carries `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`, retry once with `CI=true` in the pnpm child's env only, since the worktree's `node_modules` is derived data. This needs its own issue.
- Main checkout `.pnpm-store/` (144M, gitignored at `.gitignore:3`) and worktrees `1287-opencode-subagents-override` and `1192-feature-fix-loops`, which are registered in it: they carry the same latent failure. Remove the in-repo store only after no worktree points at it.

## Blast Radius

- Worktree `node_modules`: purged and recreated. `validateModules` queues only the root project's modules dir, `<worktree>/node_modules`, which is a real directory (`stat`: `Directory`, not a symlink), so the purge cannot reach the main checkout. Compatible.
- Home store `~/Library/pnpm/store/v10`, shared with the main checkout: additive writes only, if any package is missing. Compatible.
- In-repo store `.pnpm-store/v10`: untouched. The `projects/757ae…` registration link stays and goes stale, which is harmless. Compatible.
- `prepare: husky` (husky 9.1.7) runs exactly as in a normal install. Its `index.js` skips only on `HUSKY === '0'` and does not read `CI`. Compatible.
- bkit runtime detection: unaffected, provided `CI` is set on the pnpm call only (step 2). Compatible.

## Suggested Tests

- Engine unit test for `install()` in `worktrees.ts`: a fake pnpm that prints `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY` exits 1. Assert the chosen recovery: one retry with `CI=true` in the child env only, never in `process.env`, and exit 5 when the retry also fails.
- Integration test: a worktree whose `.modules.yaml` has a foreign `storeDir`. Assert that `bkit worktrees setup` either completes or names the purge as the reason in its stderr.
- Live Codex check, not a string test: under the shipped `bkit` permission profile, `pnpm store path` in a `.worktrees/*` checkout prints the home store.

## Verification Commands

```bash
cd /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
pnpm store path                               # expect /Users/christian/Library/pnpm/store/v10
test -d node_modules && ! test -L node_modules && echo real-dir
jq -r .storeDir node_modules/.modules.yaml    # before: /Users/christian/Documents/GitHub/bkit/.pnpm-store/v10
CI=true pnpm install --frozen-lockfile
jq -r .storeDir node_modules/.modules.yaml    # expect /Users/christian/Library/pnpm/store/v10
bkit worktrees setup --workflow=build --fid=1143-guard-refuse-instead --month=202612 --detect; echo "exit=$?"   # expect exit=0
```

## Hypotheses

### Hypothesis 1: The worktree's node_modules is a link into the main checkout, so a purge would delete the main checkout's packages

#### Reason

The manager asked to confirm that a purge touches only the worktree.

#### Act

`ls -ld node_modules; stat -f '%HT %N' node_modules` in the worktree, plus a read of `validateModules` in `/Users/christian/.cache/node/corepack/v1/pnpm/10.34.9/dist/pnpm.cjs:174855-174895`.

#### Observe

```
drwxr-xr-x@ 25 christian  staff  800 23 Dec 09:05 node_modules
Directory node_modules
```

```
      if (importersToPurge.length > 0 && rootProject == null) {
        importersToPurge.push({
          modulesDir: path_1.default.join(opts.lockfileDir, opts.modulesDir),
```

#### Result

REFUTED — `node_modules` is a real directory in the worktree, and pnpm purges only the project's own modules dir under the worktree's lockfile dir.

### Hypothesis 2: pnpm wants to purge because the storeDir recorded in .modules.yaml differs from the store it resolves now

#### Reason

`ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY` is raised only after `validateModules` finds an incompatible modules dir.

#### Act

Compared `jq 'del(.hoistedDependencies)'` of the worktree's and the main checkout's `node_modules/.modules.yaml`, ran `pnpm store path` in the worktree, and read `checkCompatibility` at `pnpm.cjs:174792-174812`.

#### Observe

```
worktree: "storeDir": "/Users/christian/Documents/GitHub/bkit/.pnpm-store/v10",
main:     "storeDir": "/Users/christian/Library/pnpm/store/v10",
store path: /Users/christian/Library/pnpm/store/v10
```

```
      if (!modules.storeDir || path_1.default.relative(modules.storeDir, opts.storeDir) !== "" && path_1.default.relative(modules.storeDir, path_1.default.join(opts.storeDir, "../v3")) !== "") {
        throw new UnexpectedStoreError_js_1.UnexpectedStoreError({
```

#### Result

CONFIRMED — the recorded store, the in-repo `.pnpm-store/v10`, differs from the resolved home store, which throws `UnexpectedStoreError` and queues the purge.

### Hypothesis 3: The purge is caused by a layoutVersion, nodeLinker, virtualStoreDir, hoist pattern or pnpm version mismatch

#### Reason

The manager asked to compare these fields against the current config and lockfile.

#### Act

Compared `.modules.yaml` in the worktree and the main checkout, `package.json` `packageManager`, `pnpm --version`, and the `pnpm-workspace.yaml` / `.pnpm-workspace-state-v1.json` settings.

#### Observe

```
"layoutVersion": 5, "nodeLinker": "isolated", "packageManager": "pnpm@10.34.9", "virtualStoreDir": ".pnpm", "hoistPattern": ["*"], "publicHoistPattern": []
"packageManager": "pnpm@10.34.9",
10.34.9
lockfileVersion: '9.0'
```

#### Result

REFUTED — every field except `storeDir` matches between the worktree and the main checkout and the running pnpm 10.34.9; there is no version drift.

### Hypothesis 4: pnpm 10.34.9 ignores npm_config_confirm_modules_purge

#### Reason

Attempt 2 set it and failed identically.

#### Act

Searched `pnpm.cjs` for `confirm-modules-purge` / `confirmModulesPurge`, and read the config builder (`pnpm.cjs:18891`, `19017-19019`) and the install defaults (`pnpm.cjs:174067`).

#### Observe

```
174067:        confirmModulesPurge: !opts.force,
174899:      if (opts.confirmModulesPurge ?? true) {
175136:          confirmModulesPurge: opts.confirmModulesPurge && !opts.ci,
```

```
      const rcOptions = Object.keys(rcOptionsTypes);
      const pnpmConfig = Object.fromEntries(rcOptions.map((configKey) => [(0, camelcase_1.default)(configKey, { locale: "en-US" }), npmConfig.get(configKey)]));
```

No kebab-case `confirm-modules-purge` key exists in the bundle (6 hits, all camelCase `confirmModules…`). https://pnpm.io/settings/node-modules does not document `confirmModulesPurge`.

#### Result

CONFIRMED — pnpm copies into its settings only the declared keys in `rcOptionsTypes`, and `confirm-modules-purge` is not one of them, so the env var never reaches `opts.confirmModulesPurge`; only `--force` or `CI` turns the prompt off.

### Hypothesis 5: The in-repo store comes from the 2026-12-22 Codex sandbox, where pnpm's home-folder probe failed despite the store grant

#### Reason

The in-repo `.pnpm-store` matches the field note at `docs/plans/202611/logs/985-install-settings-merge/plan-related-issues.md:2086-2088`, but `.codex/config.toml` has granted `~/Library/pnpm/store` since `b5d550ddb` (2026-12-19).

#### Act

Read `getStorePath` / `storePathRelativeToHome` / `pathTemp` / `getDataDir` in `pnpm.cjs:49009-49050`, `48734` and `17187`, the in-repo store's `projects/` links, the worktree's `prunedAt`, the `status.jsonl` session rows, and `.codex/config.toml:16-20`.

#### Observe

```
        return storePathRelativeToHome(pkgRoot, "store", pnpmHomeDir);
...
      if (await canLinkToSubdir(tempFile, homedir)) {
...
        return path_1.default.join(mountpoint, ".pnpm-store", constants_1.STORE_VERSION);
...
      return path2.join(folder, `_tmp_${process.pid}_${uniqueString()}`);
...
        return path_1.default.join(os_1.default.homedir(), "Library/pnpm");
```

```
757ae2025014e43854f4ecb5a76837f1 -> ../../../.worktrees/1143-guard-refuse-instead Dec 22 20:52:35 2026
"prunedAt": "Tue, 22 Dec 2026 10:52:37 GMT",
1088:{"type":"session","workflow":"build","at":"2026-12-22T10:52:47Z","platform":"codex","session":"fp:8f944e2d5888"}
"~/Library/pnpm/store" = "write"
"~/.local/share/pnpm/store" = "write"
```

#### Result

CONFIRMED — pnpm probes by creating `_tmp_*` in `~/Library/pnpm`, which the Codex grant (store subfolder only) does not cover, so the 2026-12-22 Codex install fell back to the main checkout's `.pnpm-store`. Limit: the source and timestamps show this; the sandbox denial was not reproduced live in Codex.

### Hypothesis 6: Running CI=true pnpm install --frozen-lockfile in the worktree, then the unchanged setup, clears the failure

#### Reason

This is the manager's candidate fix. pnpm's own hint names `CI`.

#### Act

Read the purge gate (`pnpm.cjs:175136`, `174899-174903`), the `ci` default (`pnpm.cjs:18896`) and `ci-info`'s `isCI` (`pnpm.cjs:3383-3386`); checked the lockfile against `dev`, the bkit `CI` readers and husky's skip logic. The fix was not run, per the mandate.

#### Observe

```
          confirmModulesPurge: opts.confirmModulesPurge && !opts.ci,
        ci: ci_info_1.isCI,
    exports2.isCI = !!(env.CI !== "false" && // Bypass all checks if CI env is explicitly set to 'false'
    env.CI || // Travis CI, CircleCI, Cirrus CI, Gitlab CI, Appveyor, CodeShip, dsari
```

```
lockfile/manifest identical to dev
.bkit/core/engine/commands/workflow/runtime.ts:123:  const ci = normFlag(env.CI);
.bkit/core/engine/checks/before/env.ts:117:  return !!(process.env.CI || process.env.CLAUDE_CODE_REMOTE || process.env.CURSOR_REMOTE_AGENT);
9:	if (process.env.HUSKY === '0') return 'HUSKY=0 skip install'
```

#### Result

CONFIRMED (by source reading, not executed) — with `CI=true`, `opts.ci` is true, so pnpm purges and recreates the worktree's `node_modules` against the store it resolves. The precondition is that `pnpm store path` in that shell prints the home store, the same store the setup run resolves; otherwise the reinstall rebinds to the in-repo store and setup fails again. This is not a re-application of attempt 2: it uses the env var pnpm actually reads.
