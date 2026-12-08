Question: UNPROVEN
From: summary
Pause step: 15
Plan: docs/plans/202612/1006-make-shell-hooks-plan.md

**Q1 — Task 4, shared settings templates contain no hand-written destructive or ask shell globs:** This planned test passes now, but the build never saw it fail before its code existed, so nothing shows it would catch the bug it guards against. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is recorded as accepted without a recorded failing run, with your reason.
B) Stop — the run stops and hands over; the next run resumes here.
Recommended: A) Accept — the test passes in the final gate, and the code it checks was changed in the same group.
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q2 — Task 4, generated Claude and OpenCode shell patterns match classifyShell and fail on table drift:** This planned test passes now, but the build never saw it fail before its code existed, so nothing shows it would catch the bug it guards against. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is recorded as accepted without a recorded failing run, with your reason.
B) Stop — the run stops and hands over; the next run resumes here.
Recommended: A) Accept — the test passes in the final gate, and the code it checks was changed in the same group.
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q3 — Task 4, permissions-parity:** This planned test passes now, but the build never saw it fail before its code existed, so nothing shows it would catch the bug it guards against. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is recorded as accepted without a recorded failing run, with your reason.
B) Stop — the run stops and hands over; the next run resumes here.
Recommended: A) Accept — the test passes in the final gate, and the code it checks was changed in the same group.
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q4 — Task 4, claude settings gate every bash class opencode gates (reverse-direction parity):** This planned test passes now, but the build never saw it fail before its code existed, so nothing shows it would catch the bug it guards against. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is recorded as accepted without a recorded failing run, with your reason.
B) Stop — the run stops and hands over; the next run resumes here.
Recommended: A) Accept — the test passes in the final gate, and the code it checks was changed in the same group.
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q5 — Task 5, prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules:** This planned test passes now, but the build never saw it fail before its code existed, so nothing shows it would catch the bug it guards against. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is recorded as accepted without a recorded failing run, with your reason.
B) Stop — the run stops and hands over; the next run resumes here.
Recommended: A) Accept — the test passes in the final gate, and the code it checks was changed in the same group.
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q6 — Task 5, prunes retired bkit-shipped permission.bash keys during reconcileOpencodeJson and keeps consumer keys:** This planned test passes now, but the build never saw it fail before its code existed, so nothing shows it would catch the bug it guards against. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is recorded as accepted without a recorded failing run, with your reason.
B) Stop — the run stops and hands over; the next run resumes here.
Recommended: A) Accept — the test passes in the final gate, and the code it checks was changed in the same group.
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q7 — Task 5, upgrades a v6.2.0 install by pruning retired shell settings rows and refreshing the Claude guardrails driver:** This planned test passes now, but the build never saw it fail before its code existed, so nothing shows it would catch the bug it guards against. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is recorded as accepted without a recorded failing run, with your reason.
B) Stop — the run stops and hands over; the next run resumes here.
Recommended: A) Accept — the test passes in the final gate, and the code it checks was changed in the same group.
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q8 — Task 6, every hook message has an entry and every entry is still emitted:** This planned test passes now, but the build never saw it fail before its code existed, so nothing shows it would catch the bug it guards against. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is recorded as accepted without a recorded failing run, with your reason.
B) Stop — the run stops and hands over; the next run resumes here.
Recommended: A) Accept — the test passes in the final gate, and the code it checks was changed in the same group.
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q9 — Task 6, shipped permission patterns and store groups match exactly:** This planned test passes now, but the build never saw it fail before its code existed, so nothing shows it would catch the bug it guards against. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is recorded as accepted without a recorded failing run, with your reason.
B) Stop — the run stops and hands over; the next run resumes here.
Recommended: A) Accept — the test passes in the final gate, and the code it checks was changed in the same group.
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q10 — Task 19, wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts:** This planned test's lines changed after its recorded failing run, without an approved takeover, so its recorded failure no longer covers the current test. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is recorded as accepted without a recorded failing run of its current form, with your reason.
B) Stop — the run stops and hands over; the next run resumes here.
Recommended: A) Accept — the test passes in the final gate, and its latest row (`env -a foo git push --force origin main`) was seen failing on all five hosts before its fix and passing after.
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q11 — Task 25, wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts:** Same test as Q10, reached through a second task: its lines changed after its recorded failing run, without an approved takeover. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is recorded as accepted without a recorded failing run of its current form, with your reason.
B) Stop — the run stops and hands over; the next run resumes here.
Recommended: A) Accept — same reason as Q10.
Default if unanswered: the run waits for you; taken as A when nobody can be asked
