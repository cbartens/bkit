## Session Prompt — this run's, newer than everything below

Run `/bkit-plan` for #1225 — Test commands do not enforce the machine load limit themselves (https://github.com/cbartens/bkit/issues/1225).

**Start:** from local `dev` in the main checkout. The issue is bug-shaped but needs a plan: nothing in `.bkit/core` enforces a load limit today (`git grep` finds no `wait-for-room` / `waitForRoom` there). The issue names `scripts/ci/local/wait-for-room.sh` as prior art in the other repo. Adding the check means a new setting plus wiring into the test verbs, with real choices (how long to wait, what a not-run result looks like, the config shape, host and stack independence). Plan it per the workflow. No design step was run, so design choices go to the plan's open questions with recommendations.

Background: On 2026-12-14 the owner approved sending #1225 to /bkit-plan rather than /bkit-debug, because the cause is known (no load check exists) and the fix is a new setting with design choices. In this run, machine load has repeatedly gone above 10 and up to 31 with three builds, so this is high value.

## Issue description — oldest

### Failing test or CI run

none yet

### What happened

The manager's rule is to start tests only while the 1-minute load is below 10. Each build copied the rule word for word into every helper brief. In one evening on 12 Dec 2026, helpers in two a consumer builds broke it at least five times:

- #1280's fixer ran static checks at load 12.27.
- #1607's tests helper ran a batch at 10.14.
- #1607's code helper ran a unit test at 11.25 without waiting, and started a vitest run at 10.40 after a 9.92 pre-check. After its 20-minute wait gave up, it ran a scratch re-run at load 31.24 instead of reporting NOT RUN.

A helper checks the load once and then runs several commands, or treats a long wait as permission to go ahead. The rule lives only in prose, and nothing in the command path refuses.

a consumer already has a runner-side check (`scripts/ci/local/wait-for-room.sh` and `load-gate.mjs`) that its E2E runners call. `bkit tests run`, `bkit tests red|green` and the single-file test runner do not call it.

### What should happen

bkit's test verbs and the gate wrapper run a project-configured wait-for-room command before every test or static-check command. When the wait times out, the verb reports NOT RUN with the load reading and does not run. Briefs can then drop the rule, because the engine enforces it.

### Steps to reproduce

1. Raise the machine's 1-minute load above 10.
2. Run `bkit tests run --gate=…` from a helper.
3. It starts the tests at once.

### How often

Every evening with three parallel builds on one machine.

### Affected area

`bkit tests run`, `bkit tests red|green`, the gate wrapper.

### Smallest fix

A `bkit.workflows.tests.waitForRoom` setting naming a project command, run before each test command, with NOT RUN on timeout. The project supplies the check, so bkit names no stack.

### How it was found

Seen on real runs: a consumer #1280 and #1607, bkit 6.3.0.

### References

- #260 — Feature: Coordinate milestone workstreams with /bkit-manage, field note 129: https://github.com/cbartens/bkit/issues/260#issuecomment-7642308638
- #1052 — Helper timers and build gates fail under machine load (closed)
- Friction row `subagent/load-wait-rule-not-enforced-by-runner` (a consumer)
