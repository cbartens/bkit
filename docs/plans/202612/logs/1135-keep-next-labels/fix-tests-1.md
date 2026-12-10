# Fix tests round 1 (1135-keep-next-labels)

## Tests

1. `close next-label snapshots single-quote each label name` — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (describe "challenge round 1 workflow findings"). For github/linear/jira x design/plan/build/debug, finds the `{LABEL_FLAGS}` definition before each `issues labels --write --next=` line in the rendered Close Workflow and requires `--label='<name>'` and the `'\''` escape. RED on HEAD: `design/github: expected '`{LABEL_FLAGS}` = one `--label=<name>…' to contain '--label=\'<name>\''`.
2. `every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument` — same file, same describe. Every definition in all five workflows plus auto, all three trackers, needs the single-quote form and `'\''`, and must not hold `--label=<name>`; also asserts more than 15 definitions were seen. RED on HEAD: same message as above.
3. `phase-start label write keeps the snapshot when labels is null` (extended) — `.bkit/core/engine/tools/instructions.test.ts`. Now loops design, plan, build, debug, ship (located by `issues labels --write --phase=<wf> --board=progress`); the `Hold \`labels\` as \`LABELS\`` line must match `Null ... hold ... \`--label\` ... snapshot ... as \`LABELS\``, and not contain "keep `--label`". RED on HEAD: `design: expected '   Hold `labels` as `LABELS`, `tracke…' to match /Null[^\n]*hold...`.
4. `auto failure fallback is exempt from the Linear and Jira non-empty STATE and LABELS assertion` (new) — same file, after item 3. Reads bkit-auto.md linear and jira tracker blocks; the line containing "non-empty before tool calls" must mention an exemption for the failure fallback / `bkit:failed`. RED on HEAD: `linear: expected '- **Tracker:** Linear — ...' to match /(?:except|exempt|skip|unless|...)/i`. The header comes from bkit-auto.md lines 59 and 66 (source, not a clause). Accepted wordings: except/exempt/skip/unless/not apply near "failure fallback" or `bkit:failed`, or "failure fallback ... exempt/not required".
5. `workflow-labels-transition fallback writes only the rule additions from an empty snapshot` (tightened) — same file. The old regex is replaced by `/\`--label\` snapshot plus \`add\` minus \`remove\`, else \`add\` alone/i`. Green on HEAD.

## Item 4 discrimination proof

Throwaway node check (not committed) ran the new regex over the `workflow-labels-transition` block (before the `retired` fence) from `git show bd64af778:.bkit/instructions.md` and from HEAD: `bd64af778 false`, `HEAD true`. The old regex matched both because of "`labels: null`" plus "`--label` ... snapshot".

## Run (load average 10.6 at start, ran only the filtered cases)

`pnpm vitest run <the two files> -t ...`: 4 failed (items 1-4 above), 1 passed (item 5).

## `{LABEL_FLAGS}` definitions found (`--label=<name>`)

- bkit-build.md: 148 (Failure Path), 507 (phase start), 1387 (publish close / In review), 1428 (close), 1523
- bkit-debug.md: 109 (Failure Path), 312 (phase start), 770, 840 (CI trigger), 922 (close)
- bkit-design.md: 93 (Failure Path), 174 (phase start), 601 (close)
- bkit-plan.md: 93 (Failure Path), 185 (phase start), 505 (close)
- bkit-ship.md: 96 (Failure Path), 224 (phase start), 765 (merge)
- .bkit/instructions.md: 5914, 6183 (`{{which?}}` template), 11055, 11239, 11477

Other `Null → keep --label` lines: design 178, plan 189, build 511, debug 316, ship 228.
