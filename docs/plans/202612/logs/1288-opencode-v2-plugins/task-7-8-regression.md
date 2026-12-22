# GateGuard detached-server regression evidence for tasks 7 and 8

The same final test file ran under the ordinary bkit tests lock with existing local dependencies. Both copies have Git blob `0e8535969134498ae341595ad669e8b6f1fa34a9`. The only test change since the original failure was the `NodeJS.ProcessEnv` annotation on `childEnv`. The original [failure](build-tests-red-1-1.md), [pass](build-tests-green-1-3.md) and [takeover](build-tests-red-3-1.md) remain unchanged.

```bash
pnpm exec vitest run .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts -t 'skips tmp/ checklist and holds outside-repo write when process[.]cwd is outside the repo'
```

The name filter excludes the other 57 cases. The output excerpts omit queue messages and local paths.

## Old plugin, exit 1

The isolated export of `efc2c73a7e9025ad676d21d3ec8f64e3defcda1e` used plugin blob `fe6dc034007ca2fca791cd37f44b2586999e0f8e`. The first behavior assertion failed because writing `tmp/probe.txt` produced a checklist.

```text
bkit-test-awake: ps with lstart is not available (procps on Linux), so the --hold-s limit can stop only the command itself, not the processes started under it


 ❯ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (58 tests | 1 failed | 57 skipped) 75ms
   ❯ gateguard opencode plugin — process.cwd outside the repository (1)
     × skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo 73ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts > gateguard opencode plugin — process.cwd outside the repository > skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo
AssertionError: expected { threw: false, reason: '', …(1) } to deeply equal { Object (threw, reason, ...) }

- Expected
+ Received

  {
-   "advice": "",
+   "advice": "[bkit GateGuard] New file `probe.txt` this session. Before you add it, confirm each point below, and investigate any you cannot answer:
+ - Confirm existing code does not already provide the capability, by searching or reading the code.
+ - Confirm existing code cannot be reused or extended to provide the capability, by searching or reading the code.
+ - Confirm anything the new code supersedes is deleted rather than left as duplicate work, by checking the removal.
+ - Confirm the location and naming fit the project's architecture, topology and standards, by searching or reading the code.
+ - Confirm the structures, patterns and conventions follow the closest equivalent files where feasible, by reading the code.
+ Evolve existing code first.
+ Advisory: proceed once satisfied.",
    "reason": "",
    "threw": false,
  }

 ❯ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts:1202:23
    1200|       }[];
    1201|       // the repo's tmp/ folder is scratch: no checklist, no refusal
    1202|       expect(scratch).toEqual({ threw: false, reason: "", advice: "" }…
       |                       ^
    1203|       // a path above the repo root is outside the repo: the first cal…
    1204|       expect(held.threw).toBe(true);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 57 skipped (58)
   Start at  19:05:19
   Duration  187ms (tests 73%, setup 15%, transform 6%, import 5%, worker 2%)
```

## Candidate, exit 0

Commit `907e0128979bae0db98833195ee123adf694b3ea` used plugin blob `dbb88499d8cd12b7c8e8d6336ff07e7d728e8956`. All assertions passed, including the scratch path, initial outside-repository refusal, identical retry and ordinary new-file checklist.

```text
bkit-test-awake: ps with lstart is not available (procps on Linux), so the --hold-s limit can stop only the command itself, not the processes started under it



 Test Files  1 passed (1)
      Tests  1 passed | 57 skipped (58)
   Start at  19:12:22
   Duration  215ms (tests 74%, setup 14%, transform 6%, import 4%, worker 1%)
```

## Repeat after adding the project isolation tests

Both runs used test blob `c8b83712b6bc8cd4f11c7a3a06a6d97f73564764` and the same filter above. The two additional tests precede the unchanged detached-server case. The old plugin in the isolated export failed at the scratch-path assertion (exit 1). Candidate `123efcf96ec75518c68aa923274a242b539ef3e9` with plugin blob `9a319f7068a294f8fd8d32d97eabc2b26bcc5d4f` passed every assertion (exit 0).

### Old plugin

```text
AssertionError: expected { threw: false, reason: '', …(1) } to deeply equal { Object (threw, reason, ...) }
-   "advice": "",
+   "advice": "[bkit GateGuard] New file `probe.txt` this session. Before you add it, confirm each point below, and investigate any you cannot answer:
    1271|       expect(scratch).toEqual({ threw: false, reason: "", advice: "" }…
      Tests  1 failed | 59 skipped (60)
   Start at  20:17:52
   Duration  207ms (tests 51%, transform 29%, setup 13%, import 6%, worker 1%)
```

### Candidate

```text
 Test Files  1 passed (1)
      Tests  1 passed | 59 skipped (60)
   Start at  20:28:00
   Duration  192ms (tests 76%, setup 13%, transform 5%, import 5%, worker 2%)
```
