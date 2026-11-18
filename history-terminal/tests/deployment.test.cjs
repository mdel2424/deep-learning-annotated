const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');

const root=path.join(__dirname,'../dist');
const files=fs.readdirSync(root,{recursive:true}).filter(name=>fs.statSync(path.join(root,name)).isFile());

test('the Pages artifact contains only the static reading edition',()=>{
 assert.ok(files.includes('index.html'));
 assert.ok(files.includes('.nojekyll'));
 assert.ok(files.includes('assets/motion/motion.js'));
 for(const file of files){
  assert.doesNotMatch(file,/(^|[/\\])(?:\.git|\.github|\.openai|node_modules|tests)(?:[/\\]|$)/);
  assert.doesNotMatch(file,/\.cjs$|(?:^|[/\\])(?:demo|_hover-test)\.html$/);
 }
});

for(const prefix of ['/','/deep-learning-annotated/']){
 test(`all local asset references resolve beneath ${prefix}`,()=>{
  const origin='https://example.github.io';
  const checked=new Set();
  function check(reference,from){
   if(/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(reference))return;
   assert.ok(!reference.startsWith('/'),`root-relative asset in ${from}: ${reference}`);
   const url=new URL(reference,origin+prefix+from);
   assert.ok(url.pathname.startsWith(prefix),`asset escapes deployment path: ${url}`);
   const target=decodeURIComponent(url.pathname.slice(prefix.length));
   assert.ok(files.includes(target),`missing asset referenced by ${from}: ${target}`);
   checked.add(target);
  }
  for(const file of files){
   if(!/\.(html|css|js)$/.test(file))continue;
   const text=fs.readFileSync(path.join(root,file),'utf8');
   if(file.endsWith('.html')){
    for(const match of text.matchAll(/\b(?:src|href)="([^"]+)"/g))check(match[1],file);
    for(const match of text.matchAll(/<meta property="og:image" content="([^"]+)"/g))check(match[1],file);
   }
   if(file.endsWith('.css')){
    for(const match of text.matchAll(/url\(\s*['"]?([^'"\s)]+)['"]?\s*\)/g))check(match[1],file);
   }
   if(file.endsWith('.js')){
    for(const match of text.matchAll(/import\(\s*['"]([^'"]+)['"]\s*\)/g))check(match[1],file);
   }
  }
  for(const asset of ['style.css','reading-labs.css','app.js','reading-labs.js','model.js','favicon.svg','share.jpg','assets/mono.ttf','assets/motion/motion.css','assets/motion/motion.js']){
   assert.ok(checked.has(asset),`expected deployed resource: ${asset}`);
  }
 });
}
