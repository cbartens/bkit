# Build Skills Installed

## Technologies Identified

- **Node.js (ESM, `node:crypto`, `node:fs`, `node:path`)** — CLI engine commands, SHA-256 / Git blob hashing, and path containment in `open-decision.ts` and `decisions.ts`.
- **TypeScript** — Engine modules (`settings.ts`, `ledgers/status.ts`, `open-decision.ts`, `decisions.ts`, `summary.ts`) compiled via `tsc` to `dist/`.
- **Vitest** — Unit (`*.test.ts`), integration (`*.integration.test.ts`), and render snapshot (`bkit-build.none.txt`) testing.
- **Git** — Worktree root resolution (`git rev-parse --show-toplevel`) and Git blob SHA-1 comparison.
- **JSON Lines (JSONL)** — Append-only `status.jsonl` (`decision-answer`, `decision-counts`, `test-proof`) and `docs/decisions.jsonl` records.
- **Markdown & Vale prose linting** — Workflow, catalog, instruction store, and documentation updates (`bkit-build.md`, `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`, `docs/observability.md`) checked via `pnpm bkit:lint:prose`.

## Already Installed

- `.agents/skills/node/` (Node.js)
- `.agents/skills/typescript-advanced-types/` (TypeScript)
- `.agents/skills/vitest/` (Vitest)
- `.agents/skills/test-driven-development/` (TDD / `TEST FIRST`)
- `.agents/skills/verification-before-completion/` (Verification gates)
- `.agents/skills/setup/` (Vale setup)

## Newly Installed

None.

## Skills by Group

- Group 1: `.agents/skills/node/SKILL.md`, `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

- **Markdown:** `npx skills find markdown` returned only platform- or conversion-specific skills (`larksuite/cli@lark-markdown`, `obsidianmd/obsidian-skills@obsidian-markdown`, `firecrawl/anydoc@convert-documents-to-markdown`, `github/awesome-copilot@markdown-to-html`); skipped because none apply to bkit's Markdown workflow and documentation authoring rules (`.bkit/authoring.md`).
- **JSONL:** `npx skills find jsonl` returned no official or qualifying (`>= 1000` installs and `>= 100` stars) JSONL skill (only unrelated skills or low-install personal repos such as `finom/vovk@jsonlines` at 15 installs).
- **Vale:** `npx skills find vale` returned `vale-cli/agent-tools@fix` (24 installs); skipped because Vale is already configured with `.agents/skills/setup/`, `.vale.ini`, and repo-owned `.bkit/authoring.md` prose rules, and this feature only runs the existing `pnpm bkit:lint:prose` gate.
