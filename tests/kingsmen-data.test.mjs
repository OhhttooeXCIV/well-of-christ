import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../src/kingsmen/study-data.json',import.meta.url),'utf8'));
test('source archive retains 23 themes and 184 reference entries',()=>{assert.equal(d.themes.length,23);assert.equal(d.scriptures.length,184)});
test('public data contains only explicitly allowed fields',()=>{const check=(rows,keys)=>rows.forEach(r=>assert.deepEqual(Object.keys(r).sort(),keys.slice().sort()));check(d.themes,['id','title','inferred','start','end','mainScripture','scriptureIds','books','motifs']);check(d.scriptures,['id','ref','book','testament','dayShort','date','themeId']);check(d.edges,['id','source','target','sharedVerses','sharedBooks','sharedMotifs'])});
test('references and edges resolve',()=>{const themes=new Set(d.themes.map(t=>t.id)),refs=new Set(d.scriptures.map(s=>s.id));assert.equal(themes.size,d.themes.length);assert.equal(refs.size,d.scriptures.length);for(const s of d.scriptures)assert.ok(themes.has(s.themeId));for(const t of d.themes)for(const id of t.scriptureIds)assert.ok(refs.has(id));for(const e of d.edges){assert.ok(themes.has(e.source)&&themes.has(e.target));assert.ok(e.sharedVerses.length||e.sharedBooks.length||e.sharedMotifs.length)}});
