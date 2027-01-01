/**
 * Runs every `tests/*.test.ts` file through tsx and aggregates the results.
 *
 * Each test file prints its own PASS/FAIL lines and ends with a summary
 * sentence; a file is considered failed if it exits non-zero or its output
 * mentions a failing case.
 */
import { readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const testsDir = resolve(here, '..', 'tests');

const files = readdirSync(testsDir).filter((f) => f.endsWith('.test.ts')).sort();
const verbose = process.argv.includes('--verbose');

let failed = 0;

const run = (file) =>
  new Promise((done) => {
    execFile('npx', ['tsx', join(testsDir, file)], { encoding: 'utf8', maxBuffer: 1 << 26 }, (error, stdout, stderr) =>
      done({ file, ok: !error && !/failing case/.test(stdout), output: stdout, stderr }),
    );
  });

// A few at a time: each file boots its own Node, and four keep a laptop usable.
const results = [];
const queue = [...files];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let file = queue.shift(); file; file = queue.shift()) results.push(await run(file));
  }),
);

for (const { file, ok, output, stderr } of results.sort((a, b) => a.file.localeCompare(b.file))) {
  const summary = output.trim().split('\n').filter(Boolean).pop() ?? '(no output)';
  if (!ok) failed += 1;
  console.log(`${ok ? '✓' : '✗'} ${file.padEnd(24)} ${summary}`);
  if (verbose || !ok) {
    console.log(output.split('\n').map((l) => `    ${l}`).join('\n'));
    if (stderr && !ok) console.log(stderr);
  }
}

console.log(
  failed === 0
    ? `\n${files.length} test files passed.`
    : `\n${failed} of ${files.length} test files failed.`,
);
process.exit(failed === 0 ? 0 : 1);
