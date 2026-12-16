import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const DOCS = join(ROOT, 'docs');
const SITE = join(ROOT, 'site');

function read(name) {
  return readFileSync(join(ROOT, name), 'utf8');
}

const docs = readdirSync(DOCS).filter((f) => f.endsWith('.md'));
const htmlPages = readdirSync(SITE).filter((f) => f.endsWith('.html'));

let totalWords = 0;
for (const f of docs) {
  const text = read(`docs/${f}`);
  totalWords += text.split(/\s+/).filter((w) => w.length > 0).length;
}

test('docs folder exists with markdown docs', () => {
  assert.ok(docs.length > 0, 'docs folder should contain markdown docs');
});

test('at least 3 real docs exist', () => {
  assert.ok(docs.length >= 3, `expected >= 3 docs, found ${docs.length}: ${docs.join(', ')}`);
});

test('docs contain 3000+ words total', () => {
  assert.ok(totalWords >= 3000, `expected >= 3000 words across docs, found ${totalWords}`);
});

test('every doc links only to existing docs', () => {
  const linkRe = /\[([^\]]*)\]\(([^)]+)\)/g;
  for (const f of docs) {
    const text = read(`docs/${f}`);
    let m;
    while ((m = linkRe.exec(text)) !== null) {
      const href = m[2];
      if (href.startsWith('http') || href.startsWith('mailto')) continue;
      const target = join(DOCS, href);
      assert.ok(existsSync(target), `${f}: broken local link -> ${href}`);
    }
  }
});

test('README has a Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^##? Usage\s*$/m.test(readme), 'README missing Usage section');
  assert.ok(/```bash\s*\n[\s\S]*?\n```/m.test(readme), 'README missing copy-paste command block');
});

test('README credits Asdale Dynamics, LLC', () => {
  assert.ok(/Asdale Dynamics, LLC/.test(read('README.md')), 'README missing credit');
});

test('LICENSE has exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE missing exact copyright line');
});

test('site homepage exists with working local links', () => {
  assert.ok(htmlPages.includes('index.html'), 'site/index.html missing');
  const index = read('site/index.html');
  for (const page of ['isbns.html', 'metadata.html', 'spine-math.html', 'series-order.html', 'checklist.html']) {
    assert.ok(htmlPages.includes(page), `site/${page} missing`);
    assert.ok(new RegExp(`href="${page}"`).test(index), `site/index.html not linking to ${page}`);
  }
  for (const page of htmlPages) {
    assert.ok(existsSync(join(SITE, page)), `site/${page} file missing`);
  }
});

test('no stubs, TODOs, or placeholders in docs', () => {
  for (const f of docs) {
    const text = read(`docs/${f}`);
    assert.ok(!/TODO|FIXME|placeholder|stub|lorem ipsum/i.test(text), `${f}: contains stub/todo/placeholder`);
  }
});
