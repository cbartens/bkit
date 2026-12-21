# Open Review Findings (design-review, round 1)

## Open Findings

- **D1-1** [CRITICAL] `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md:142` — Remove the redundant utility authoring approval. The draft treats the three internal release agents as prohibited mirrors and offers a new renderer as the alternative, but the catalog explicitly identifies them as hand-authored producer files; use that existing authoring path and remove this stop from Risks & Open Questions while keeping sensitive-checker approval separate.
  - **Status:** open
- **D1-2** [CRITICAL] `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md:98` — Specify a file-setting advisory and resolve documented key precedence. The draft promises an effective Grok mode from one fixed user file and leaves competing keys unresolved, although current official docs establish `permission_mode` precedence and describe other configuration locations; state exactly what the inspected file proves, adopt the documented precedence for the supported target, and avoid claiming the live session's effective mode from that file alone.
  - **Status:** open
- **D1-3** [CRITICAL] `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md:98` — Name the TOML validity and uncertainty interface before implementation. The draft relies on an unspecified compatible reader and existing diagnostic conventions, but the available parser extracts MCP fields permissively and the current checker silently skips read/parse failures; select the parsing approach and define how invalid/unreadable input reaches the caller without an ask-mode finding or an implicit clean result.
  - **Status:** open
- **D1-4** [OPTIONAL] `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md:100` — Name every fixture-isolation caller in the verification scope. A new Grok user-path override should be disabled or pointed into scratch storage wherever the existing suite enumerates overrides, so checker tests cannot start reading the developer's real Grok configuration.
  - **Status:** open
- **D1-5** [OPTIONAL] `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md:98` — Specify how an unknown Grok mode is reported. Define a bounded diagnostic with the existing owning `[Context]` prefix, a stable reason such as read/parse/type/conflict, one countable unknown result per configuration, and a safe manual-check or rerun action.
  - **Status:** open
- **D1-6** [OPTIONAL] `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md:98` — Bound the new configuration read and parse work. Specify an input-size limit and a non-blocking skipped/unknown outcome with a concise recovery message, so a large accidental file cannot monopolize the check process.
  - **Status:** open
