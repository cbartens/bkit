Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A stale installed copy of the boundary or doc wording passes the installed-copies test, because 12 rendered workflow copies are never read and two of the old doc phrases are never searched
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/repo/agent-wording.test.ts:173`
  - **DONE WHEN:** `installedSources()` also reads `.agents/skills/` and `.cursor/commands/`, which hold 12 of the 41 rendered copies of the **Failure boundary** sentence (`.agents/skills/bkit-*/SKILL.md`, `.cursor/commands/bkit-*.md`); the installed-copies test's pattern list, kept as one named constant, also refuses `\bfabricat\w*` and `\btamper\w*` (with the `tamper caveat` exemption mapped to `.bkit/workflows.md`), since it already reads `.bkit/jsonl.md` and `.bkit/workflows.md` but searches neither old phrase there; the `docs/testing.md` § Key test files row names exactly the folders the test reads. Today a skipped `bkit upgrade` that leaves "bypassing gates" in `.agents/skills/bkit-build/SKILL.md`, or "fabricated" in `.bkit/jsonl.md`, keeps `installed copies in this checkout carry none of the swept phrases` green; only `bkit check` drift would catch it.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `installed copies scan reads every installed carrier of a swept sentence` fails on `.agents/skills/bkit-build/SKILL.md` and `.cursor/commands/bkit-build.md` (each holding `**Failure boundary:**`) being absent from the `rel` list of `installedSources()`
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `installed copies patterns flag every old doc phrase of the sweep` fails on the installed-copies pattern list giving no hit for the negative-control lines "A fabricated past `ts` looks the same as a real one" and "missing or tampered captures"

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A renamed or moved source folder turns every wording ban green while it reads no file, because the scan helpers return an empty list for a missing path
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/repo/agent-wording.test.ts:45`
  - **DONE WHEN:** a missing scan folder or file fails the test instead of shrinking the scan set: `mdIn` (`:45`) and `filesUnder` (`:117`) throw, naming the path, when their folder is absent; `markdownSources` stops skipping a missing `.bkit/core/AGENTS.md` (`:63`, `:70`); `hookAndEngineSources` stops dropping a missing `HOOK_SOURCES` entry (`:139`). Today a move of `.bkit/core/prompts` or `.bkit/core/docs/templates`, or a rename in `HOOK_SOURCES`, leaves every `findHits(...)` call with nothing to read and `expect(hits).toEqual([])` passes, the green no-op `docs/testing.md` § Deploy-reachability and § @live (golden) "Honest skip vs hollow" warn against; the style model `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts:441` asserts its scan set is non-empty.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `a missing scan folder fails the scan instead of reading nothing` fails on `mdIn(".bkit/core/no-such-folder")` and `filesUnder(".bkit/core/no-such-folder", [".ts"], NOT_SOURCE)` each returning `[]` instead of throwing

<!-- bkit:task 2 end -->
