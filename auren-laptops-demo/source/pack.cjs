const fs=require('node:fs');
const read=f=>fs.readFileSync(f,'utf8');
const data=f=>'data:'+({'webp':'image/webp','mp4':'video/mp4','svg':'image/svg+xml','woff2':'font/woff2'})[f.split('.').pop()]+';base64,'+fs.readFileSync(f).toString('base64');
const files={};
for (const f of fs.readdirSync('assets')) if(/^(scene|model)/.test(f)) files['assets/'+f]=data('assets/'+f)
const embed=s=>s.replace(/assets\/[\w.-]+\.(webp|svg|mp4|woff2)/g,f=>data(f))
let html=read('index.html').replace(/<link rel="preload".*>/g,'')
.replace('<link rel="stylesheet" href="design.css">',()=>'<style>'+read('design.css')+'</style>')
.replace(/<script defer src="[^"]+"><\/script>/g,'')
let shop=read('shop.js').replace("n.src='assets/scene'+slide+'.webp'", "n.src=files['assets/scene'+slide+'.webp']").replace('assets/model${p.id}.webp',"${files['assets/model'+p.id+'.webp']}")
const scripts=[read('icons.js'),'const files='+JSON.stringify(files)+';',shop,embed(read('laptop.js'))];
html=embed(html).replace('</body>',()=>scripts.map(s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'</script>').join('\n')+'</body>');
const legal=fs.readdirSync('licenses').map(f=>read('licenses/'+f)).join('\n');
fs.writeFileSync('../AUREN.html',html.replace('</head>',()=>'<meta name="third-party-licenses" content="'+legal.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')+'"></head>'));
