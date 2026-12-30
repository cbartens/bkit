Verdict: PASS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 17: the limit of the install ends only the first process — `install` now starts `pnpm` with the async `spawn` in the caller's process group, and at the limit the new `killTree` pauses `pnpm` and every process below it (found by parent number with `ps`, listed again until nobody new appears) and then kills them all. When `ps` fails, only `pnpm` is killed and a warning is logged. Test first: "an install that outlives its time limit ends with every process it started" failed before the fix (20 bytes written after 1 s instead of 10) and passes after it; "the time limit still ends the install when the process list cannot be read" failed only on the missing warning. Real `pnpm install` with an 8 s `preinstall`: with `packageManager` pinned to 10.34.9 (started by 10.28.0) and with no pin, a 4 s limit returned `false` after 4.0 s, nothing was written in the next 10 s and `postinstall` never started; with a 60 s limit the pinned install returned `true`; SIGKILL to the caller's group after 4 s ended the pinned install. Ten stub runs whose six parents start a child every 10 ms left no writer. Limits: a process that left its parent before the limit is not found, and a stub chain in which each child at once started the next one outran the list and ran on (`.bkit/core/engine/commands/workflow/local-dev.ts`)
DONE — Local tests: `bkit tests changed --fallback=bkit:gate:static-unit` exit 0, run with two workers. `pnpm typecheck`, `pnpm build`, `pnpm bkit:generate` and `pnpm bkit:text:ceiling check` exit 0; generate skipped the capability register because graphify is not installed
