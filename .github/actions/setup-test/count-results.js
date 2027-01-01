// Part of the setup-test composite action.
// Reads a TAP report from `node --test`, writes the counts to a JSON file
// and sets the step outputs test-count and results-file.
const fs = require('node:fs');

const [tapFile = 'reports/tap.txt', jsonFile = 'test-results.json'] = process.argv.slice(2);
const tap = fs.readFileSync(tapFile, 'utf8');

function count(label) {
  const match = tap.match(new RegExp(`^# ${label} (\\d+)`, 'm'));
  return match ? Number(match[1]) : 0;
}

const results = { passed: count('pass'), failed: count('fail'), skipped: count('skipped') };
fs.writeFileSync(jsonFile, JSON.stringify(results, null, 2) + '\n');
console.log(`Wrote ${jsonFile}:`, results);

const lines = `test-count=${count('tests')}\nresults-file=${jsonFile}\n`;
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, lines);
else process.stdout.write(lines);
