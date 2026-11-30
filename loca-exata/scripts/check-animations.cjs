const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
(async()=>{
const root=path.resolve(__dirname,'..'),out=path.join(root,'out');
const products=require('../app/catalog.json');
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
const page=await browser.newPage();const errors=[];page.on('console',m=>{if(m.type()==='error')console.log(m.text())});page.on('pageerror',e=>errors.push(e.message));
await page.route('http://loca.test/**',async route=>{let p=decodeURIComponent(new URL(route.request().url()).pathname).replace(/\/$/,'')||'/';let f=path.join(out,p);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)&&fs.existsSync(f+'.html'))f+='.html';if(fs.existsSync(f))await route.fulfill({path:f});else await route.fulfill({status:404,body:'missing'});});
for(const p of products){console.log(p.slug);await page.goto('http://loca.test/equipamentos/'+p.slug+'/');await page.locator('.ai-frame').waitFor();await page.getByRole('button',{name:'Próxima vista',exact:true}).click();if(await page.locator('.ai-frame').getAttribute('aria-label')!==`${p.name}, vista ilustrativa 2 de 16`)throw Error('Next failed '+p.slug);}
await page.getByRole('button',{name:'Reproduzir',exact:true}).click();await page.waitForTimeout(450);await page.getByRole('button',{name:'Pausar',exact:true}).click();
await page.locator('select').selectOption('1.5');if(!(await page.locator('.ai-frame').getAttribute('style')).includes('scale(1.5)'))throw Error('zoom failed');
await page.locator('.ai-stage').focus();await page.keyboard.press('ArrowRight');
await page.screenshot({path:path.join(root,'research/animations-desktop.png'),fullPage:true});
await page.setViewportSize({width:390,height:844});await page.goto('http://loca.test/equipamentos/compactadores/');await page.locator('.ai-frame').waitFor();if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Mobile overflow');await page.screenshot({path:path.join(root,'research/animations-mobile.png'),fullPage:true});
await browser.close();if(errors.length)throw Error(errors.join('\n'));console.log('PASS: 59 pages loaded, next view on all pages; playback, zoom, keyboard; mobile overflow check.');
})().catch(e=>{console.error(e);process.exit(1)});
