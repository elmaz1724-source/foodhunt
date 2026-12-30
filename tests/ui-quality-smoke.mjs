// FOODHUNT V18 visual/behavior smoke; uses real Chromium at desktop and mobile sizes.
// Network-dependent OSM, Google Maps, and actual iOS Safari are tested separately.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from 'playwright';

const base='http://127.0.0.1:4173/';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const errors=[];
await fs.mkdir('artifacts',{recursive:true});
const checkWidth=async(page,label)=>{
  const metrics=await page.evaluate(()=>({
    viewport:window.innerWidth,
    doc:document.documentElement.scrollWidth,
    body:document.body.scrollWidth,
    heading:document.querySelector('.hero h1')?.textContent?.trim()||'',
    navCount:document.querySelectorAll('.mobile-bottom-nav button').length,
    spotCount:document.querySelectorAll('#spotGrid .spot-card').length
  }));
  assert.ok(metrics.doc<=metrics.viewport+1,label+' horizontal overflow: '+JSON.stringify(metrics));
  console.log('VIEWPORT '+label+' '+JSON.stringify(metrics));
};
const setup=async(viewport,reducedMotion='no-preference')=>{
 const context=await browser.newContext({viewport,deviceScaleFactor:2,reducedMotion});
 const page=await context.newPage();
 page.on('pageerror',e=>errors.push(String(e.message)));
 await page.goto(base,{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.querySelectorAll('#spotGrid .spot-card').length>0,null,{timeout:15000});
 return{context,page};
};
try{
 const desktop=await setup({width:1440,height:900});
 await checkWidth(desktop.page,'desktop-1440-home');
 const skip=desktop.page.locator('.skip-to-content');
 assert.equal(await skip.count(),1);
 await desktop.page.keyboard.press('Tab');
 assert.equal(await desktop.page.evaluate(()=>document.activeElement?.classList.contains('skip-to-content')),true,
  'skip link must receive first keyboard focus');
 await desktop.page.keyboard.press('Enter');
 assert.equal(await desktop.page.evaluate(()=>document.activeElement?.id),'home',
  'skip link must target main landmark');
 await desktop.page.screenshot({path:'artifacts/foodhunt-desktop-1440.png'});
 console.log('PASS: desktop 1440px, visible skip-navigation and main landmark');
 const fresh=await desktop.page.evaluate(()=>({
  spots:window.FOODHUNT_API.getSpots(),
  categories:window.FOODHUNT_API.getCategories()
 }));
 // Use the shipped dataset as an independent oracle, not the filtered UI.
 const source=await desktop.page.evaluate(()=>({spots:window.FOODHUNT_SPOTS,categories:window.FOODHUNT_CATEGORIES}));
 const sortedIds=spots=>spots.map(s=>s.id).sort();
 const regional=s=>/^(mk-(tetovo|gostivar|region)-|xk-)/.test(s.id);
 const guide=source.spots.filter(regional);
 const cityOf=s=>s.city||(!s.address?'Hamburg':'');
 const cityIds=name=>sortedIds(source.spots.filter(s=>cityOf(s)===name));
 const readCards=page=>page.locator('#spotGrid .spot-card-main').evaluateAll(nodes=>nodes.map(n=>n.dataset.spot).sort());
 assert.equal(new Set(source.spots.map(s=>s.id)).size,source.spots.length,'source IDs must be unique');
 assert.deepEqual(sortedIds(fresh.spots),sortedIds(source.spots),'all seed spots must load on a fresh device');
 for(const [city,id] of [['Tetovo','mk-tetovo-kod'],['Gostivar','mk-gostivar-dolcino'],['Prishtina','xk-prishtina-lotta']]){
  assert.ok(guide.some(s=>s.city===city&&s.id===id),'guide anchor missing: '+id);
 }
 assert.ok(guide.some(s=>s.id.startsWith('mk-region-')),'Macedonia surroundings missing');
 assert.ok(guide.some(s=>s.id.startsWith('xk-')&&s.city!=='Prishtina'),'Kosovo surroundings missing');
 assert.deepEqual(sortedIds(fresh.spots.filter(regional)),sortedIds(guide));
 assert.ok(fresh.spots.filter(regional).every(s=>s.suggested&&!s.visited&&s.score===null&&s.valueScore===null));
 assert.ok(guide.every(s=>fresh.categories.some(c=>c.id===s.category)));
 assert.equal(await desktop.page.locator('#restoreMkGuide').isHidden(),true);
 for(const city of ['Tetovo','Gostivar','Prishtina']){
  const q=city.toLocaleLowerCase('de');
  const expected=sortedIds(source.spots.filter(s=>[s.name,source.categories.find(c=>c.id===s.category)?.name,s.dish,s.note,s.city,s.address,...(s.products||[]).map(p=>[p.name,p.note].join(' '))].join(' ').toLocaleLowerCase('de').includes(q)));
  assert.ok(expected.length>0,'search fixture empty: '+city);
  await desktop.page.locator('#searchInput').fill(city);
  await desktop.page.waitForFunction(ids=>JSON.stringify([...document.querySelectorAll('#spotGrid .spot-card-main')].map(n=>n.dataset.spot).sort())===JSON.stringify(ids),expected);
 }
 await desktop.page.locator('#searchInput').fill('');
 await desktop.context.close();

 // Simulate an existing device whose local list predates the guide, including a
 // known-ID marker from a load that did not merge those entries.
 const legacy=await browser.newContext({viewport:{width:390,height:844}});
 const legacySpots=fresh.spots.filter(s=>!guide.some(g=>g.id===s.id));
 legacySpots[0]={...legacySpots[0],favorite:true,score:9.1,visited:true,note:'Eigene Bewertung'};
 // An already-saved guide entry must be retained, not duplicated or overwritten.
 const personalGuide={...guide[0],favorite:true,score:8.2,visited:true,note:'Mein Test'};
 legacySpots.push(personalGuide);
 await legacy.addInitScript(({spots,categories,known})=>{
  if(sessionStorage.getItem('guide-fixture'))return;
  localStorage.setItem('foodhunt-spots-v1',JSON.stringify(spots));
  localStorage.setItem('foodhunt-categories-v1',JSON.stringify(categories));
  localStorage.setItem('foodhunt-known-seeds-v1',JSON.stringify(known));
  localStorage.setItem('foodhunt-known-categories-v1',JSON.stringify(categories.map(c=>c.id)));
  sessionStorage.setItem('guide-fixture','1');
 },{spots:legacySpots,categories:fresh.categories,known:fresh.spots.map(s=>s.id)});
 const legacyPage=await legacy.newPage();
 legacyPage.on('pageerror',e=>errors.push(String(e.message)));
 await legacyPage.goto(base,{waitUntil:'domcontentloaded'});
 await legacyPage.locator('.mobile-nav-link[data-view="profile"]').click();
 const restore=legacyPage.locator('#restoreMkGuide');
 const missingCount=guide.length-1;
 assert.match(await restore.innerText(),new RegExp(missingCount+' fehlende Spots'));
 legacyPage.once('dialog',dialog=>dialog.dismiss());
 await restore.click();
 assert.equal(await legacyPage.evaluate(()=>window.FOODHUNT_API.getSpots().length),legacySpots.length);
 legacyPage.once('dialog',dialog=>dialog.accept());
 await restore.click();
 await restore.waitFor({state:'hidden'});
 await checkWidth(legacyPage,'mobile-390-guide-restored');
 await legacyPage.reload({waitUntil:'domcontentloaded'});
 const restored=await legacyPage.evaluate(()=>window.FOODHUNT_API.getSpots());
 assert.equal(restored.length,legacySpots.length+missingCount);
 assert.equal(new Set(restored.map(s=>s.id)).size,restored.length);
 assert.deepEqual(restored.find(s=>s.id===legacySpots[0].id),legacySpots[0]);
 assert.deepEqual(restored.find(s=>s.id===personalGuide.id),personalGuide);
 assert.deepEqual(sortedIds(restored.filter(regional)),sortedIds(guide));
 assert.deepEqual(sortedIds(restored),sortedIds(source.spots));
 await legacy.close();
 console.log('PASS: '+guide.length+' regional guide spots, three city searches, legacy recovery, no duplicates or overwritten reviews');

 for(const width of [390,360]){
  const {context,page}=await setup({width,height:844});
  await checkWidth(page,'mobile-'+width+'-home');
  assert.equal(await page.locator('.mobile-bottom-nav button').count(),5);
  const img=page.locator('.hero-real-photo');
  assert.equal(await img.getAttribute('width'),'1100');
  assert.equal(await img.getAttribute('height'),'825');
  const font=await page.locator('.mobile-nav-link[data-view="discover"]').evaluate(e=>parseFloat(getComputedStyle(e).fontSize));
  assert.ok(font>=10,'nav text below 10px at '+width+': '+font);
  await page.screenshot({path:'artifacts/foodhunt-mobile-'+width+'-home.png'});
  await page.locator('.mobile-nav-link[data-view="discover"]').click();
  const city=page.locator('#browseCity');
  for(const name of ['Tetovo','Gostivar','Hamburg']){
   await city.selectOption(name);
   assert.deepEqual(await readCards(page),cityIds(name),'city filter: '+name);
   assert.match(await page.locator('#placeNote').innerText(),/Ortsmitte/);
   assert.equal(await page.locator('#sortSelect').inputValue(),'distance');
   await page.locator('.spot-card').first().scrollIntoViewIfNeeded();
   await page.waitForFunction(()=>/\d+.*m/.test(document.querySelector('#spotGrid .spot-distance')?.innerText),null,{timeout:5000});
   assert.match(await page.locator('.spot-distance').first().innerText(),/\d+.*m/);
   assert.match(await page.locator('.spot-distance').last().textContent(),/Kartenpunkt fehlt/);
   await checkWidth(page,'city-'+name+'-'+width);
  }
  // Every newly shipped city must be selectable and show exactly its own entries.
  for(const name of [...new Set(source.spots.map(cityOf).filter(Boolean))].filter(n=>!['Tetovo','Gostivar','Hamburg'].includes(n))){
   await city.selectOption(name);
   assert.deepEqual(await readCards(page),cityIds(name),'city filter: '+name);
  }
  await city.selectOption('Gostivar');
  await context.grantPermissions(['geolocation']);
  await context.setGeolocation({latitude:41.797901,longitude:20.913056,accuracy:4});
  await page.locator('#browseGps').click();
  await page.waitForFunction(()=>document.querySelector('#browseGps').getAttribute('aria-pressed')==='true');
  await page.locator('.spot-card').first().scrollIntoViewIfNeeded();
  assert.match(await page.locator('#spotGrid h3').first().textContent(),/Dolcino/);
  assert.match(await page.locator('.spot-distance').first().textContent(),/unter 10 m/);
  assert.equal(await page.evaluate(()=>JSON.stringify(localStorage).includes('41.797901')),false);
  await city.selectOption('');
  assert.equal(await page.locator('#spotGrid .spot-card').count(),fresh.spots.length);
  assert.equal(await page.locator('.spot-distance').count(),0);
  console.log('PASS: all cities, closest first, missing pins, GPS and reset at '+width);
  await page.locator('#searchInput').fill('zzzz-no-such-restaurant-12345');
  await page.waitForFunction(()=>document.querySelectorAll('#spotGrid .spot-card').length===0,null,{timeout:10000});
  assert.match(await page.locator('#resultsLabel').innerText(),/0/);
  await page.locator('#searchInput').fill('');
  await page.waitForFunction(()=>document.querySelectorAll('#spotGrid .spot-card').length>0,null,{timeout:10000});
  await checkWidth(page,'mobile-'+width+'-browse');
  if(width===390)await page.screenshot({path:'artifacts/foodhunt-mobile-390-browse.png'});

  await page.locator('.mobile-nav-link[data-view="profile"]').click();
  await checkWidth(page,'mobile-'+width+'-profile');
  assert.equal(await page.locator('#profileSection').count(),1);
  if(width===390)await page.screenshot({path:'artifacts/foodhunt-mobile-390-profile.png'});
  await page.locator('#mobileCreateSpot').click();
  await page.locator('#modalBackdrop').waitFor({state:'visible'});
  assert.equal(await page.locator('#modalBackdrop [role="dialog"]').getAttribute('aria-modal'),'true');
  await checkWidth(page,'mobile-'+width+'-modal');
  if(width===390)await page.screenshot({path:'artifacts/foodhunt-mobile-390-modal.png'});
  await page.keyboard.press('Escape');
  await page.locator('#modalBackdrop').waitFor({state:'hidden'});
  await page.locator('.mobile-nav-link[data-view="nearby"]').click();
  await checkWidth(page,'mobile-'+width+'-radar');
  assert.equal(await page.locator('#radarProviderFoodhunt').getAttribute('aria-pressed'),'true');
  assert.ok((await page.locator('#radarGoogleOpen').getAttribute('href')).startsWith('https://www.google.com/maps/search/'));
  assert.equal(errors.length,0,'unexpected JS errors: '+errors.join(' | '));
  console.log('PASS: '+width+'px search/debounce, 5-nav, profile, modal, radar, no overflow');
  await context.close();
 }
 const reduced=await setup({width:390,height:844},'reduce');
 const dur=await reduced.page.locator('.spot-card').first().evaluate(e=>getComputedStyle(e).transitionDuration);
 assert.ok(dur.split(',').every(x=>parseFloat(x)===0),'reduced-motion transition not disabled: '+dur);
 console.log('PASS: reduced-motion card transitions disabled');
 await reduced.context.close();
 console.log('PASS: UI smoke clean, no runtime JS errors');
}catch(err){
 console.error('FOODHUNT UI QUALITY SMOKE FAILED',err);
 console.error('Page errors',errors);
 process.exitCode=1;
}finally{
 await browser.close();
}
