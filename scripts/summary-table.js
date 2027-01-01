// Reads the TAP report written by `npm run test:ci` and appends a Markdown
// table to the job summary ($GITHUB_STEP_SUMMARY). Outside Actions it prints
// the table to the terminal instead.
const fs = require('node:fs');

const tapFile = process.argv[2] || 'reports/tap.txt';
const tap = fs.readFileSync(tapFile, 'utf8');

function count(label) {
  const match = tap.match(new RegExp(`^# ${label} (\\d+)`, 'm'));
  return match ? Number(match[1]) : 0;
}
const coverage = tap.match(/^# all files\s*\|\s*([\d.]+)/m);

const rows = [
  '### Test results',
  '',
  '| Tests | Passed | Failed | Skipped | Line coverage |',
  '| ---: | ---: | ---: | ---: | ---: |',
  `| ${count('tests')} | ${count('pass')} | ${count('fail')} | ${count('skipped')} | ${coverage ? coverage[1] + ' %' : 'n/a'} |`,
  '',
];
if (process.env.COVERAGE_URL) {
  rows.push(`Coverage report: [download the coverage artifact](${process.env.COVERAGE_URL})`, '');
}
const markdown = rows.join('\n') + '\n';

if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown);
} else {
  process.stdout.write(markdown);
}
if (count('fail') > 0) process.exitCode = 1;
