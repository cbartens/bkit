Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 6: exit codes 5 and 6 and the `bkit:worktree:setup failed` log from .bkit/core/engine/commands/workflow/worktrees.ts:2845
SOURCE — TASK 6: the script's last output lines logged by `runLogged` from .bkit/core/engine/commands/workflow/worktrees.ts:1788
SOURCE — TASK 7: `direnv exec . {node} -p JSON.stringify(process.env)` and the `not trusted` message from .bkit/core/engine/commands/workflow/gate-env.ts:49
SOURCE — TASK 7: stub `direnv exec` behaviour from vitest.gate-fixture.ts:38
SOURCE — TASK 8: exit code 13 and the other feature's name from .bkit/core/engine/commands/workflow/worktrees.ts:438
SOURCE — TASK 8: fresh or live workflow lock from .bkit/core/engine/commands/workflow/locks.ts:311
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a debug setup goes on when the declared script fails and logs its output`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a build resumed in its own worktree goes on when the declared script fails`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup runs the declared script with the variables of the project's .envrc`
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees does not leave a dev that another live run works on`
