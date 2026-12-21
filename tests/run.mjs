import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const DATA = JSON.parse(html.match(/<script id="agent-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
assert.equal(DATA.repo, 'ara2699');
assert.equal(DATA.entries.length, 99, 'catalogues 99 agents');
assert.equal(DATA.entries[0].repo, 'ara2600');
assert.equal(DATA.entries[98].repo, 'ara2698');
for (const lang of ['en','pt','es']) {
  assert(DATA.hub.name[lang] && DATA.labels[lang].search, 'hub i18n ' + lang);
  for (const e of DATA.entries) assert(e.theme[lang] && e.role[lang], 'entry i18n ' + lang);
}
assert(html.includes('name="viewport"') && html.includes('data-tool="hub-catalog"'));
assert(html.includes('localStorage') && html.includes('DATA.repo+":"'));
assert(!/\bLia\b/.test(html));
for (const f of ['README.md','README.pt-BR.md','README.es.md','CHANGELOG.md','LICENSE','docs/banner.svg'])
  assert(existsSync(new URL('../' + f, import.meta.url)), f);
console.log('OK ara2699: 99-entry trilingual catalogue checks passed');
