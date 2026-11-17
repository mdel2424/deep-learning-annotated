const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('../dist/model.js');
global.window=globalThis;
require('../dist/data.js');
const D=global.HistoryData;
const near=(a,b,t=1e-7)=>assert.ok(Math.abs(a-b)<t,`${a} ≈ ${b}`);
test('regression derivative matches independent finite differences',()=>{
 const w=-.6,b=.6,h=1e-5,g=M.gradient(w,b);
 near(g.w,(M.loss(w+h,b)-M.loss(w-h,b))/(2*h));
 near(g.b,(M.loss(w,b+h)-M.loss(w,b-h))/(2*h));
});
test('stable learning reduces loss; large steps are a real counterexample',()=>{
 const s={w:-.6,b:.6,rate:.1},l=M.loss(s.w,s.b);
 assert.ok(M.step(s).loss<l);
 assert.ok(M.step({...s,rate:.8}).loss>l);
 let next=s;for(let i=0;i<100;i++) next=M.step(next);
 assert.ok(next.loss<.005);
 near(M.step({w:0,b:0,rate:0}).loss,M.loss(0,0));
});
test('scalar gradient paths preserve, vanish and amplify',()=>{
 near(M.flow(1,30).at(-1).value,1);
 near(M.flow(.5,3).at(-1).value,.125);
 assert.ok(M.flow(.5,100).at(-1).value<1e-25);
 assert.ok(M.flow(1.1,100).at(-1).value>10000);
 near(M.flow(0,5).at(-1).value,0);
});
test('attention normalization, masking, temperature and numerical stability',()=>{
 const a=M.attention(2,.8,true);near(a.weights.reduce((a,b)=>a+b),1);near(a.weights[3],0);near(a.weights[4],0);
 const tied=M.softmax([3,3,3]);tied.forEach(p=>near(p,1/3));
 const huge=M.softmax([10000,10000]);huge.forEach(p=>near(p,.5));
 assert.ok(M.attention(1,2).entropy>M.attention(1,.2).entropy);
 assert.notDeepEqual(M.attention(1).weights,M.attention(2).weights);
 assert.deepEqual(M.softmax([1,2],1,[true,true]),[0,0]);
 assert.throws(()=>M.softmax([0],0),RangeError);
});
test('cross-correlation has correct shape, edge behavior, sign and linearity',()=>{
 const img=Array.from({length:5},()=>[0,0,1,1,1]);
 const vertical=M.convolve(img,M.kernels.vertical),horizontal=M.convolve(img,M.kernels.horizontal);
 assert.equal(vertical.length,3);assert.deepEqual(vertical[0],[4,4,0]);
 horizontal.flat().forEach(v=>near(v,0));
 const invert=img.map(row=>row.map(v=>1-v));
 const inv=M.convolve(invert,M.kernels.vertical);near(inv[0][0],-4);
 M.convolve(Array.from({length:5},()=>[1,1,1,1,1]),M.kernels.blur).flat().forEach(v=>near(v,1));
 const doubled=M.convolve(img.map(row=>row.map(v=>v*2)),M.kernels.vertical);near(doubled[0][0],2*vertical[0][0]);
});
test('archive references, dates, eras and source links are internally consistent',()=>{
 const ids=D.events.map(e=>e.id);
 assert.equal(new Set(ids).size,ids.length);
 assert.equal(D.events.length,32);
 assert.equal(Object.keys(D.sources).length,20);
 D.events.forEach((e,i)=>{
  assert.ok(e.year<=2025,'chronology remains within the 2025 source edition');
  if(i)assert.ok(e.year>=D.events[i-1].year);
  assert.ok(D.sources[e.source],e.source);
  const era=D.eras.find(r=>r.id===e.era);
  assert.ok(era&&e.year>=era.start&&e.year<=era.end,e.id);
  e.links.forEach(id=>assert.ok(ids.includes(id)&&id!==e.id,`${e.id} -> ${id}`));
  if(e.lab)assert.ok(['gradient','memory','attention','vision'].includes(e.lab));
 });
 D.trails.forEach(t=>t.ids.forEach(id=>assert.ok(ids.includes(id))));
 Object.values(D.sources).forEach(s=>assert.equal(new URL(s.url).protocol,'https:'));
});
