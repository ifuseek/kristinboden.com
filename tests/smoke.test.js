// Live smoke test for https://kristinboden.com (Tech Team STD-01).
// Runs in CI right after each deploy, and weekly. Confirms that what people and
// AI agents fetch is up, current and served as the right kind of file.
// Run: npm run smoke   (optional: SITE_URL=https://ifuseek.github.io/kristinboden.com npm run smoke)

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const SITE = (process.env.SITE_URL || 'https://kristinboden.com').replace(/\/$/, '');
const ROOT = path.resolve(__dirname, '..');
const local = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

// GitHub Pages can take a minute to serve a new deploy, so retry before failing.
async function get(p, { tries = 6, waitMs = 10000 } = {}) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(SITE + p, { redirect: 'follow', headers: { 'cache-control': 'no-cache' } });
      const body = await res.text();
      if (res.ok) return { res, body };
      last = new Error(`${p} returned HTTP ${res.status}`);
    } catch (err) {
      last = err;
    }
    await new Promise((r) => setTimeout(r, waitMs));
  }
  throw last;
}

test('home page is up and is the current version', async () => {
  const { body } = await get('/');
  const title = local('index.html').match(/<title>([^<]+)<\/title>/i)[1];
  assert.ok(body.includes(title), `live home page title does not match the repo ("${title}")`);
});

for (const [p, firstLine] of [
  ['/career.md', local('career.md').split('\n')[0]],
  ['/case-studies.md', local('case-studies.md').split('\n')[0]],
  ['/llms.txt', local('llms.txt').split('\n')[0]],
]) {
  test(`${p} is served as raw text, matching the repo`, async () => {
    const { res, body } = await get(p);
    assert.doesNotMatch(res.headers.get('content-type') || '', /text\/html/, `${p} is being served as HTML`);
    assert.equal(body.split('\n')[0], firstLine, `${p} first line differs from the repo`);
  });
}

test('/resume.json is served as JSON and matches the repo version', async () => {
  const { res, body } = await get('/resume.json');
  assert.match(res.headers.get('content-type') || '', /json/, 'resume.json is not served as JSON');
  const live = JSON.parse(body);
  const repo = JSON.parse(local('resume.json'));
  assert.equal(live.meta?.lastModified, repo.meta?.lastModified, 'live resume.json is stale');
});

for (const page of fs.readdirSync(ROOT).filter((f) => f.endsWith('.html') && f !== 'index.html')) {
  test(`/${page} is up`, async () => {
    await get('/' + page);
  });
}
