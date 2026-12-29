# Build error — Step 2 Worktree Setup, sub-step 2

`bkit worktrees setup --detect` exited 3 (rebase conflict onto local `dev` `d9257a726`). The rebase block `bkit branches rebase` then exited 3:

- outcome: refused
- refused: `.bkit/instructions.md`
- reason: not an append-only ledger, a recognised lockfile, a generated register, a doc embedding one, the install record or a plan file of this feature's own branch
- aborted: true (branch restored to `dfe930a0c`)

Auto-resolved before the refusal: `.bkit/version` (record), `DETAILS.md` (embed), `docs/capabilities.md` (register).

Branch side commits touching `.bkit/instructions.md`: `415836003`, `d66e69f4d`, `4fd706939`. `dev` side: `9324981b4`, `b5a6d778a`, `3ff2092bc`, `abf000cb2`.
