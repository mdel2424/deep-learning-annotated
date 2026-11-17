const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const chapters=require('../chapters.cjs');
const coverage=require('../content/source-coverage.json');
const bibliography=require('../content/original-bibliography.json');
const html=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8');
const portable=fs.readFileSync(path.join(__dirname,'../deep-learning-history.html'),'utf8');

test('every original main section and substantive subheading has a rendered coverage target',()=>{
 const expected=['abstract','intro','chainrule','firstnn','rnn','learningRNN','mlp','1stdl','2nddl','backprop','cnn','graph','gan','subgoal','transformer','unsupdl','distill','vanish','lstm','text','highway','core','rl','hardware','theory','future','ack','references'];
 assert.deepEqual(coverage.sections.map(s=>s.anchor).sort(),expected.sort());
 const sections=chapters.flatMap(c=>c.sections);
 for(const record of coverage.sections){
  assert.ok(record.targets.length,`no coverage target for ${record.anchor}`);
  assert.ok(record.ideas.length,`no editorial inventory for ${record.anchor}`);
  for(const id of record.targets){
   assert.ok(html.includes(`id="${id}"`),`missing rendered target: ${id}`);
   assert.ok(portable.includes(`id="${id}"`),`missing portable target: ${id}`);
   if(record.anchor!=='references'){
    const section=sections.find(s=>s.id===id);
    assert.ok(section?.sourceAnchors.includes(record.anchor),`source mapping mismatch: ${id}`);
   }
  }
 }
 for(const chapter of chapters.filter(c=>!c.extension)){
  for(const section of chapter.sections){
   assert.ok(section.sourceAnchors.length || section.researchedUpdate,`uncited historical subsection: ${section.heading}`);
   assert.ok(section.text.length,`empty historical subsection: ${section.heading}`);
   for(const anchor of section.sourceAnchors){
    assert.ok(coverage.sections.some(s=>s.anchor===anchor),`unknown source section: ${anchor}`);
    assert.ok(html.includes(`href="${coverage.source}#${anchor}"`));
   }
  }
 }
 assert.ok(chapters.flatMap(c=>c.sections).filter(s=>s.researchedUpdate).length>=20,'researched updates extend the historical threads');
});

test('the complete annotated bibliography is preserved in both editions with safe unique IDs',()=>{
 assert.equal(bibliography.entries.length,705);
 const ids=bibliography.entries.map(e=>e.id);
 assert.equal(new Set(ids).size,ids.length);
 assert.equal(coverage.sourceSHA256,bibliography.sha256);
 for(const entry of bibliography.entries){
  assert.ok(html.includes(entry.html),`omitted original reference or annotation: ${entry.id}`);
  assert.ok(portable.includes(entry.html),`omitted portable annotation: ${entry.id}`);
  const escapedID=entry.id.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  assert.ok(html.includes(`id="original-ref-${escapedID}"`),`missing original reference anchor: ${entry.id}`);
  assert.doesNotMatch(entry.html,/<(?!\/?(?:a|em|sup)\b)[^>]+>/i);
  for(const match of entry.html.matchAll(/href="([^"]+)"/g)){
   assert.match(match[1],/^(?:https?:|mailto:)/,'original links must resolve outside the deployment path');
  }
 }
 assert.equal((html.match(/data-original-reference=/g)||[]).length,705);
 assert.match(html,/<details[^>]+id="original-bibliography"/);
 assert.match(html,/Research cutoff: 16 November 2026/);
 assert.match(html,/CC BY-NC-SA 4.0/);
});
