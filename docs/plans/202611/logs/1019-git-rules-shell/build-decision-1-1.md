Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202611/1019-git-rules-shell-plan.md
Group: 2
Verify attempt: 1

**Q1 — Task 2:** On Claude Code and OpenCode, a push, reset or stash written after a git option such as `-C ../x` now asks, as planned. The same rows also ask when such a command's message or search text only contains one of those words, as in `git -C ../x commit -m "docs: push the button"` or `git -C ../x log --grep stash`. The plan says message text must never ask. A permission pattern cannot tell the command word apart from message text, so the build cannot meet both lines. A plain `git commit -m "docs: push it"` with no git option still runs without asking. No workflow or prompt runs `git -C`, so only an agent's own one-off commands hit the extra ask. The rows are `Bash(git -* push *)`, `Bash(git -* reset *)` and `Bash(git -* stash *)` in `.bkit/shared/.claude/settings.json`, and `git -* push*`, `git -* reset*` and `git -* stash*` in `.bkit/shared/.opencode/opencode.json`. Which way should the build go?
A) Accept — keep the rows: after a git option, a message holding push, reset or stash asks too. The item is recorded as accepted and the build moves on.
B) Fix now — one more fix round runs before the build moves on, to your direction: drop the git-option rows, so `git -C x push` no longer asks on Claude and OpenCode, or move that check into a hook on those two hosts, which the plan rules out today.
C) Stop — the run stops and hands over; the next run resumes here.
Recommended: none — the plan's edge case and its git-option coverage contradict each other on these two hosts, and only the owner can say which one gives way.
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-11-20):
> Build 1019, decision pause 1, Q1: answer A, Accept. This is the orchestrator's answer under the owner's away rule (smallest safe assumption), not the owner's own words; record it as assumed, and I list it for the owner in the wave report.
> Why A: the owner's decision row says the guard asks on every reset, every stash and every plain push "on every host". `git -C ../x push` is a push, so dropping the git-option rows would break that decision on Claude Code and OpenCode. The line "never matching a word inside a commit message" is a plan edge case, not an owner answer, so it gives way, and only for a command that carries a git option before its subcommand. A hook on those two hosts stays ruled out by the plan.
