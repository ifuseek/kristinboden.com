// Builds the publishable site into _site/ for GitHub Pages (Tech Team STD-01).
// Files are copied byte for byte: no Jekyll, no Markdown conversion, so
// career.md, case-studies.md, llms.txt and resume.json reach AI agents exactly as written.
// Run: npm run build

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, '_site');

// Repository plumbing that is never published.
const EXCLUDE = new Set([
  '.git', '.github', '.gitignore', '.htmlvalidate.json', '.lycheeignore', '.nojekyll',
  '_site', 'node_modules', 'scripts', 'tests',
  'package.json', 'package-lock.json', 'README.md', 'CHANGELOG.md', 'CLAUDE.md', 'LICENSE',
]);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);

const published = [];
for (const name of fs.readdirSync(ROOT)) {
  if (EXCLUDE.has(name)) continue;
  const src = path.join(ROOT, name);
  if (!fs.statSync(src).isFile()) {
    throw new Error(`Unexpected folder "${name}": add it to the build or to EXCLUDE in scripts/build.js`);
  }
  fs.copyFileSync(src, path.join(OUT, name));
  published.push(name);
}

// Tells GitHub Pages not to run Jekyll on the artifact.
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

for (const required of ['index.html', 'llms.txt', 'resume.json', 'career.md', 'case-studies.md', 'CNAME']) {
  if (!published.includes(required)) throw new Error(`Build is missing ${required}`);
}

console.log(`Built _site/ with ${published.length} files:\n  ${published.sort().join('\n  ')}`);
