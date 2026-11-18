const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'dist'),read=name=>fs.readFileSync(path.join(root,name),'utf8');
let html=read('index.html');
html=html.replace(/src="(assets\/portraits\/[^"]+)"/g,(_,name)=>{
 const mime=name.endsWith('.png')?'image/png':'image/jpeg';
 return `src="data:${mime};base64,${fs.readFileSync(path.join(root,name)).toString('base64')}"`;
});
const fontLicense=read('assets/FONT-LICENSE.txt').replace(/--/g,'—');
html=html.replace('</head>',()=>`<!-- Embedded font license: ${fontLicense} -->\n</head>`);
const font=fs.readFileSync(path.join(root,'assets/mono.ttf')).toString('base64');
const css=read('assets/motion/motion.css')+'\n'+read('style.css').replace("url('assets/mono.ttf')",()=>`url('data:font/ttf;base64,${font}')`)+'\n'+read('reading-labs.css');
html=html.replace(/\s*<link rel="stylesheet"[^>]+>/g,'');
html=html.replace(/\s*<script defer src="(?:model|reading-labs|app)\.js"><\/script>/g,'');
html=html.replace('</head>',()=>`<style>${css}</style>\n</head>`);
html=html.replace('href="favicon.svg"',()=>`href="data:image/svg+xml;base64,${fs.readFileSync(path.join(root,'favicon.svg')).toString('base64')}"`);
html=html.replace('</body>',()=>`<script>window.READING_STANDALONE=true;</script>\n<script>${read('model.js')}</script>\n<script>${read('reading-labs.js')}</script>\n<script>${read('app.js')}</script>\n</body>`);
const output=path.join(__dirname,'deep-learning-history.html');fs.writeFileSync(output,html);console.log('Exported '+output);
