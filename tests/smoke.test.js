// Live smoke test for https://kristinboden.com (Tech Team STD-01).
// Runs in CI right after each deploy, and weekly. Confirms that every published
// file is up, served as the right kind of file, and identical to the repo.
// Run: npm run smoke   (optional: SITE_URL=https://ifuseek.github.io/kristinboden.com npm run smoke)

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const SITE = (process.env.SITE_URL || 'https://kristinboden.com').replace(/\/$/, '');
const ROOT = path.resolve(__dirname, '..');
const local = (f) => fs.readFileSync(path.join(ROOT, f));

// GitHub Pages can take a minute or two to serve a new deploy, so retry until
// the live file matches (or the retries run out) before failing.
async function getMatching(p, matches, { tries = Number(process.env.SMOKE_TRIES || 8), waitMs = 15000 } = {}) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(`${SITE}${p}?cb=${Date.now()}`, { redirect: 'follow', headers: { 'cache-control': 'no-cache' } });
      const body = Buffer.from(await res.arrayBuffer());
      if (!res.ok) {
        last = new Error(`${p} returned HTTP ${res.status}`);
      } else {
        const problem = matches(res, body);
        if (!problem) return;
        last = new Error(`${p}: ${problem}`);
      }
    } catch (err) {
      last = err;
    }
    if (i < tries - 1) await new Promise((r) => setTimeout(r, waitMs));
  }
  throw last;
}

const sameBytes = (file) => (res, body) =>
  body.equals(local(file)) ? null : `live content differs from the repo (${body.length} bytes live, ${local(file).length} in repo)`;

const contentType = (res) => res.headers.get('content-type') || '';

test('home page is identical to the repo', async () => {
  await getMatching('/', sameBytes('index.html'));
});

for (const file of ['career.md', 'case-studies.md', 'llms.txt']) {
  test(`/${file} is served as raw text, identical to the repo`, async () => {
    await getMatching(`/${file}`, (res, body) => {
      if (/text\/html/.test(contentType(res))) return 'served as HTML, not raw text';
      return sameBytes(file)(res, body);
    });
  });
}

test('/resume.json is served as JSON with the same data as the repo', async () => {
  const repo = JSON.parse(local('resume.json'));
  await getMatching('/resume.json', (res, body) => {
    if (!/json/.test(contentType(res))) return `served as ${contentType(res)}, not JSON`;
    try {
      assert.deepStrictEqual(JSON.parse(body.toString('utf8')), repo);
      return null;
    } catch {
      return 'live data differs from the repo';
    }
  });
});

const published = fs.readdirSync(ROOT).filter((f) => /\.(html|png|jpe?g|webp|gif|svg)$/i.test(f) && f !== 'index.html');
for (const file of published) {
  test(`/${file} is up and identical to the repo`, async () => {
    await getMatching(`/${file}`, sameBytes(file));
  });
}
