import { readFileSync } from 'node:fs';
const lines = readFileSync('docs/observability.md', 'utf8').split('\n');
for (const [index, line] of lines.entries()) {
  if (line.includes('Claude logs subagent')) {
    const start = line.indexOf('Claude logs subagent');
    const end = line.indexOf('. Per agent:', start);
    console.log(`docs/observability.md:${index + 1}: ${line.slice(start, end + 1)}`);
  }
}
console.log('Exact host usage reconciliation: not exercised; host sessions and paid trial excluded');
