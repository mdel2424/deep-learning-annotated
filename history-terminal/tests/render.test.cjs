const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'../dist'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
function application(scripts){
 const nodes=new Map(),lists=new Map();
 function el(){const handlers={},classes=new Set();return {innerHTML:'',textContent:'',value:'',hidden:false,dataset:{},style:{},open:false,classList:{contains:c=>classes.has(c),add:c=>classes.add(c),remove:c=>classes.delete(c),toggle(c,on){on?classes.add(c):classes.delete(c);}},addEventListener(n,fn){handlers[n]=fn;},fire(n){handlers[n]?.({target:this});},setAttribute(){},removeAttribute(){},querySelector(){return el();},scrollIntoView(){}};}
 const node=s=>{if(!nodes.has(s))nodes.set(s,el());return nodes.get(s);};
 const entries=[...html.matchAll(/<details class="chronology-entry"[^>]*data-search="([^"]*)"/g)].map(m=>{const e=el();e.dataset.search=m[1];return e;});
 lists.set('.chronology-entry',entries);
 const c={console,URLSearchParams,innerWidth:1440,location:{hash:'',protocol:'file:'},document:{querySelector:node,querySelectorAll:s=>lists.get(s)||[],getElementById(){return null;},addEventListener(){}},setTimeout(){return 0;},clearTimeout(){},setInterval(){return 0;},clearInterval(){},requestAnimationFrame(fn){fn();},matchMedia(){return {matches:true};},addEventListener(){}};
 c.window=c;vm.createContext(c);
 for(const [i,name] of ['model.js','reading-labs.js','app.js'].entries())vm.runInContext(scripts?scripts[i]:fs.readFileSync(path.join(root,name),'utf8'),c,{filename:name});
 return {c,node,entries,host:el()};
}
test('the reading edition contains continuous chapters, original portraits, working anchors and references',()=>{
 assert.match(html,/<meta name="theme-color" content="#000000">/);
 assert.match(html,/The long history<br>of deep learning/);
 assert.equal((html.match(/class="reading-chapter"/g)||[]).length,10);
 assert.equal((html.match(/data-source="original-essay"/g)||[]).length,9);
 assert.equal((html.match(/data-experiment="/g)||[]).length,4);
 assert.equal((html.match(/class="chronology-entry"/g)||[]).length,32);
 assert.doesNotMatch(html,/class="sidebar"|Workspace|Search the archive|data-view=/);
 assert.match(html,/CC BY-NC-SA 4.0/);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(ids.length,new Set(ids).size,'all static IDs are unique');
 for(const m of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(m[1]),'anchor '+m[1]);
});
test('inline demos mount and chronology filtering uses the rendered records',()=>{
 const app=application();
 for(const name of ['gradient','memory','vision','attention']){
  app.c.ReadingLabs.mount(name,app.host);
  assert.match(app.host.innerHTML,/id="lab-panel"/);
  if(name==='gradient'){
   const before=Number(app.node('#loss-value').textContent);
   assert.equal(app.node('#gradient-step').disabled,false,'a reader can explore without answering the optional prediction');
   app.node('#gradient-step').fire('click');
   assert.ok(Number(app.node('#loss-value').textContent)<before,'the first update improves the fit at the default learning rate');
   assert.equal(app.node('#step-value').textContent,1);
  }
  app.c.ReadingLabs.close(app.host);
  assert.equal(app.host.innerHTML,'');
 }
 assert.ok(Number(app.node('#loss-value').textContent)>0);
 assert.match(app.node('#attention-status').textContent,/total 100%/);
 assert.match(app.node('#convolution-readout').textContent,/Output \[2, 2\] = 4/);
 const search=app.node('#timeline-search');
 search.value='DeepSeek';search.fire('input');assert.equal(app.node('#timeline-count').textContent,'1 of 32 milestones');
 assert.equal(app.entries.filter(e=>!e.hidden).length,1);
 search.value='Toronto';search.fire('input');assert.equal(app.node('#timeline-count').textContent,'2 of 32 milestones');
 search.value='Montreal';search.fire('input');assert.equal(app.node('#timeline-count').textContent,'1 of 32 milestones');
 search.value='nonexistent example';search.fire('input');assert.equal(app.node('#no-results').hidden,false);
 search.value='';search.fire('input');assert.equal(app.entries.filter(e=>!e.hidden).length,32);
 for(const id of ['#regression-plot','#memory-plot'])assert.doesNotMatch(app.node(id).innerHTML,/NaN|Infinity/);
});
test('the portable HTML embeds its code and font, preserving the article and optional experiments',()=>{
 const portable=fs.readFileSync(path.join(__dirname,'../deep-learning-history.html'),'utf8');
 assert.doesNotMatch(portable,/<script[^>]+src=/);
 assert.doesNotMatch(portable,/<link rel="stylesheet"/);
 assert.match(portable,/data:font\/ttf;base64,/);
 assert.equal((portable.match(/src="data:image\/(?:jpeg|png);base64,/g)||[]).length,9,'all nine portraits are embedded in the portable edition');
 assert.doesNotMatch(portable,/src="assets\/portraits\//,'portable portraits do not depend on a neighboring asset folder');
 assert.equal((portable.match(/data-source="original-essay"/g)||[]).length,9);
 const scripts=[...portable.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
 const app=application(scripts.slice(-3));app.c.ReadingLabs.mount('attention',app.host);
 assert.match(app.node('#attention-status').textContent,/total 100%/);
});
