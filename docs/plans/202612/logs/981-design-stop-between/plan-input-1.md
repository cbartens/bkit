## Session Prompt — this run's, newer than everything below

/bkit-plan #981 publish=false

Guidance: follow the 2026-12-01 prep comment on #981 — fix both `bkit-design.md` and `bkit-plan.md` together, detect `workflow-done` without `close-transport` (or canonical doc absent from `origin/dev`) to resume cleanly at `branches land` while keeping `workflows close` before the squash, and route exits 18/19/81 cleanly without Failure Path. Target 1-2 cohesive task groups. Plan to land cleanly before issue 937.

## Issue description — oldest

### Problem

At the end of `/bkit-design`, two commands run one after the other: `workflows close` (marks the run done and commits the record) and `branches land` (puts the design on `dev`). Two things go wrong around them:

1. If the session stops between the two (the person stops it, the machine sleeps, the context ends), the run is already marked done but the design never reached `dev`. Invoking `/bkit-design` again does not resume at the landing: it starts again from the interview.
2. `branches land` has exit codes the workflow has no route for. The only routes are exit 0 and exit 80; everything else goes to the Failure Path, which adds the `bkit:failed` label. Exit 18 (`EXIT_LANDED_UNVERIFIED`, the design landed but the check afterwards could not confirm it) and exit 19 (`EXIT_LOCK_LEFT`, landed but the lock was left behind) both mean the design did land, so the issue ends up labelled as failed although the work is on `dev`. Exit 81 (waited for the tests lock) is also unrouted.

This is finding N8 of [#964 — Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964). I read the code on `dev` today. I did not stop a run between the two commands, so point 1 is read from the steps, not reproduced.

What I saw:

- `.bkit/core/workflows/bkit-design.md:593` runs `workflows close ... --record-step ...` and `:598` runs `branches land`.
- `bkit-design.md:599-604`: the route lists exit 0, exit 80 at `stage` = open, exit 80 at `stage` = merge, then `Else` → Failure Path.
- `.bkit/core/engine/commands/workflow/branches.ts:118-119`: `EXIT_LANDED_UNVERIFIED = 18`, `EXIT_LOCK_LEFT = 19`.

[#937 — Local landing target with design / plan local close](https://github.com/cbartens/bkit/issues/937) rewrites these same close and land steps for a local target. This issue should be designed together with it so the two do not collide, which is why it is a design issue and not a quick fix.

### Outcome

A design run that is stopped after `workflows close` resumes at the landing instead of at the interview. A land exit that means "the design is on `dev`" never puts `bkit:failed` on the issue. Every exit code `branches land` can return has a named route in `bkit-design.md`.

### Success criteria

- A run whose record says closed but whose design is not on `dev` is detected on the next invocation and continues at `branches land`.
- Exits 18 and 19 are routed as landed (with a warning for the loose end), and exit 81 re-runs the block like the other workflows do.
- A test per exit code proves the route; a test seeds a closed-but-not-landed run and proves the resume point.

### Constraints and non-goals

- Do not change the order of close and land without checking [#937 — Local landing target with design / plan local close](https://github.com/cbartens/bkit/issues/937); owner answers arrive after close by design.
- The plan workflow has the same shape; whether to fix it here is a design question, not assumed.

### Decisions already made

None.

### Open questions

- Where does a resumed design run find out it was closed but not landed: the run record, or the state of `dev`?
- Should the fix wait for #937, or land first and let #937 rebase on it?

### References

- `.bkit/core/workflows/bkit-design.md:586-612`
- `.bkit/core/engine/commands/workflow/branches.ts:112-126`
- [#937 — Local landing target with design / plan local close](https://github.com/cbartens/bkit/issues/937)


**Audit provenance:** [#964 — Review: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964).

## Issue comment — posted 2026-11-24T07:44:25.000Z

2026-11-24 · Tracker organisation

Filed [#981 — Design: a stop between close and land loses the finished run](https://github.com/cbartens/bkit/issues/981) as a **Bug** under [#750 — Area: Design, Plan, Build, Debug and Ship](https://github.com/cbartens/bkit/issues/750) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Backlog · Priority: High · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T22:39:21.000Z

2026-11-25 · Area filing review

Filed under Workflow engine, dispatch and resume [#753](https://github.com/cbartens/bkit/issues/753). The previous Area was [#750](https://github.com/cbartens/bkit/issues/750).

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- bkit-area-review-20261125-v2 -->

## Issue comment — posted 2026-12-01T07:33:29.000Z

2026-12-01 · Opening-round prep notes (v6.4 #1094)

Starting `/bkit-plan` now (zero v6.3 blockers; cleans close/land seam before `#937`). Manager-assumed defaults for the 3 bounded contract choices (owner approved all recommendations):
- **Include `bkit-plan.md`:** Fix both `bkit-design.md` and `bkit-plan.md` together (byte-identical close/land blocks).
- **Resume detection:** Detect `workflow-done` without a `close-transport` row (or canonical doc absent from `origin/dev`) and resume at `branches land`, keeping `workflows close` before the squash.
- **Sequencing:** Plan and land `#981` before `#937`.
