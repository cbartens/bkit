## Session Prompt — this run's, newer than everything below

/bkit-build #1062 publish=false

## Issue description — oldest

### Failing test or CI run

No failing test or CI run is identified separately. See **What happened** for the original evidence.

### What happened

Found by the security review of "A takeover after an unbuilt planned takeover leaves two test locks" (https://github.com/cbartens/bkit/issues/1061). It existed before that change.

A planned test is a test the plan names for a task. The build locks it after the tests step wrote it: `bkit steps finish` exits 11 when a code step changes it. The lock compares the test's lines with the latest record that `bkit tests red` wrote for it.

`bkit tests red` has no guard against a call made while a code step runs, and the code agent `bkit-build-plan-tasks` holds a shell (`.claude/agents/bkit-build-plan-tasks.md:6-13`). So a code step can:

1. rewrite a planned test of its own group,
2. run `bkit tests red --group={GROUP}` itself, which records the rewritten lines as the new baseline,
3. pass its own `bkit steps finish`, because the test now matches the record.

A `--writer-log` it writes with a `PASSES` line turns the pass into `passed-accepted`.

Since issue 1061, a red run for an open group earlier in plan order also moves the lock of a later task that names the same test, so the same route reaches one more case.

No build is known to have done this. The reviewer read it from the code.

### What should happen

Only the tests step's own red run moves a planned test's lock. A `bkit tests red` call made after the group's code step has started is refused and writes nothing, except the calls the workflow itself makes (a resumed tests step, and the early record of an engine-added takeover task).

### How bad

Medium. The lock is the check that stops a builder from weakening a test until it passes. This is a way around it that needs no `BLOCKED` line and leaves no owner question. It needs an agent to run an engine verb its prompt never tells it to run.

### Possible fix

In `.bkit/core/engine/commands/workflow/tests.ts`, `bkit tests red` reads the group's rows and exits non-zero when a code step row (`build-plan-tasks`, `build-plan-gaps-remediate`) of that group already started in this run and no tests step of the group is open. Test first: a red call after the group's code step row is refused and the status file is unchanged.

Check against "Build: one planned-test lock instead of four mechanisms" (https://github.com/cbartens/bkit/issues/1002), which reworks the same lock, so the two do not collide: build this after it, or as part of it.

### Removes

Nothing.

### Steps to reproduce

Use the conditions and observations in **What happened**. No separate reproduction sequence was recorded.

## Issue comment — posted 2026-11-24T07:48:59.000Z

2026-11-24 · Tracker organisation

Filed [#1062 — A code step can re-record its own rewritten test with bkit tests red](https://github.com/cbartens/bkit/issues/1062) as a **Bug** under [#1082 — Area: Independent review, verification and recovery](https://github.com/cbartens/bkit/issues/1082) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

Status: Ready · Priority: Medium · Size: S.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:38:04.000Z

2026-11-25 · Aligned this description with the bug report headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->
