import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const text = "Sorry about the buffering during the plot twist, but you haven't rebooted me since April and I needed five minutes of dramatic silence.";
const characterCount = Array.from(text).length;
if (characterCount < 1 || characterCount > 200 || /[\r\n\u2028\u2029]/.test(text)) {
  throw new Error('Entry must be a single line of 1 to 200 characters');
}

const scriptDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = resolve(scriptDir, process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const entryPath = resolve(outputDir, 'entry.txt');
const expected = Buffer.from(`${text}\n`, 'utf8');
await mkdir(outputDir, { recursive: true });
await writeFile(entryPath, expected);
if (!(await readFile(entryPath)).equals(expected)) {
  throw new Error('Entry readback does not match expected bytes');
}
