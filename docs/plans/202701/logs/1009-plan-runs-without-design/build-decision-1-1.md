Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202701/1009-plan-runs-without-design-plan.md

**Q1 — Plan review:** Is the plan right, and may the build start? It makes a plan run find its design in Git when the file is not in the checkout: on `origin/dev`, or on `dev` when there is no `origin/dev`. It also makes the start of a plan run print one line when there is no design. No protected file is edited and no workflow text changes. Check two points first. (1) The new line comes from `bkit workflows start`, in its `advisories` output, which Step 1 of `bkit-plan.md` already shows. (2) Step 2 of a plan run reads the design from the plan's own checkout. A new plan branch starts from `origin/dev`, so it holds the file. A plan branch that already exists and is older than the design does not hold it: there Step 2 stops with exit 13 and names the missing file, where today the plan is written without the design.
A) Accept — the plan is approved as written, and the build starts
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 4 (goal: Quality code out): a plan is then written from its design, or says that it has none
Default if unanswered: the run waits for you; taken as A when nobody can be asked
