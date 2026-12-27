# Scratch-consumer check (Task 8)

Scratch consumer: `/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/scratch-consumer.FkDq` (a new git repo on `dev` with a bare `package.json`, outside the checkout). CLI: `node {checkout}/dist/cli.js`, built with `pnpm build` (exit 0) from this worktree. Fid `9001-scratch`, month `202612`.

<!-- prettier-ignore -->
| # | Command | Exit | What it showed |
| --- | --- | --- | --- |
| 1 | `pnpm build` | 0 | `tsc` and `chmod +x dist/cli.js` ran clean. |
| 2 | `node dist/cli.js install --claude --tracker=none` | 0 | Seeded `package.json` has `bkit.workflows.build.plan` equal to `{"ask":true}`. The only `maxAttempts` keys are `build.verify`, `build.holistic`, `build.challenge`, `build.tests`, `debug.fix`, `debug.soak` and `ship.merge`; none is on `build.plan`. |
| 3 | `node dist/cli.js counters max --point=build.plan` | 0 | `ask: true`, `limitsFrom: package.json`, and no `value` line. |
| 4 | `node dist/cli.js workflows start --workflow=build --fid=9001-scratch --month=202612` | 0 | `resumed: false`, `run: 1`. The new `workflow-started` row in `docs/plans/202612/logs/9001-scratch/status.jsonl` holds `"build.plan":{"ask":true}` with no `max`, and `build.verify`, `build.holistic`, `build.challenge`, `build.tests` keep `max: 2`. |
| 5 | `node dist/cli.js counters max --point=build.plan --file=…/status.jsonl --workflow=build` | 0 | `ask: true`, `limitsFrom: run`, no `value`: the saved row decides. |
| 6 | `node dist/cli.js decisions pending --fid=9001-scratch --month=202612` | 0 | Lists one assumed accept: `build-decision-2-1.md` Q1 "Task 3 [src/a.ts:10]", reason "the caller caps it", state `pending`. `count: 1`, nothing written. |
| 7 | the same with `--defer` | 0 | `deferred: 9001-scratch-assumed-task-3-src-a-ts-10`. No question was asked. |
| 8 | the same with `--defer`, a second time | 0 | `count: 0`, `deferred: []`: the item is already marked deferred, so nothing is written twice. |

## Rows the defer run wrote

Exactly one row in `docs/deferrals.jsonl` (`kind: deferral`, `reason: "needs-decision"`, `status: "OPEN"`, `severity: "MEDIUM"`, `by: {workflow: "ship", step: "ship-confirm-decisions"}`, `key: 9001-scratch-assumed-task-3-src-a-ts-10`, references the fid and the decision file). One matching row in `status.jsonl`:

```json
{"workflow":"ship","file":"docs/plans/202612/logs/9001-scratch/build-decision-2-1.md","type":"decision-answer","q":1,"by":"ship","assumed":true,"rejected":false,"deferred":"needs-decision"}
```

## Against the DONE WHEN

- A fresh install seeds plan `ask` without `maxAttempts`: rows 2 and 3.
- A new run saves plan `ask` only: rows 4 and 5.
- An assumed accept gets one `needs-decision` deferral without an owner question: rows 6 to 8.

## Fixture notes

- The decision file and its `decision-counts` and `decision-answer` rows (`by: headless`, `assumed: true`) were written by hand, because a real headless build pause was not run. The engine's own `decisions check --file=…` returned `problem: null` for the file before the `pending` runs. The engine refuses a header `Status:` line and a first question numbered above Q1 without a loop row, so the fixture has neither.
- Nothing outside the scratch folder was changed or removed.
