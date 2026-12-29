## Session Prompt — this run's, newer than everything below

/bkit-plan #1004

## Issue description — oldest

### Narrative

#### Why

Step 1 (Start) of ship, debug, plan, design and build does the same job in each file: work out which feature the run is for, read its issue, take the workflow lock (the marker that stops two runs working on the same feature), and write the labels. Each file runs the same engine commands in the same order (`fids parse` / `fids resolve`, `issues fetch`, `locks acquire`, the labels write) and then decides on every exit code in prose.

On `dev` at `138a8e9e1` that costs these many `**If**` / `**Else if**` / `**Else**` lines in Step 1 alone: debug 29, ship 22, plan 20, build 20, design 17. A check of the v6.2 close-out (2026-11-17) found that almost all of them are decisions the engine (the `bkit` command line tool) already makes or could make.

### Tasks

#### What changes

- A new engine command, for example `bkit workflows begin --workflow=<name>`. It runs the start commands itself and prints:
  - `route`: `go`, `ask` (with the question already written out) or `stop` (with the message for the owner)
  - the values the orchestrator (the agent running the workflow) has to hold for later steps
- Step 1 in each of the five files becomes: run the command, hold the values, follow `route`.

The reviewer's estimate: 15 to 22 condition lines go per file.

### Success Criteria

#### Done when

- Unit tests cover every `route` value for each of the five workflows.
- Step 1 in each file has fewer condition lines than at `138a8e9e1`.
- The Step 1 wording is one shared clause in `.bkit/instructions.md`, not five copies.
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

## Risk

Size is large. Step 1 is shared-clause text in five files, so one edit in `.bkit/instructions.md` rewrites all five. Run the instructions check with no flag before any `--write`.

## Related

- [Workflows: five step routes move from prose into the engine](https://github.com/cbartens/bkit/issues/997): already turned the busy-lock route in Step 1 into one line. This issue does the rest of the step.
- [Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905): the umbrella this belongs under.
- [Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910): the held values are the overlap.

**Audit provenance:** [#964 — Review: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964).

### Derived Test Matrix

No separate test matrix was recorded in this issue.

## Issue comment — posted 2026-11-24T07:45:42.000Z

2026-11-24 · Tracker organisation

Filed [#1004 — Workflows: one start command for Step 1 of every workflow](https://github.com/cbartens/bkit/issues/1004) as a **Task** under [#753 — Area: Development coordination](https://github.com/cbartens/bkit/issues/753) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Backlog · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:37:33.000Z

2026-11-25 · Aligned this description with the well-defined change headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->
