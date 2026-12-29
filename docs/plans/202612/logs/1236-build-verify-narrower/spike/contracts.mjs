import { readFileSync } from 'node:fs';
const file = '.bkit/core/workflows/bkit-build.md';
const lines = readFileSync(file, 'utf8').split('\n');
const start = lines.findIndex(line => /^## .*Step 10\b/.test(line));
const end = lines.findIndex((line, index) => index > start && /^## .*Step 11\b/.test(line));
if (start < 0 || end <= start) throw new Error('Step boundaries not found');
console.log(`Step 10 lines: ${start + 1}-${end}`);
for (let i = start; i < end; i++) {
  if (lines[i].includes('@bkit-build-plan-verify') || lines[i].includes('gate') && lines[i].includes('run') || lines[i].includes('Groups Verified')) console.log(`${file}:${i + 1}: ${lines[i]}`);
}
console.log('Retained-coverage validation across resume, plan changes, rounds and host renders: not exercised');
