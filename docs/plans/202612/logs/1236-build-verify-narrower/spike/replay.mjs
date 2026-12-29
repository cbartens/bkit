import { readFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const base = 'docs/plans/202612/logs/1169-cut-hardening-stops/';
for (const file of ['build-plan-verify-holistic-1-3.md', 'build-plan-verify-holistic-1-2.md', 'build-challenge-1.md', 'build-challenge-2.md', 'build-decision-1-1.md', 'build-plan-verify-6-1.md', 'status.jsonl']) {
  console.log(`${file}: ${existsSync(base + file) ? 'present' : 'missing'}`);
}
const report = readFileSync(base + 'build-plan-verify-holistic-1-3.md', 'utf8');
console.log(report.split('\n').slice(0, 5).join('\n'));
for (const sha of ['78e87a5fa', '5a530d0e3']) {
  const result = spawnSync('git', ['cat-file', '-t', sha], { encoding: 'utf8' });
  console.log(`${sha}: exit=${result.status} type=${result.stdout.trim()}`);
  if (result.stderr) console.log(result.stderr.trim());
}
const rows = readFileSync(base + 'status.jsonl', 'utf8').trim().split('\n').map(JSON.parse);
for (const row of rows.filter(row => row.type === 'step-done' && row.artifacts?.some(path => path.endsWith('build-plan-verify-holistic-1-3.md')))) {
  console.log(JSON.stringify({ step: row.step, parentSha: row.parentSha, verdict: row.verdict, failures: row.failures, artifacts: row.artifacts }));
}
console.log('Replay isolation, independent outcome checks and complete category coverage: not exercised');
