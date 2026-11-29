Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1120-add-bkit-antigravity-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/launch.test.ts` "resolves and launches antigravity with BKIT_ANTIGRAVITY_BIN and .bkit/.env" | red | failure: expected { Object (error) } to deeply equal { Object (binPath) } |
| 1 | `.bkit/core/engine/commands/launch.test.ts` "antigravity warns with Cmd+Q when already running without probing opencode serve" | red | failure: process.exit unexpectedly called with "1" (test file: /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity/.bkit/core/engine/commands/launch.test.ts) |
| 1 | `.bkit/core/engine/cli.test.ts` "routes antigravity verb to launchApp" | red | failure: expected false to be true // Object.is equality |
| 1 | `.bkit/core/engine/cli.test.ts` "documents bkit antigravity, BKIT_ANTIGRAVITY_BIN and native subagent delegation in help text" | red | failure: expected 'bkit — agent-stack consolidation CLI\…' to match /bkit antigravity\s/ |
| 2 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "launchd tip fires on antigravity-only install" | red | failure: expected false to be true // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/launch.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/launch.test.ts

Found 0 warnings and 0 errors.
Finished in 467ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/launch.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/launch.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity

stderr | .bkit/core/engine/commands/launch.test.ts > launchApp — antigravity launcher > antigravity warns with Cmd+Q when already running without probing opencode serve
[bkit] antigravity binary not found at undefined (default path — set undefined=/path/to/binary to override). Install antigravity first, then re-run.

(node:67232) [DEP0187] DeprecationWarning: Passing invalid argument types to fs.existsSync is deprecated
(Use `node --trace-deprecation ...` to show where the warning was created)
 ❯ .bkit/core/engine/commands/launch.test.ts (40 tests | 2 failed) 137ms
   ✓ loadBkitEnv — .bkit/.env parsing (10)
     ✓ parses a simple key=value 7ms
     ✓ skips blank lines 2ms
     ✓ skips comment lines 1ms
     ✓ strips double-quoted value 1ms
     ✓ strips single-quoted value 3ms
     ✓ does NOT strip mismatched quotes 1ms
     ✓ handles multiple keys 1ms
     ✓ skips lines without '=' 1ms
     ✓ value may contain '=' characters 1ms
     ✓ loads `export KEY=value` lines under KEY 4ms
   ✓ loadBkitEnv — merge .bkit/.env over baseEnv (6)
     ✓ returns copy of baseEnv when .bkit/.env absent 1ms
     ✓ injects keys absent from baseEnv 3ms
     ✓ process.env (baseEnv) wins over file value for same key 2ms
     ✓ injects key when baseEnv has it blank 2ms
     ✓ does not inject blank file values (placeholders stay out) 2ms
     ✓ merged env contains both baseEnv keys and new file keys 1ms
   ✓ resolveBinaryPath — binary path resolution (4)
     ✓ returns error when override path does not exist 6ms
     ✓ returns binPath when override path exists (real file) 2ms
     ✓ opencode uses BKIT_OPENCODE_BIN override 2ms
     ✓ opencode returns binPath when override exists 3ms
   ✓ isAlreadyRunning — process detection (5)
     ✓ returns false for a path that cannot be running (pgrep exit 1) 1ms
     ✓ returns false when pgrep exits 1 with empty stdout 1ms
     ✓ returns true when pgrep exits 0 with non-empty stdout 1ms
     ✓ returns false when pgrep exits 0 but stdout is empty 1ms
     ✓ returns false when spawnSync sets result.error (pgrep absent on non-POSIX) 4ms
   ✓ isOpencodeServerRunning — 2.0 shared server detection (2)
     ✓ probes `opencode serve` by command line, not any process mentioning opencode 1ms
     ✓ returns false when nothing matches 1ms
   ✓ launchApp — exit 1 when binary not found (1)
     ✓ exits non-zero when override binary path does not exist 3ms
   ✓ launchApp — warns but still launches when app already running (5)
     ✓ warns about env but still spawns the app 2ms
     ✓ opencode: names the shared 2.0 background server as the reason env is stale 2ms
     ✓ opencode: warns when only the 2.0 background server runs (desktop app closed) 3ms
     ✓ cursor: never probes for the opencode server 9ms
     ✓ cursor: does NOT mention the opencode background server 3ms
   ✓ launchApp — does NOT use `open -a` (1)
     ✓ spawn is called with binary path directly, never via `open` 2ms
   ✓ launchApp — cursor passes cwd as positional arg (1)
     ✓ cursor spawn includes cwd as first positional arg 2ms
   ✓ launchApp — opencode passes no positional args (1)
     ✓ opencode spawn has empty args array 1ms
   ✓ launchApp — env merge from .bkit/.env (2)
     ✓ spawned process receives tokens from .bkit/.env 7ms
     ✓ does not pass plain `open` as command (asserts direct exec) 2ms
   ❯ launchApp — antigravity launcher (2)
     × resolves and launches antigravity with BKIT_ANTIGRAVITY_BIN and .bkit/.env 27ms
     × antigravity warns with Cmd+Q when already running without probing opencode serve 10ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp — antigravity launcher > resolves and launches antigravity with BKIT_ANTIGRAVITY_BIN and .bkit/.env
AssertionError: expected { Object (error) } to deeply equal { Object (binPath) }

- Expected
+ Received

  {
-   "binPath": "/Applications/Antigravity.app/Contents/MacOS/Antigravity",
+   "error": "[bkit] antigravity binary not found at undefined (default path — set undefined=/path/to/binary to override). Install antigravity first, then re-run.",
  }

 ❯ .bkit/core/engine/commands/launch.test.ts:491:50
    489|     const defaultMacPath = "/Applications/Antigravity.app/Contents/Mac…
    490|     mockExistsSync.override = (p) => p === defaultMacPath;
    491|     expect(resolveBinaryPath("antigravity", {})).toEqual({ binPath: de…
       |                                                  ^
    492|
    493|     mockExistsSync.override = () => false;

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp — antigravity launcher > antigravity warns with Cmd+Q when already running without probing opencode serve
Error: process.exit unexpectedly called with "1" (test file: /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity/.bkit/core/engine/commands/launch.test.ts)
 ❯ Module.launchApp .bkit/core/engine/commands/launch.ts:125:13
    123|   if ("error" in resolved) {
    124|     console.error(resolved.error);
    125|     process.exit(1);
       |             ^
    126|   }
    127|   const { binPath } = resolved;
 ❯ .bkit/core/engine/commands/launch.test.ts:549:13

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 38 passed (40)
   Start at  20:17:50
   Duration  723ms (tests 36%, transform 24%, setup 22%, import 15%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-eXOuJY/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/cli.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/cli.test.ts

Found 0 warnings and 0 errors.
Finished in 526ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/cli.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/cli.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity

 ❯ .bkit/core/engine/cli.test.ts (153 tests | 2 failed) 100ms
   ✓ parseArgs — verb parsing (8)
     ✓ install verb is parsed correctly 4ms
     ✓ check verb is parsed correctly 1ms
     ✓ upgrade verb is parsed correctly 1ms
     ✓ help verb is parsed correctly 1ms
     ✓ --help flag is parsed as help verb 0ms
     ✓ -h flag is parsed as help verb 0ms
     ✓ no args defaults to help 0ms
     ✓ doctor verb is parsed correctly 0ms
   ✓ parseArgs — module flags (11)
     ✓ --claude → claude + implicit core; recorded in moduleFlags 0ms
     ✓ --cursor → cursor + implicit core 1ms
     ✓ hosts compose: --claude --cursor --codex → every named host + core 0ms
     ✓ bare `install` records zero module flags (the ≥1 guard lives in main()) 0ms
     ✓ --auto=claude → cloud + core only; cloudVariant=claude 0ms
     ✓ --auto=cursor → cloud + core only; cloudVariant=cursor 0ms
     ✓ --auto=codex parses to the codex cloud variant 0ms
     ✓ --auto=<bad> lists claude, cursor, opencode and codex 4ms
     ✓ bare --auto (install) → error (variant required) 1ms
     ✓ --auto=<bad> → rejected 0ms
     ✓ parseArgs returns resolved modules as a Set 1ms
   ✓ parseArgs — internal module names are not flags (6)
     ✓ --core → Unknown flag 1ms
     ✓ --lint → Unknown flag 1ms
     ✓ --cloud → Unknown flag 0ms
     ✓ --cloud=claude → Unknown flag 1ms
     ✓ --typescript → Unknown flag 0ms
     ✓ uninstall --typescript → Unknown flag (the retired lint module's flag) 1ms
   ✓ parseArgs — host composition (5)
     ✓ install --claude --codex composes with hosts 0ms
     ✓ uninstall --codex → {codex} only (targeted, core preserved) 1ms
     ✓ install --antigravity → antigravity + implicit core 1ms
     ✓ uninstall --antigravity → {antigravity} only (targeted, core preserved) 1ms
     ✓ --antigravity=<value> → rejected (bare flag, one gateway) 1ms
   ✓ resolveModules — verb-aware resolution (5)
     ✓ install: named modules + implicit core 0ms
     ✓ install: empty flags → core only (main() guards the empty case) 0ms
     ✓ uninstall (bare): every module incl. opt-ins + core (zero footprint) 0ms
     ✓ uninstall (targeted): named modules ONLY — core is NOT added 1ms
     ✓ check/upgrade: core implicit + named (main() rejects stray module flags) 0ms
   ✓ parseArgs — unknown flag / verb rejection (3)
     ✓ unknown flag --foo → exit 1 2ms
     ✓ unknown verb → exit 1 1ms
     ✓ `bkit codex` is not a verb 0ms
   ✓ printUsage — help output (7)
     ✓ lists the new module flags 1ms
     ✓ documents compose + core examples 1ms
     ✓ names every host flag in the install 'Hosts compose' line 0ms
     ✓ lists opencode-zen and opencode-go (not bare opencode) as supported providers 0ms
     ✓ documents install requires ≥1 module flag 0ms
     ✓ includes doctor, status, uninstall verbs + uninstall flags 0ms
     ✓ documents the --auto-apply upgrade flag 2ms
   ✓ parseArgs — uninstall verb (11)
     ✓ uninstall verb is parsed correctly 0ms
     ✓ bare uninstall → all modules incl. opt-in add-ons + core (zero footprint) 0ms
     ✓ uninstall --claude → claude ONLY (no core) 0ms
     ✓ uninstall --auto (bare) → cloud only; no variant needed 0ms
     ✓ uninstall --dry-run sets dryRun flag 0ms
     ✓ uninstall --force sets force flag 0ms
     ✓ uninstall --nuke sets nuke flag 0ms
     ✓ uninstall --yes sets yes flag 0ms
     ✓ uninstall --nuke --yes --force compose correctly 0ms
     ✓ uninstall flags default to false when not specified 0ms
     ✓ install --auto-revert sets autoRevert flag 0ms
   ✓ parseArgs — upgrade flags (2)
     ✓ --auto-apply sets the non-interactive upgrade mode 0ms
     ✓ --dry-run sets the upgrade dry-run mode 0ms
   ✓ parseArgs — --opencode flag (8)
     ✓ --opencode=opencode-go → opencode + core; provider recorded 0ms
     ✓ --opencode=openrouter → opencode + core, provider=openrouter (#245 named provider) 0ms
     ✓ --opencode=gemini → rejected (still descoped — not in the strict allowlist) 2ms
     ✓ bare --opencode (no value) on install is rejected — provider required 0ms
     ✓ --claude --opencode=opencode-go compose 1ms
     ✓ opencode is NOT installed implicitly (additive opt-in) 0ms
     ✓ uninstall --opencode (bare) → opencode only (no provider needed) 0ms
     ✓ bare uninstall reaches opencode (full opt-in removal) 2ms
   ✓ parseArgs — --opencode provider strict allowlist (17)
     ✓ --opencode=openrouter is accepted 0ms
     ✓ --opencode=ollama is accepted 1ms
     ✓ --opencode=opencode-zen is accepted 1ms
     ✓ --opencode=opencode-go is accepted 0ms
     ✓ --opencode=gemini → rejected (still descoped — not added in #245) 1ms
     ✓ --opencode=openai → rejected (well-formed but unsupported (Codex CLI lane, #247)) 1ms
     ✓ --opencode=anthropic → rejected (well-formed but unsupported) 0ms
     ✓ --opencode=my-provider → rejected (arbitrary user slug — no generic fallback) 0ms
     ✓ --opencode=ollama-cloud → rejected (near-miss (cloud key is the bare `ollama`)) 0ms
     ✓ --opencode=MY_PROVIDER → rejected (uppercase) 0ms
     ✓ --opencode=provider with spaces → rejected (spaces) 0ms
     ✓ --opencode=x$y → rejected (special character) 1ms
     ✓ --opencode=1openrouter → rejected (starts with digit) 1ms
     ✓ --opencode=opencode → rejected (not a provider key (Zen is opencode-zen)) 1ms
     ✓ --opencode=zen → rejected (not a provider key (Zen is opencode-zen)) 1ms
     ✓ --opencode=go → rejected (not a provider key (Go is opencode-go)) 1ms
     ✓ --opencode= (empty value after equals) → 'requires a provider value' 1ms
   ✓ parseArgs — status verb (1)
     ✓ status verb is parsed correctly 0ms
   ❯ parseArgs — launcher verbs (7)
     ✓ cursor verb is parsed correctly 0ms
     ✓ opencode verb (launcher) is parsed correctly 0ms
     ✓ cursor with no flags → empty moduleFlags 0ms
     ✓ opencode with no flags → empty moduleFlags 1ms
     ✓ cursor with a flag → exit 1 (no flags allowed) 0ms
     ✓ opencode with a flag → exit 1 (no flags allowed) 1ms
     × routes antigravity verb to launchApp 12ms
   ❯ printUsage — launcher verbs in help text (7)
     ✓ documents bkit cursor 0ms
     ✓ documents bkit opencode as a launcher 0ms
     ✓ documents BKIT_CURSOR_BIN override 0ms
     ✓ documents BKIT_OPENCODE_BIN override 1ms
     ✓ mentions launchctl fallback 0ms
     ✓ points the persistent launchd setup at the template docs 1ms
     × documents bkit antigravity, BKIT_ANTIGRAVITY_BIN and native subagent delegation in help text 2ms
   ✓ printUsage — status + opencode in help text (2)
     ✓ lists bkit status as read-only / writes-nothing 1ms
     ✓ describes opencode as additive + provider-required 0ms
   ✓ parseArgs — upgrade --to/--latest (7)
     ✓ parses --to=<version> on upgrade 0ms
     ✓ parses --latest on upgrade 0ms
     ✓ defaults to no self-bump on a bare upgrade 0ms
     ✓ rejects --to=<version> on a non-upgrade verb (e.g. check) 0ms
     ✓ rejects --latest on install 0ms
     ✓ rejects --to and --latest together (mutually exclusive) 0ms
     ✓ rejects an empty --to= value 0ms
   ✓ parseArgs — comply verb (11)
     ✓ comply verb is parsed correctly 0ms
     ✓ comply --phase=ship parses to {verb:'comply', complyPhase:'ship'} 0ms
     ✓ comply --phase=design parses correctly 0ms
     ✓ comply --phase=plan parses correctly 0ms
     ✓ comply --phase=build parses correctly 1ms
     ✓ comply --phase=debug parses correctly 0ms
     ✓ comply --phase=<unknown> exits cleanly with exit 1 3ms
     ✓ bare --phase (no value) exits with error 1ms
     ✓ --phase on non-comply verb exits with error 0ms
     ✓ complyPhase is null for non-comply verbs 0ms
     ✓ complyPhase is null for comply with no --phase (missing phase) 0ms
   ✓ parseComplyPhase (4)
     ✓ accepts all valid phases 0ms
     ✓ returns null for unknown phase 0ms
     ✓ returns null for non-string input 0ms
     ✓ COMPLY_PHASES contains exactly 5 phases 1ms
   ✓ printUsage — comply verb in help text (3)
     ✓ documents bkit comply --phase=<phase> 1ms
     ✓ documents --phase= in help output 0ms
     ✓ documents that comply is advisory / never gates 1ms
   ✓ parseArgs — stats verb (3)
     ✓ stats verb is parsed correctly 0ms
     ✓ stats verb sets no module flags 0ms
     ✓ harvest and analysis are no longer verbs 0ms
   ✓ parseArgs — tips verb (5)
     ✓ parses bare tips as the top-three view 0ms
     ✓ --all lifts the cap 0ms
     ✓ --workflow names the workflow; bare tips names none 2ms
     ✓ --workflow refuses an unknown workflow 1ms
     ✓ --all is refused on other verbs 1ms
   ✓ printUsage — stats verb in help text (2)
     ✓ documents bkit stats and its report file 0ms
     ✓ documents neither bkit harvest nor bkit analysis 0ms
   ✓ parseArgs — telemetry verb (6)
     ✓ telemetry summary → verb=telemetry, telemetrySubverb=summary 0ms
     ✓ telemetry with no sub-verb → exit(1) 0ms
     ✓ telemetry with unknown sub-verb → exit(1) 1ms
     ✓ telemetry migrate is an unknown sub-verb → exit(1) 0ms
     ✓ telemetry validate is an unknown sub-verb → exit(1) 0ms
     ✓ telemetry normalise is an unknown sub-verb → exit(1) 1ms
   ✓ parseTelemetrySubverb (4)
     ✓ summary → TelemetrySubverb 0ms
     ✓ unknown → null 1ms
     ✓ null → null 0ms
     ✓ TELEMETRY_SUBVERBS is exactly summary 0ms
   ✓ validateModuleFlagsForVerb — #252 Step 2/3 verb/module-flag validation (8)
     ✓ errors when install is given zero module flags 0ms
     ✓ names every host flag and every --auto variant in the bare-install error 0ms
     ✓ passes when install is given at least one module flag 0ms
     ✓ passes when install is given --tracker= alone 0ms
     ✓ errors when check is given a module flag 0ms
     ✓ errors when upgrade is given a module flag 0ms
     ✓ passes when check/upgrade are given zero module flags 0ms
     ✓ does not constrain other verbs (uninstall, doctor, help, ...) 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/cli.test.ts > parseArgs — launcher verbs > routes antigravity verb to launchApp
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/cli.test.ts:570:46
    568|
    569|   it("routes antigravity verb to launchApp", async () => {
    570|     expect(CLASSIC_VERBS.has("antigravity")).toBe(true);
       |                                              ^
    571|
    572|     const parsed = parseArgs(["antigravity"]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/cli.test.ts > printUsage — launcher verbs in help text > documents bkit antigravity, BKIT_ANTIGRAVITY_BIN and native subagent delegation in help text
AssertionError: expected 'bkit — agent-stack consolidation CLI\…' to match /bkit antigravity\s/

- Expected:
/bkit antigravity\s/

+ Received:
"bkit — agent-stack consolidation CLI

Usage:
  bkit install <module-flags>   Install (or re-sync) the named modules + the implicit
                                 core foundation. At least one module flag is REQUIRED —
                                 a bare `bkit install` errors (name the modules below).
                                 Hosts compose: --claude --codex --antigravity --cursor
                                 --opencode=<provider>.
  bkit check                    Dry-run — drift-check everything already installed (no
                                 module flags). Exits 1 when a managed file needs
                                 re-rendering. Copies under .bkit/templates/ are refreshed by
                                 install/upgrade and checked for staleness — adopt one by
                                 copying it elsewhere; that copy is yours. The CI gate.
                                 Changes no managed file; rewrites .bkit/advisories.md.
  bkit upgrade [--to=<version>|--latest] [--auto-apply] [--dry-run]
                                 Upgrade everything installed (no module flags). Diffs old
                                 vs new templates; conflict list emitted to stderr. Use
                                 --auto-apply for CI (apply non-conflicting; exit non-zero
                                 on any conflict). Only a whole file you edited since bkit
                                 wrote it conflicts; rendered files (agents, commands,
                                 skills, .bkit/*.md) are always re-rendered — bkit check
                                 flags an edit to one.
                                 --to=<version> / --latest atomically BUMP @cbartens/bkit
                                 (pnpm add), then re-render + re-pin in one step — so a
                                 version bump can never drift from its rendered mirrors.
                                 This is the supported way to move bkit versions; a bare
                                 `pnpm add @cbartens/bkit` alone leaves mirrors stale.
  bkit uninstall [module-flags] Remove bkit-managed files + strip managed blocks.
                                 No flags = full removal — ALL modules incl. opt-in add-ons
                                 (cloud/opencode) + core. Consumer-owned updater configs
                                 (renovate.json5, dependabot.yml, bkit-renovate.yml) are left in place. Consumer-modified
                                 files, your own files under docs/, and generated artefacts
                                 (.bkit/advisories.md, .bkit/friction.jsonl) are preserved (use
                                 --nuke to force-remove manifest-listed files). Target with the
                                 same module flags as install (e.g. uninstall --claude); a
                                 targeted uninstall leaves core untouched.
  bkit doctor                   Preflight + post-install advisory replay (changes no
                                 managed file; rewrites .bkit/advisories.md). Diagnose
                                 token surfaces and config drift. Exits 0.
  bkit tips [--workflow=<name>] [--all]
                                 Setup tips: what this repo has not set up yet, most useful
                                 first, each with a sentence to ask your agent. Top three
                                 by default; --workflow=design|plan|build|debug|ship puts
                                 the tips that matter there first and prints one (each
                                 workflow runs this at its close; audit and utility do the
                                 same for audits and the ledger / roadmap updaters);
                                 --all lists every one. Ends with a star line (\"bkit-star\"
                                 in bkit.advisories.ignore silences it), except under
                                 --workflow=audit|utility. Local checks only. Exits 0.
  bkit status                   Read-only host/provider status. Reports current host+provider
                                 (sampled from .claude/, .cursor/, package.json, and the
                                 opencode agent model pins in .opencode/agents/).
                                 Writes nothing. Exits 0.
  bkit cursor                   Launch Cursor with .bkit/.env loaded into its environment.
                                 macOS GUI apps launched from the Dock/Finder do not inherit
                                 the login shell env (direnv stays shell-only), so MCP token
                                 placeholders resolve empty. This verb execs the app binary
                                 directly with the per-repo .bkit/.env merged in. Quit Cursor
                                 before running — a running instance ignores the new env.
                                 Override binary path via BKIT_CURSOR_BIN=<path>.
  bkit opencode                 Same as `bkit cursor` but for the OpenCode desktop app.
                                 Override binary path via BKIT_OPENCODE_BIN=<path>.
  bkit comply --phase=<phase>   Run the compliance grader advisory step.
                                 Checks the diff since parentSha for violations
                                 (no-mirror-edit, skip-ci-not-head). Advisory only —
                                 never gates a workflow. Appends kind:\"compliance\"
                                 rows to .bkit/stats.jsonl. Fail-open: always exits 0.
                                 Valid phases: design, plan, build, debug, ship.
  bkit telemetry summary [--phase=<workflow>]
                                 Per-workflow telemetry report: THIS run's metrics
                                 (duration, size, friction/deferrals/failures added,
                                 compliance) against med·5 — the median of the previous 5
                                 same-workflow runs. The close step of every /bkit-*
                                 workflow calls this and posts it to the tracker comment.
                                 --phase=<workflow>: the workflow to report
                                 (design|plan|build|debug|ship). Without it, prints the
                                 ledger-health line only. Read-only: exits 0.
  bkit stats                    This repo's stats report: counts, durations, change-size vs
                                 outcome, counterSource trust, per-rule and per-version
                                 compliance, and the unjustified-deferral rate per
                                 (subagent, model). Reads .bkit/stats.jsonl,
                                 .bkit/friction.jsonl and docs/deferrals.jsonl of THIS repo
                                 only; writes .bkit/stats.md and prints it.
                                 Advisory + inform-only: exits 0.
  bkit help                     Print this message.

Core (implicit — no flag; installed/upgraded on every install):
  AGENTS.md (cross-host dispatch router), .agents/rules.md + .agents/context.md +
  .agents/docs.md + .agents/skills.md managed blocks, .gitignore +
  .gitattributes managed blocks, docs/, .bkit/*.md, .bkit/.env.example (token
  placeholders), .bkit/version, the template copies in
  .bkit/templates/, and the bkit:gate:* / bkit:deps:* package.json scripts every workflow
  runs (added when missing, never overwritten, left by uninstall). The tool scripts those
  gates chain (typecheck, lint, format:check, bkit:lint:prose, bkit:slop:delta) and their devDeps are
  yours to add: see .bkit/templates.md.

Module flags (composable; symmetric install ↔ uninstall):
  --claude        .claude/agents/ + .claude/commands/ (byte-identical mirror) + CLAUDE.md
                  (root redirect to .agents/rules.md) + .claude settings/hooks + the
                  tracker entry in .mcp.json.
  --cursor        .cursor/agents/ + .cursor/commands/ (T1/T2/T3 transforms) +
                  .cursor/rules/bkit-rules.mdc + .cursor settings.
  --opencode=<provider>
                  Additive opencode host. Each install ADDS a provider block to
                  opencode.json; agent defaults track the last-installed (active) provider.
                  Provider value is REQUIRED. Supported: openrouter, ollama,
                  opencode-zen, opencode-go (opencode-native gateways;
                  auth via BKIT_OPENCODE_API_KEY).
                  Ships .opencode/** (agents, commands, opencode.json, bkit-gateguard.js,
                  bkit-readguard.js, bkit-guardrails.js).
                  Configure your provider key; verify with `bkit doctor`. All installed
                  providers tracked in bkit.providers.opencode.installed.
  --codex         Codex CLI host. BARE flag — takes no value: Codex runs on one gateway
                  (openai), so only --opencode is provider-pluggable. Ships .codex/agents/*.toml
                  + .codex/hooks.json + .codex/hooks/bkit-{gateguard,guardrails,readguard}.cjs,
                  plus the workflow skills (.agents/skills/bkit-*/). Codex loads project-local
                  hooks ONLY once the .codex/ layer is trusted — until then they never fire.
  --antigravity   Google Antigravity IDE host. BARE flag — takes no value: Antigravity runs
                  on one gateway (google). Installs as a workspace PLUGIN at
                  .agents/plugins/bkit/ — plugin.json + skills/bkit-*/SKILL.md (workflow
                  skills) + agents/bkit-*.md (subagent prompts) + hooks.json + hooks/*.cjs,
                  keeping .agents/ root Codex's. Plus root GEMINI.md. There is no native
                  subagent tool: the orchestrator loads each prompt with view_file and runs
                  it in-session.

Dependency updaters (copy an example and own it):
  .bkit/templates/.github/renovate.json5
  .bkit/templates/.github/workflows/bkit-renovate.yml   (self-hosted runner, optional)
  .bkit/templates/.github/dependabot.yml
  Install records the one present in bkit.dependencies.updater; bkit check
  blocks when that value and the configs disagree.
  All templates and install steps: .bkit/templates.md

  --auto=<claude|cursor|opencode|codex>
                  Cloud-agent (auto-dispatch) integration (opt-in). Every variant needs
                  a wired tracker (github, linear or jira). Claude needs the
                  BKIT_ANTHROPIC_API_KEY repo secret or the ANTHROPIC_FEDERATION_RULE_ID
                  + ANTHROPIC_ORGANIZATION_ID repo variables, plus the Claude GitHub App.
                  Codex needs --codex and BKIT_OPENAI_API_KEY. OpenCode needs --opencode
                  and its configured provider's BKIT_ key. Cursor uses its dashboard
                  triggers. Bare --auto is accepted on uninstall only.

Cross-cutting / modifiers:
  --tracker=<name>      Wire issue tracker integration. Values: github, linear, jira, none
                        (default). Records bkit.tracker.default in package.json and substitutes
                        tracker snippets into command mirrors. Re-renders every installed
                        host, and works alone (bkit install --tracker=github). Switching is
                        free; a switch removes the old linear or jira MCP entry unless you
                        edited it (github always stays). Does NOT own AGENTS.md (tracker-agnostic).

Install flags:
  --auto-revert         On a Phase 3 blocker, automatically run uninstall and exit 1.

Upgrade flags:
  --auto-apply          Apply non-conflicting changes; emit conflict list to stderr; exit
                        non-zero when any conflict is detected (CI-safe).
  --dry-run             Show what would change without writing.

Uninstall flags:
  --dry-run       Print decision table (FILE / DECISION / REASON) without writing.
  --opencode=<provider>
                  Surgical provider removal: removes that provider's block from
                  opencode.json + drops it from bkit.providers.opencode.installed. Does NOT remove
                  agents/commands/gateguard. If the removed provider was active, the first
                  remaining provider becomes active and the agents are re-rendered to its
                  model pins.
                  Bare --opencode (no value) tears down the entire opencode host.
  --force         Delete owned whole-file files even if consumer modified them.
  --nuke          Delete ALL bkit-managed files regardless of tier/hash (requires confirm).
  --yes           Skip interactive confirm for --nuke.

Examples:
  bkit install --claude                       .claude/** + CLAUDE.md + core.
  bkit install --claude --cursor              Both hosts + core.
  bkit install --codex                        Codex CLI host (agents + workflow skills + hooks).
  bkit install --antigravity                  Google Antigravity host (workspace plugin under .agents/plugins/bkit/ + GEMINI.md).
  bkit install --opencode=opencode-zen          opencode host (Zen built-in gateway, additive).
  bkit install --opencode=opencode-go           opencode host (Go built-in gateway, additive).
  bkit install --opencode=openrouter            add openrouter alongside an opencode gateway.
  bkit install --opencode=ollama                Ollama cloud endpoint (BKIT_OLLAMA_API_KEY).
  bkit uninstall --opencode=openrouter          remove openrouter block only; keep the gateway.
  bkit install --tracker=github --auto=claude Claude cloud integration (GitHub tracker).
  bkit check                                  Drift-check everything installed (CI gate).
  bkit upgrade --auto-apply                   Upgrade installed files; CI-safe.
  bkit uninstall                              Full uninstall (all modules; artefacts kept, --nuke to purge).
  bkit uninstall --claude                     Remove the claude host only (core kept).
  bkit cursor                                 Launch Cursor with .bkit/.env (MCP tokens).
  bkit opencode                               Launch opencode with .bkit/.env (API key).

macOS GUI-isolation note (launchctl fallback):
  If you prefer launching via the Dock/Spotlight instead of `bkit cursor` / `bkit opencode`,
  make the tokens visible to launchd-launched GUI apps with a one-shot setenv (does NOT
  survive reboot — must re-run after each restart):
    launchctl setenv BKIT_GH_TOKEN \"$BKIT_GH_TOKEN\"
    launchctl setenv BKIT_OPENCODE_API_KEY \"$BKIT_OPENCODE_API_KEY\"   # etc.
  For a persistent approach that re-reads the tokens file on every change, copy the
  launchd template set (see `.bkit/templates.md` § Launchd GUI environment). Rotation
  then needs no re-bootstrap — prefer `bkit cursor` / `bkit opencode` for the dynamic model.

Docs: https://github.com/cbartens/bkit/blob/main/README.md

Workflow commands (bkit <noun> <verb> --flags; text on stdout, --json for JSON; bkit <noun> --help):
  bkit status        Read and annotate a workflow's status.jsonl.
  bkit counters      Attempt counters derived from status.jsonl, and the ask points' limits.
  bkit steps         Write a step's status row, finish a step in one call, read a verdict header, check a gate, seed an artifact header.
  bkit tasks         Tick a plan's task boxes, from the tasks a verify judged satisfied.
  bkit runtime       Detect the runtime and its default capabilities; write and read the runtime-resolved row.
  bkit repo          Repo facts for Step 1: owner/repo, current branch, and how far it trails dev.
  bkit fids          Feature-id format per tracker; the issue, FID, plan files and plan inputs Step 1 resolves; FID recovery from a branch or PR-body marker.
  bkit tests         Run the deepest declared local gate, or one test file to record a red and audit a green.
  bkit challenge     Size the build challenge (gate) and fold its reports into the plan (merge): findings become plan tasks or LOW deferrals.
  bkit decisions     Build decision files: check the orchestrator's questions, write the engine's counts, apply recommendations, list assumed items.
  bkit locks         Acquire and release the per-feature workflow lock.
  bkit workflows     Start, fail, hand over, summarize and close a phase workflow run; promote and link its documents.
  bkit worktrees     Set up and remove the per-feature worktrees under .worktrees/.
  bkit disk          Free disk with your own cleanup steps; bkit itself deletes nothing.
  bkit branches      Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
  bkit skills        Prune feature-specific skills before ship merges.
  bkit prs           Open and probe pull requests, and audit the close transport.
  bkit issues        Tracker payloads (issue text, label transitions, comments); --post / --write send them.
  bkit runs          CI runs: wait for one, prove one was dispatched, re-validate and gate a merge on one; auto's start context.
  bkit ledgers       Stage and commit bookkeeping by allow-list; union ledgers; check a range is bookkeeping only; compact keyed ledgers.
  bkit context       Clamp context artifacts; scan ledgers; write the run's diff and a build group's brief; list, run and record consumer context-fetch blocks.
  bkit roadmap       Re-render docs/roadmap.md's generated region from .bkit/issues.jsonl (fail-open).
  bkit plans         Parse the organised design's suggested plans and workstreams and build the advisory comment.
  bkit completeness  Check a run for missing steps and missing bkit commands.
  bkit ci            Gates CI and the git hooks run.
  bkit setup         One-off repository setup an operator runs."

 ❯ .bkit/core/engine/cli.test.ts:643:20
    641|   it("documents bkit antigravity, BKIT_ANTIGRAVITY_BIN and native suba…
    642|     const output = usage();
    643|     expect(output).toMatch(/bkit antigravity\s/);
       |                    ^
    644|     expect(output).toContain("BKIT_ANTIGRAVITY_BIN");
    645|     expect(output).toContain("invoke_subagent");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 151 passed (153)
   Start at  20:17:55
   Duration  2.27s (transform 62%, import 28%, tests 5%, setup 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NOcAd6/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/tips/catalogue.test.ts

Found 0 warnings and 0 errors.
Finished in 361ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/tips/catalogue.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts (83 tests | 1 failed) 1340ms
   ✓ SETUP_TIPS — catalogue (16)
     ✓ every tip carries every text field 9ms
     ✓ ALL_WORKFLOWS names every phase workflow; EVERY_CONTEXT every tips context 1ms
     ✓ the upgrade tip leads the catalogue and matters in every context 0ms
     ✓ comms tips matter in every context, and every context has its own tips 2ms
     ✓ design leads with serena once the comms tips are done 0ms
     ✓ plan leads with serena once the comms tips are done 0ms
     ✓ build leads with serena once the comms tips are done 0ms
     ✓ debug leads with context-fetch once the comms tips are done 0ms
     ✓ ship leads with ci-workflow once the comms tips are done 0ms
     ✓ audit leads with serena once the comms tips are done 0ms
     ✓ utility leads with serena once the comms tips are done 0ms
     ✓ audit tips are the code-reading, CI and dependency-safety ones 0ms
     ✓ every template path an ask names exists 2ms
     ✓ ids are unique and never collide with an advisory id 9ms
     ✓ every reused advisory id is one a detector emits 8ms
     ✓ every docs pointer in steps resolves to a heading 38ms
   ❯ SETUP_TIPS — detection (67)
     ✓ tracker fires exactly when tracker-setup-none does 5ms
     ✓ tracker stays quiet once github is chosen 4ms
     ✓ tracker stays quiet once linear is chosen 2ms
     ✓ tracker stays quiet once jira is chosen 2ms
     ✓ gh-mcp fires only for the GitHub tracker 4ms
     ✓ gh-mcp stays quiet about the token inside the pre-push hook's inner run 2ms
     ✓ bkit-env fires until every token the github tracker needs is set 3ms
     ✓ bkit-env fires until every token the linear tracker needs is set 7ms
     ✓ bkit-env fires until every token the jira tracker needs is set 5ms
     ✓ issue-forms fires only for the GitHub tracker with no issue template folder 4ms
     ✓ direnv stays quiet until .bkit/.env exists 3ms
     ✓ context-fetch fires exactly when context-fetch-missing does 5ms
     ✓ ignoring context-fetch-missing does not drop a context-fetch-unbounded finding 38ms
     ✓ bkit-env ask names no worktree remedy, since fires reads the main checkout 1ms
     ✓ dependabot-renovate fires exactly when dep-updater-absent does 5ms
     ✓ trivy fires once workflows exist and none runs the scan 5ms
     ✓ test-lint stays quiet until the repo lists a JS test runner 2ms
     ✓ test-lint fires for vitest in devDependencies with no test linter 2ms
     ✓ test-lint fires for jest in dependencies with no test linter 3ms
     ✓ test-lint goes quiet once .oxlintrc.json lints tests 3ms
     ✓ test-lint goes quiet once oxlint.config.ts lints tests 5ms
     ✓ test-lint goes quiet once eslint.config.js lints tests 3ms
     ✓ test-lint goes quiet once .eslintrc.json lints tests 2ms
     ✓ test-lint goes quiet when oxlint is a dependency 2ms
     ✓ test-lint still fires when the ESLint config names no test plugin 3ms
     ✓ cloud fires only once cloud agents are chosen 5ms
     ✓ cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude 267ms
     ✓ cloud tip for codex names --codex and BKIT_OPENAI_API_KEY 92ms
     ✓ ci-workflow follows a renamed bkit.testing.ciWorkflow 3ms
     ✓ ci-workflow asks for the copy at the file bkit.testing.ciWorkflow names 1ms
     ✓ serena needs both the project file and an MCP entry 4ms
     ✓ compaction-window and claude-connectors fire per Claude Code setting 3ms
     ✓ host-specific tips stay quiet without their host 2ms
     × launchd tip fires on antigravity-only install 15ms
     ✓ tmp-prune fires only once a pre-push hook exists without the prune script 2ms
     ✓ dependency-audit fires only once a pre-push hook exists without the gate script 3ms
     ✓ dependency-audit stays quiet for a copy under the unprefixed name 3ms
     ✓ min-push fires when a hook lacks update pairs or checked gate execution 2ms
     ✓ pre-push-pr-conflict fires only for a hook without merge-tree 4ms
     ✓ pre-push-pr-conflict fires for a hook with merge-tree but no PUSH_BRANCH_SHA 2ms
     ✓ pre-push-direnv fires only for a hook without direnv exec in a repo with .envrc 2ms
     ✓ disk-prune fires only once a pre-push hook exists without either step file 4ms
     ✓ disk-prune stays quiet once the machine step file exists 2ms
     ✓ mcp-scope fires on an unlocked URL 1ms
     ✓ bkit-output-json fires while a copied script reads bkit output without --json 5ms
     ✓ project-docs (9)
       ✓ project-docs tip fires when a project doc is missing 58ms
       ✓ project-docs tip fires when docs/components.md is missing 46ms
       ✓ project-docs tip stays silent when every project doc is populated and indexed 39ms
       ✓ project-docs tip names the two project-docs advisory ids 1ms
       ✓ project-docs tip stays silent for a Not applicable data-schema and a header-only noise 47ms
       ✓ project-docs tip fires when a project doc is an unchanged starter copy 52ms
       ✓ project-docs tip fires when a project doc is empty 29ms
       ✓ project-docs tip stays silent when project-docs-missing is ignored 97ms
       ✓ ignoring project-docs-missing drops the unpopulated advisory and keeps project-docs-index-missing 49ms
     ✓ bkit-upgrade (3)
       ✓ fires when the cached release is newer than the pin, however old the cache 132ms
       ✓ stays quiet on a remembered lookup failure or a missing pin 77ms
       ✓ the lookup opt-out does not hide a release already seen 63ms
     ✓ project-goals (7)
       ✓ project-goals fires when the rules file has no Project Goals heading 2ms
       ✓ project-goals fires when the section holds only commented examples 2ms
       ✓ project-goals stays quiet when the section holds one bullet, and when there is no rules file 2ms
       ✓ project-goals stays quiet when a second Project Goals section holds a goal 4ms
       ✓ project-goals ask says to fill the section when the heading already exists 3ms
       ✓ project-goals stays quiet when the goals are a numbered list 2ms
       ✓ project-goals stays quiet when the goals use * bullets 4ms
     ✓ share-friction (3)
       ✓ fires on an OPEN entry that is not consumer scope 3ms
       ✓ stops once the newest row of each entry is TRIAGED, and a new entry brings it back 4ms
       ✓ stays quiet in bkit's own repo 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > launchd tip fires on antigravity-only install
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:450:41
    448|       expect(tip("launchd").fires(cwd)).toBe(false);
    449|       write(".agents/plugins/bkit/plugin.json", "{}");
    450|       expect(tip("launchd").fires(cwd)).toBe(true);
       |                                         ^
    451|       write("scripts/launchd/bkit-launchd-env.sh");
    452|       expect(tip("launchd").fires(cwd)).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 82 passed (83)
   Start at  20:18:00
   Duration  2.72s (tests 56%, transform 25%, import 17%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-TfjOp4/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
