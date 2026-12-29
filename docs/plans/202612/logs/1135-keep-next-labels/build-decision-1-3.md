Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1135-keep-next-labels-plan.md

**Q1 — Task 13 [`.bkit/core/workflows/bkit-build.md:113`]:** When both label reads fail (the engine's read and the one tracker-tool read) and the run never got a usable label list at its start, what should the fallback write? Today the start step stores the failed read's empty result as the label list, so a later failure has nothing to pass. The fallback then writes only the labels to add (`bkit:failed`, maybe `next:debug`), and because the tracker tools replace every label, the issue loses its phase, type, `bkit:auto` and any other labels. Option (a): skip the label write in that case and still update state and board, so `bkit:failed` may not land on an issue that truly has no labels. Option (b): keep writing the added labels on their own, which wipes every other label whenever the list was only unknown. Under either option the start step keeps the passed-in label list when the read prints none, so later failures still have it. This changes your earlier label-read decision, so an agent cannot choose.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — choosing (a) or (b) amends the owner's `label-read-failure-applies-rule-delta` decision, so only the owner can choose
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-10), relayed by the manager as Q1 = B with direction (b):
> write only the labels the rules add, which wipes all the others
