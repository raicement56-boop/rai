// One-off helper: copies every picture the site uses from the old WordPress site into
// public/images, keeping the same year/month folders, so the site no longer depends on
// the old domain.
//
// Run it once, while the old site is still online, giving that site's address:
//
//   npm run images -- https://address-of-the-old-site
//
// The address is typed in on purpose, so no old domain is written into the project.

import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const origin = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^https?:\/\/[^/]+/.test(origin)) {
  console.error('Give the address of the old site, for example:\n  npm run images -- https://address-of-the-old-site');
  process.exit(1);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = await readFile(path.join(root, 'lib', 'images.js'), 'utf8');
const files = [...new Set([...source.matchAll(/\bu\('([^']+)'\)/g)].map((match) => match[1]))];

let copied = 0;
let skipped = 0;
const failed = [];

for (const file of files) {
  const target = path.join(root, 'public', 'images', file);
  const exists = await stat(target).then(() => true, () => false);
  if (exists) {
    skipped += 1;
    continue;
  }

  try {
    const response = await fetch(`${origin}/wp-content/uploads/${file}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, Buffer.from(await response.arrayBuffer()));
    copied += 1;
    console.log(`copied  ${file}`);
  } catch (error) {
    failed.push(`${file} (${error.message})`);
  }
}

console.log(`\n${files.length} pictures listed: ${copied} copied, ${skipped} already there, ${failed.length} failed.`);
if (failed.length) {
  console.log(`Could not get:\n  ${failed.join('\n  ')}`);
  process.exitCode = 1;
}
