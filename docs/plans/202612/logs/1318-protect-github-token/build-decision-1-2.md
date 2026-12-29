Question: VERIFY_GAPS
From: holistic
Pause step: 10
Plan: docs/plans/202612/1318-protect-github-token-plan.md
Holistic attempt: 1


Manager of run #1147 (2026-12-29): rerun the gate with a corrected machine setting. No failure is accepted and no test changes.

- Cause: this cloud machine runs as uid 0, and root ignores file permissions, so a test that locks a file or folder cannot see the lock.
- Wrapper: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. In a scratch folder, reading a mode-000 file and writing in a mode-555 folder both fail with "Permission denied" under it.
- One failing file alone: `.bkit/core/engine/commands/lib.test.ts` passes 87 of 87 under the wrapper; it had 1 failure without it.
- The 15 failing tests are listed in `build-holistic-gate-1-1.md` at commit `377921ca2`; the rerun replaced that file.
