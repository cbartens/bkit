## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

None.

### Assumed, not confirmed

- Q1 Draft acceptance scenario: A) Yes, the draft becomes the design's starting point (manager assumption) — step 3: The latest issue revision and field evidence identify Grok's configuration and distinguish it from the ignored Cursor file.

### Open

None.

### Draft Acceptance Scenario

> **DRAFT only:** not reviewed by a human; built from the issue and the defaults. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

As a release reviewer, I can see which changes work on all five hosts, which have verified limitations, and which leave users without expected behavior. As a Cursor CLI user, I get a warning when Grok’s configuration asks for approval.

#### Success Criteria

- All three existing release reviewers cover changes since the release base and issues in the release milestone across Claude Code, Codex, Cursor, OpenCode and Antigravity.
- An undocumented gap receives a `HIGH` finding. That finding alone does not put the release on hold.
- Each host has context reporting or a documented, verified limitation.
- The review catches unknown Cursor hook events and identifies Grok’s hook and agent compatibility limits.
- `bkit check` warns on Grok’s `[ui] permission_mode = "ask"` or its older `approval_mode` equivalent. Cursor’s obsolete `approvalMode` setting does not trigger this warning.

#### Key Edge Cases

The [field tests](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096) establish which file Grok reads. The [issue revision](https://github.com/cbartens/bkit/issues/1283#issuecomment-7902932745) specifies the warning. Exact approval to edit `host-permissions.ts` remains open.

The [existing install plan](../../1041-host-neutral-install-plan.md#L215) retains tracker installation work after [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282). That issue keeps tracker configuration consumer-owned. The design will track this dependency without duplicating the work or claiming it has shipped.

#### Process Sketch

- WHEN a change supports only some hosts → THEN the reviewer names each gap and its evidence.
- WHEN a verified host limit explains the difference → THEN the reviewer cites it.
- WHEN Cursor rejects an unknown event or Grok cannot run a hook → THEN the reviewer distinguishes the two causes.
- WHEN Grok’s user configuration requests approval → THEN the user sees an advisory and their settings stay unchanged.
