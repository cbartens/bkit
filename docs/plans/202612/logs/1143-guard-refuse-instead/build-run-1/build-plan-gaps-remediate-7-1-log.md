Verdict: PASS
Strategy: STANDARD
Fixed: 4

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 30 § Other parallel agents — "(each refused once)" replaced by "(guards may refuse)", which names no single tier (hard deny for a file holding another agent's change, nothing in a feature worktree for a branch switch); 38 words (`.bkit/instructions.md` entry text plus two retired lines, `.bkit/core/.agents/rules.md`)
DONE — Gap 2: TASK 30 § Production merge — now "A merge into the production branch (`main`) MUST go through a PR and the owner's explicit confirmation." (19 words), so the agent keeps its own duty to get confirmation even where no hook fires (`.bkit/instructions.md`, `.bkit/core/.agents/rules.md`)
DONE — Gap 3: TASK 31 providers.md line 350 — Claude off-allowlist `curl` / `wget` host check stated as a refused-once deny, edit check stays `additionalContext` advice; grep of the whole file found no other line calling an off-allowlist fetch or a shell `.env` read advisory (`.bkit/core/.bkit/providers.md`)
DONE — Gap 4: TASK 31 providers.md lines 289 and 541 — `ls` removed from the refused-once list; both lines now say `ls` / `stat` / `rm` / `mv` naming a key file pass, matching `NON_READING_HEADS` and the Cursor column (`.bkit/core/.bkit/providers.md`)
DONE — Checks: `wc -w` 38 and 19; `instructions.ts` report lists only the Other parallel agents prompt copies as drift (33 prompts; Production merge has no prompt copy), exit 1 as expected before sync; `bkit:text:ceiling check` ok — prompts 79590, workflows 56689. Not run by design: `instructions:sync`, mirror render.
