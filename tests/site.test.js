// kristinboden.com site tests (Tech Team STD-01, section 5).
// Run: npm test. No network needed; these check the files in this repo.
// The live site is checked separately after each deploy (tests/smoke.test.js).

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const ROOT = path.resolve(__dirname, '..');
const DOMAIN = 'kristinboden.com';
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const exists = (f) => fs.existsSync(path.join(ROOT, f));

// Files that recruiters and AI agents rely on. Removing one is a breaking change.
const REQUIRED = ['index.html', 'llms.txt', 'resume.json', 'career.md', 'case-studies.md', 'CNAME'];
const HTML_PAGES = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html'));
const TEXT_DOCS = ['llms.txt', 'career.md', 'case-studies.md'];

// Turn a link into a repo file path, or null if it points off-site.
function localTarget(link, fromFile) {
  let url = link.trim();
  if (/^(mailto:|tel:|#|data:|javascript:)/i.test(url)) return null;
  const abs = url.match(/^https?:\/\/(?:www\.)?([^/]+)(\/[^?#]*)?/i);
  if (abs) {
    if (abs[1].toLowerCase() !== DOMAIN) return null;
    url = abs[2] || '/';
  } else if (/^[a-z]+:/i.test(url)) {
    return null;
  }
  url = url.split(/[?#]/)[0];
  if (url === '' ) return fromFile;
  let p = url.startsWith('/') ? url.slice(1) : path.join(path.dirname(fromFile), url);
  if (p === '' || p.endsWith('/')) p = path.join(p, 'index.html');
  return decodeURIComponent(p);
}

function htmlLinks(file) {
  const html = read(file);
  const attrs = [...html.matchAll(/\b(?:href|src)\s*=\s*"([^"]+)"/gi)].map((m) => m[1]);
  // Self-referencing URLs in meta tags and structured data (og:image, canonical, JSON-LD).
  const selfRefs = [...html.matchAll(/https?:\/\/(?:www\.)?kristinboden\.com\/[^\s"'<>)]*/gi)].map((m) => m[0]);
  return [...attrs, ...selfRefs];
}

function textLinks(file) {
  const re = new RegExp(`https?://(?:www\\.)?${DOMAIN.replace('.', '\\.')}(/[^\\s)\\]>"'*,]*)?`, 'gi');
  return [...read(file).matchAll(re)].map((m) => m[0].replace(/[.;:]+$/, ''));
}

test('required files are present', () => {
  for (const f of REQUIRED) assert.ok(exists(f), `missing required file: ${f}`);
});

test('CNAME points at the custom domain', () => {
  assert.equal(read('CNAME').trim(), DOMAIN);
});

test('resume.json is valid JSON Resume (schema v1)', () => {
  const resume = JSON.parse(read('resume.json'));
  const schema = require('@jsonresume/schema/schema.json');
  const ajv = new Ajv({ allErrors: true, strict: false });
  addFormats(ajv);
  const validate = ajv.compile(schema);
  const ok = validate(resume);
  assert.ok(ok, 'schema errors:\n' + JSON.stringify(validate.errors, null, 2));
});

test('resume.json identity and canonical links are correct', () => {
  const r = JSON.parse(read('resume.json'));
  assert.equal(r.basics?.name, 'Kristin Boden');
  assert.equal(r.basics?.url, `https://${DOMAIN}`);
  assert.equal(r.meta?.canonical, `https://${DOMAIN}/resume.json`);
  assert.match(r.meta?.lastModified ?? '', /^\d{4}-\d{2}-\d{2}$/, 'meta.lastModified must be YYYY-MM-DD');
});

test('every page has a title, meta description and lang', () => {
  for (const f of HTML_PAGES) {
    const html = read(f);
    assert.match(html, /<html[^>]*\blang="[a-z-]+"/i, `${f}: <html lang> missing`);
    assert.match(html, /<title>[^<]+<\/title>/i, `${f}: <title> missing`);
    assert.match(html, /<meta\s+name="description"\s+content="[^"]+"/i, `${f}: meta description missing`);
  }
});

test('career story keeps its chapter anchors and stays linked', () => {
  // LinkedIn posts and cover letters link to these sections, so renaming one breaks them.
  const html = read('career-story.html');
  for (const id of ['lewis-clark', 'nwrel', 'nike', 'portland-state', 'ai-today']) {
    assert.ok(html.includes(`id="${id}"`), `career-story.html: missing section #${id}`);
    assert.ok(html.includes(`href="#${id}"`), `career-story.html: chapter menu does not link to #${id}`);
  }
  for (const f of ['index.html', 'llms.txt', 'career.md']) {
    assert.ok(read(f).includes('career-story.html'), `${f}: does not link to the career story`);
  }
});

test('internal links in HTML pages resolve to files in the site', () => {
  const broken = [];
  for (const f of HTML_PAGES) {
    for (const link of htmlLinks(f)) {
      const target = localTarget(link, f);
      if (target && !exists(target)) broken.push(`${f} -> ${link}`);
    }
  }
  assert.deepEqual(broken, [], 'broken internal links:\n' + broken.join('\n'));
});

test('kristinboden.com links in llms.txt and markdown docs resolve', () => {
  const broken = [];
  for (const f of TEXT_DOCS) {
    for (const link of textLinks(f)) {
      const target = localTarget(link, f);
      if (target && !exists(target)) broken.push(`${f} -> ${link}`);
    }
  }
  assert.deepEqual(broken, [], 'broken self-references:\n' + broken.join('\n'));
});

test('llms.txt follows the llms.txt convention (H1 title, summary blockquote)', () => {
  const txt = read('llms.txt');
  assert.match(txt, /^# .+/m, 'llms.txt needs an H1 title line');
  assert.match(txt, /^> .+/m, 'llms.txt needs a "> " summary line');
});

test('no oversized files (keeps the site fast for people and agents)', () => {
  const limit = 2 * 1024 * 1024;
  for (const f of fs.readdirSync(ROOT)) {
    const s = fs.statSync(path.join(ROOT, f));
    if (s.isFile()) assert.ok(s.size <= limit, `${f} is ${s.size} bytes (limit 2 MB)`);
  }
});
