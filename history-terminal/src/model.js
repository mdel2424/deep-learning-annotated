/* Pure numerical models. Works in a browser and in Node without a DOM. */
(function (root) {
  'use strict';
  const points = Object.freeze([[-2,-1.05],[-1,-0.4],[0,0.35],[1,0.9],[2,1.6]].map(Object.freeze));
  function loss(w,b,data=points) { return data.reduce((s,[x,y])=>s+(w*x+b-y)**2,0)/data.length; }
  function gradient(w,b,data=points) {
    return data.reduce((g,[x,y])=>{const e=w*x+b-y;g.w+=2*e*x/data.length;g.b+=2*e/data.length;return g;},{w:0,b:0});
  }
  function step(state,data=points) {
    const g=gradient(state.w,state.b,data);
    const w=state.w-state.rate*g.w,b=state.b-state.rate*g.b,l=loss(w,b,data);
    return {w,b,rate:state.rate,loss:l,gradient:g,stopped:!Number.isFinite(l)||l>1e8};
  }
  function flow(multiplier,depth) {return Array.from({length:depth+1},(_,i)=>({step:i,value:multiplier**i}));}
  function softmax(scores,temperature=1,mask=[]) {
    if(!(temperature>0)) throw new RangeError('Temperature must be positive');
    const valid=scores.map((v,i)=>mask[i]?-Infinity:v/temperature);
    const max=Math.max(...valid);if(!Number.isFinite(max)) return scores.map(()=>0);
    const ex=valid.map(v=>Number.isFinite(v)?Math.exp(v-max):0),sum=ex.reduce((a,b)=>a+b,0);
    return ex.map(v=>v/sum);
  }
  const tokens=Object.freeze(['The','robot','moved','the','box']);
  const queries=Object.freeze([[.2,.1],[1.5,.3],[.3,1.5],[.2,.1],[1.1,.5]]);
  const keys=Object.freeze([[.1,.2],[1.6,.2],[.2,1.5],[.1,.2],[1.3,.6]]);
  function attention(query,temperature=1,causal=false) {
    const q=queries[query],scores=keys.map(k=>(q[0]*k[0]+q[1]*k[1])/Math.sqrt(2));
    const mask=keys.map((_,i)=>causal&&i>query),weights=softmax(scores,temperature,mask);
    return {query,scores,weights,mask,entropy:-weights.reduce((s,p)=>s+(p>0?p*Math.log(p):0),0),matrix:queries.map((_,i)=>attentionRow(i,temperature,causal))};
  }
  function attentionRow(i,t,c) {const q=queries[i];return softmax(keys.map(k=>(q[0]*k[0]+q[1]*k[1])/Math.sqrt(2)),t,keys.map((_,j)=>c&&j>i));}
  const kernels={vertical:[[-1,0,1],[-2,0,2],[-1,0,1]],horizontal:[[-1,-2,-1],[0,0,0],[1,2,1]],blur:[[1/9,1/9,1/9],[1/9,1/9,1/9],[1/9,1/9,1/9]]};
  function convolve(image,kernel) {
    return Array.from({length:image.length-2},(_,y)=>Array.from({length:image[0].length-2},(_,x)=>kernel.reduce((s,row,ky)=>s+row.reduce((r,k,kx)=>r+k*image[y+ky][x+kx],0),0)));
  }
  const api={points,loss,gradient,step,flow,softmax,tokens,queries,keys,attention,kernels,convolve};
  root.HistoryModel=api;
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
