Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1006-make-shell-hooks-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 25 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 25 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts" — taken over from Task 19; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts", async () => {
       const prompted: Hosts = ALL("ask");
       const secretKey: Hosts = { ...ALL("ask"), codex: "deny", opencode: "deny" };
       const table: [string, Hosts][] = [
         ["env -iS 'git push --force origin main'", ALL("deny")],
         ["env -S'rm -rf /'", ALL("deny")],
         ["env --split-string='git push --force origin main'", ALL("deny")],
         ["env --unset FOO git push --force origin main", ALL("deny")],
         ["env - git reset --hard", prompted],
         ["timeout --signal KILL 30 git push --force origin main", ALL("deny")],
         ["sudo --user root git push --force origin main", ALL("deny")],
         ['eval -- "git push --force origin main"', ALL("deny")],
         ['eval -- "cat ~/.ssh/id_rsa"', secretKey],
  +      ["env --block-signal git push --force origin main", ALL("deny")],
  +      ["env --default-signal git push --force origin main", ALL("deny")],
  +      ["env --ignore-signal git push --force origin main", ALL("deny")],
  +      ["xargs --replace git push --force origin main", ALL("deny")],
  +      ["xargs --eof git push --force origin main", ALL("deny")],
  +      ["xargs --max-lines git push --force origin main", ALL("deny")],
       ];
       for (const [command, expected] of table) {
         expect({ command, verdicts: await verdictByHost(command) }).toEqual({
           command,
           verdicts: expected,
         });
       }
     });
  ```

