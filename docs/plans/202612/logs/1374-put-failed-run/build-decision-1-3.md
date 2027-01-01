Question: VERIFY_GAPS
From: holistic
Pause step: 10
Plan: docs/plans/202612/1374-put-failed-run-plan.md
Holistic attempt: 7

**Q1 — Task 17:** How should two of bkit's Git calls answer in a folder that is its own Git folder? `dev` changed one of them while this build ran. The first call lists the files Git tracks, before bkit loads `.bkit/.env` (`launch.ts`). The second asks whether Git ignores the cloud keys file (`cloud-env.ts`). With the setting that TASK 17 adds, Git gives no answer in such a folder. Both calls take no answer for "nothing tracked" or "ignored", so they would do more than `dev` does. Two narrower settings, `core.fsmonitor=false` and `GIT_NO_LAZY_FETCH=1`, leave Git's answers as they are on `dev`.
A) Two settings — both calls use the two narrower settings instead of TASK 17's setting, as one small task with a new test for the keys file that fails first; the other callers are checked, then the whole-build check and gate and the test run are repeated
B) As on dev — `launch.ts` stays as `dev` has it and TASK 17's setting is taken out of `cloud-env.ts`; nothing does more than on `dev`, but both calls stay outside TASK 17; the same checks and repeats follow
Recommended: A) Two settings — step 2: both calls keep the answers of `dev` and stay covered by TASK 17's purpose, which B gives up
Default if unanswered: the run waits for you; taken as A when nobody can be asked
