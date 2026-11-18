(function(){
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let activeExperiment=null;
const experiments=$$('details[data-experiment]');
function revealExperiment(detail){
 if(!detail)return;
 if(activeExperiment&&activeExperiment!==detail){const previous=activeExperiment;previous.open=false;window.ReadingLabs.close(previous.querySelector('.experiment-mount'));}
 activeExperiment=detail;
 window.ReadingLabs.mount(detail.dataset.experiment,detail.querySelector('.experiment-mount'));
}
experiments.forEach(detail=>detail.addEventListener('toggle',()=>{
 if(detail.open){if(activeExperiment!==detail)revealExperiment(detail);}
 else if(activeExperiment===detail){window.ReadingLabs.close(detail.querySelector('.experiment-mount'));activeExperiment=null;}
}));
function followHash(){
 let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
 if(id.startsWith('timeline?')){const p=new URLSearchParams(id.split('?')[1]);id=p.get('event')?'milestone-'+p.get('event'):'timeline';}
 if(id.startsWith('labs?'))id='experiment-'+(new URLSearchParams(id.split('?')[1]).get('lab')||'gradient');
 const el=id?document.getElementById(id):null;
 if(el&&el.matches('details')){if(el.hidden&&el.classList.contains('chronology-entry')){search.value='';search.dispatchEvent(new Event('input'));}el.open=true;if(el.dataset.experiment&&activeExperiment!==el)revealExperiment(el);requestAnimationFrame(()=>el.scrollIntoView({block:'start'}));}
}
window.addEventListener('hashchange',followHash);followHash();
const search=$('#timeline-search'),entries=$$('.chronology-entry');
const searchText = text => text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
if (search) {
 const searchable = entries.map(entry => [entry, searchText(entry.dataset.search)]);
 search.addEventListener('input', () => {
  const query = searchText(search.value.trim());
  let count = 0;
  for (const [entry, text] of searchable) {
   entry.hidden = !text.includes(query);
   if (!entry.hidden) count++;
  }
  $('#timeline-count').textContent = `${count} of ${entries.length} milestones`;
  $('#no-results').hidden = count !== 0;
 });
}
if('IntersectionObserver' in window){const links=$$('[data-chapter-link]');const observer=new IntersectionObserver(items=>{const visible=items.filter(i=>i.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);if(!visible.length)return;links.forEach(link=>{if(link.dataset.chapterLink===visible[0].target.id)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');});},{rootMargin:'-10% 0px -65% 0px',threshold:0});$$('.reading-chapter[id]').forEach(s=>observer.observe(s));}
if(location.protocol!=='file:'&&!window.READING_STANDALONE)import('./assets/motion/motion.js').catch(()=>{});
})();
