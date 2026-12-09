const assert=require('node:assert/strict');
const {JSDOM}=require('jsdom');
const products=require('../app/catalog.json');
const base=process.env.TEST_BASE_URL||'http://localhost:3000';
const routes=['/','/equipamentos','/geradores','/sobre','/contato','/privacidade',...products.map(p=>'/equipamentos/'+p.slug)];
(async()=>{
 const images=new Set(),links=new Set();
 // Validate actual running Next server; no stale static export.
 for(let offset=0;offset<routes.length;offset+=6){await Promise.all(routes.slice(offset,offset+6).map(async route=>{
  const response=await fetch(base+route);assert.equal(response.status,200,route);
  const d=new JSDOM(await response.text()).window.document;
  assert.equal(d.querySelectorAll('h1').length,1,route);
  assert(d.querySelector('meta[name="description"]')?.content,route);
  assert.equal(d.querySelector('link[rel="canonical"]')?.href,'https://locaexata.com'+route);
  for(const img of d.querySelectorAll('img')){assert(img.hasAttribute('alt'),route);images.add(img.getAttribute('src'))}
  for(const a of d.querySelectorAll('a[href^="/"]'))links.add(a.getAttribute('href').split('#')[0].split('?')[0]);
  d.defaultView.close();
 }))}
 for(const url of [...new Set([...images,...links])]){const r=await fetch(new URL(url,base),{method:'HEAD'});assert.equal(r.status,200,url)}
 const sitemap=await(await fetch(base+'/sitemap.xml')).text();for(const p of products)assert(sitemap.includes('/equipamentos/'+p.slug));assert(!sitemap.includes('/admin'));
 const admin=new JSDOM(await(await fetch(base+'/admin')).text()).window.document;assert(admin.querySelector('meta[name="robots"]').content.includes('noindex'));admin.defaultView.close();
 assert((await(await fetch(base+'/robots.txt')).text()).includes('Disallow: /admin'));
 assert.equal((await fetch(base+'/equipamentos/nao-existe-qa')).status,404);
 console.log(JSON.stringify({routes:routes.length,images:images.size,internalLinks:links.size,sitemap:true,adminNoindex:true,notFound:true,result:'PASS'},null,2));
})().catch(e=>{console.error(e);process.exit(1)});
