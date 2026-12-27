// Entra en cada región y en cada gimnasio, habla con todos y gana cada duelo con un equipo fuerte. Uso: npm run test:regiones
const {chromium}=require('playwright-core'),path=require('path'),fs=require('fs'),{pathToFileURL}=require('url');
const out=path.join(__dirname,'../test-results');fs.mkdirSync(out,{recursive:true});
const exe=['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].find(fs.existsSync);
(async()=>{
  const b=await chromium.launch({executablePath:exe}),p=await b.newPage({viewport:{width:1280,height:720}}),bad=[];
  p.on('pageerror',e=>bad.push(e.message));p.on('console',m=>m.type()==='error'&&bad.push(m.text()));
  await p.addInitScript(()=>{window.TESTING=true;window.BATTLE_SPEED=25});
  await p.goto(pathToFileURL(path.join(__dirname,'../web/index.html')).href);await p.evaluate(()=>document.fonts.ready);
  await p.click('.gold');await p.click('.entry');
  const mode=()=>p.evaluate(()=>Game.mode),skip=async()=>{
    for(let i=0;i<110;i++){
      const m=await mode();
      if(m==='talk'){await p.keyboard.press('Enter');await p.waitForTimeout(12);continue}
      if(m==='modal'&&await p.locator('.bye').count()){await p.click('.bye');await p.waitForTimeout(20);continue}
      break;
    }
  };
  const dexOk=await p.evaluate(()=>({total:Dex.total,miss:Array.from({length:809},(_,i)=>i+1).filter(n=>!Battle.SPECIES[1000+n]||!Dex.drawn(n)).length}));
  if(dexOk.total!==809||dexOk.miss)bad.push('Pokédex incompleta: total='+dexOk.total+' faltan='+dexOk.miss);
  else console.log('ok Pokédex completa:',dexOk.total,'especies con PNG');
  const strong=()=>p.evaluate(()=>{Game.state.team=[9,11,13,3,4].map(s=>Battle.make(s,40));Game.state.potions=9});
  const duel=async()=>{for(let i=0;i<4000&&await mode()==='battle';i++){await p.evaluate(()=>{
    const q=s=>document.querySelector('.cb-menu '+s+':not(:disabled)');if(q('.main'))return q('.main').click();
    const v=b=>/muy eficaz/.test(b.textContent)?3:/no afecta/.test(b.textContent)?0:/poco/.test(b.textContent)?1:/Danza|Refugio|Gruñido/.test(b.textContent)?.2:2,mv=[...document.querySelectorAll('.cb-menu .mv:not(:disabled)')].sort((a,b)=>v(b)-v(a));
    (mv[0]||q('[data-v]:not(.min)')||q('button'))?.click()});await p.waitForTimeout(12)}};
  const state=()=>p.evaluate(()=>({place:Game.state.place,won:Object.keys(Game.state.won).length}));
  for(const r of await p.evaluate(()=>Object.keys(Regions))){
    await p.evaluate(r=>Game.travel(r),r);await p.waitForTimeout(150);await p.screenshot({path:path.join(out,'region-'+r+'.png')});
    const list=await p.evaluate(()=>Game.objects().filter(o=>!['wild','exit','gym'].includes(o.kind)));
    for(const o of list){
      await p.evaluate(o=>{const s=Game.objects().find(x=>x.i===o.i);Game.walkTo(s.x,s.y)},o);
      if(!await p.waitForFunction(()=>Game.mode!=='walk',null,{timeout:40000}).then(()=>1,()=>0))bad.push(r+': no se llega a '+o.role);
      await skip();
    }
    console.log('ok',r,list.length,'conversaciones');
  }
  for(const g of await p.evaluate(()=>Game.gyms)){
    await strong();const before=(await state()).won;await p.evaluate(g=>{Game.state.pupils=['d1','d2','d3'];Game.travel(g)},g);await p.waitForTimeout(150);await p.screenshot({path:path.join(out,'gim-'+g+'.png')});
    for(let n=0;n<4&&(await state()).won===before;n++){
      if((await state()).place!==g){bad.push(g+': expulsado');break}
      await strong();await p.evaluate(()=>{const o=Game.objects().find(o=>o.kind==='leader');Game.walkTo(o.x,o.y)});
      await p.waitForFunction(()=>Game.mode!=='walk',null,{timeout:30000}).catch(()=>bad.push(g+': sin líder'));await skip();await p.waitForTimeout(60);await p.click('.choice',{timeout:3000}).catch(()=>bad.push(g+': sin pregunta'));await duel();await p.waitForTimeout(80);await skip();
    }
    const won=(await state()).won>before;await p.waitForTimeout(80);if(won)await p.click('.panel .gold',{timeout:4000}).catch(()=>bad.push(g+': sin sello'));
    await p.waitForTimeout(80);const s=await state(),free=await p.evaluate(()=>{const h=Game.hero;return Game.mode});
    console.log(won?'ok':'MAL',g,'→',s.place,free);if(!won)bad.push(g+': no se gana');
  }
  await p.evaluate(()=>Game.travel('town'));
  // Captura de combate salvaje con Pokémon real (PNG) y combate de gimnasio con aliado real.
  await p.evaluate(()=>{window.BATTLE_SPEED=1;Game.meet()});
  await p.waitForSelector('.cb.ask',{timeout:15000});await p.waitForTimeout(250);await p.screenshot({path:path.join(out,'combate-salvaje-png.png')});
  await p.evaluate(()=>{window.BATTLE_SPEED=25;Battle.key('Escape')});await p.click('.cb-menu button:last-child').catch(()=>{});
  await p.evaluate(()=>{const b=document.querySelector('[data-v=huir]');if(b)b.click()});await p.waitForTimeout(500);
  await p.evaluate(()=>{if(Game.mode==='battle')document.querySelector('.cb-menu button')?.click()});
  await p.evaluate(()=>Game.travel('bronce'));await p.waitForTimeout(200);
  await p.evaluate(()=>{const o=Game.objects().find(x=>x.role==='marta');Game.walkTo(o.x,o.y)});
  await p.waitForFunction(()=>Game.mode==='talk',null,{timeout:20000});
  for(let i=0;i<40&&await mode()==='talk';i++){await p.keyboard.press('Enter');await p.waitForTimeout(12)}
  await p.waitForTimeout(150);await p.screenshot({path:path.join(out,'dialogo-bronce-ask.png')});await skip();
  await p.evaluate(()=>Game.travel('town'));await p.keyboard.press('Escape');await p.waitForTimeout(200);await p.screenshot({path:path.join(out,'menu.png')});await p.click('.menu .btn:has-text("Equipo")');await p.waitForTimeout(200);await p.screenshot({path:path.join(out,'equipo.png')});
  await p.keyboard.press('Escape');await p.evaluate(()=>{for(const k of Dex.ZONES.fungi.list.slice(0,9))Game.state.seen[k]=1});await p.click('.menu .btn:has-text("Pokédex")');await p.waitForTimeout(150);await p.screenshot({path:path.join(out,'dex.png')});await p.click('.choice:has-text("Caput Fungi")');await p.waitForTimeout(150);await p.screenshot({path:path.join(out,'dex2.png')});
  console.log(bad.length?'FALLOS\n'+[...new Set(bad)].join('\n'):'ok sin errores');await b.close();process.exit(bad.length?1:0);
})().catch(e=>{console.error('FALLO',e.message);process.exit(1)});
