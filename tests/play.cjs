// Recorre el prototipo en un navegador real. Uso: npm test
const {chromium}=require('playwright-core'),path=require('path'),fs=require('fs'),{pathToFileURL}=require('url');
const out=path.join(__dirname,'../test-results');fs.mkdirSync(out,{recursive:true});
const file=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):path.join(__dirname,'../web/index.html')).href;
const exe=['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].find(fs.existsSync);
const assert=(ok,text)=>{if(!ok)throw new Error(text);console.log('ok',text)};
(async()=>{
  const b=await chromium.launch({executablePath:exe}),errors=[];
  const open=async(opt)=>{
    const ctx=await b.newContext(opt),p=await ctx.newPage();
    p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>m.type()==='error'&&errors.push(m.text()));
    await p.addInitScript(()=>window.TESTING=true);await p.goto(file);await p.evaluate(()=>document.fonts.ready);return p;
  };
  const shot=(p,n)=>p.screenshot({path:path.join(out,n+'.png')});
  const mode=p=>p.evaluate(()=>Game.mode);
  const skip=async p=>{
    for(let i=0;i<90;i++){
      const m=await mode(p);
      if(m==='talk'){await p.keyboard.press('Enter');await p.waitForTimeout(20);continue}
      if(m==='modal'&&await p.locator('.bye').count()){await p.click('.bye');await p.waitForTimeout(30);continue}
      break;
    }
  };
  const visit=async(p,role)=>{
    await p.evaluate(r=>{const o=Game.objects().find(o=>o.role===r||o.kind===r);Game.walkTo(o.x,o.y)},role);
    await p.waitForFunction(()=>Game.mode!=='walk',null,{timeout:60000}).catch(()=>{throw new Error('sin llegar a '+role)});
  };
  const duel=async p=>{
    await p.evaluate(()=>{window.TESTING=true;window.BATTLE_SPEED=12});
    for(let i=0;i<3000&&await mode(p)==='battle';i++){
      await p.evaluate(()=>{
        const q=s=>document.querySelector('.cb-menu '+s+':not(:disabled)'),s=Game.state,box=document.querySelector('.cb-menu');if(!box||!box.children.length)return;
        if(q('.main')){const me=s.team.find(m=>m.hp>0);return (window.potion=s.potions&&me.hp<Battle.stats(me)[0]*.35)?q('button:nth-child(2)').click():q('.main').click()}
        if(q('[data-v=pocion]'))return q('[data-v=pocion]').click();
        const mega=q('.mega:not(.on)');if(mega)return mega.click();
        const mv=[...document.querySelectorAll('.cb-menu .mv:not(:disabled)')];if(mv.length){const v=b=>/Refugio|Gruñido|Malicioso|Danza/.test(b.textContent)?-1:(/muy eficaz/.test(b.textContent)?4:/poco|no afecta/.test(b.textContent)?0:2)+(/Normal/.test(b.textContent)?0:1);return mv.sort((a,b)=>v(b)-v(a))[0].click()}
        (q('[data-v]:not(.min)')||q('button')).click();
      });
      await p.waitForTimeout(15);
    }
  };
  // TESTING apaga los encuentros al azar para que los paseos sean repetibles.
  let p=await open({viewport:{width:1280,height:720}});await shot(p,'01-portada');
  await p.click('.gold');await shot(p,'02-afinidad');await p.click('.entry:nth-child('+(+(process.env.TIPO||0)+1)+')');
  await p.waitForTimeout(500);await shot(p,'03-plaza');
  const x=await p.evaluate(()=>Game.hero.x);await p.keyboard.down('ArrowDown');await p.waitForTimeout(500);await p.keyboard.up('ArrowDown');
  await p.waitForTimeout(300);assert(await p.evaluate(()=>Game.hero.y>12),'el teclado mueve a la viajera');
  for(const r of ['elvira','ibn','proclamation','tower','herbalist','chest','judge','house','teresa']){
    await visit(p,r);if(r==='ibn'||r==='tower'||r==='teresa'){await p.waitForTimeout(700);await shot(p,'04-'+r)}await skip(p);
  }
  await visit(p,'nuño');await skip(p);await p.waitForTimeout(80);await shot(p,'05-entrar');await p.click('.choice:nth-of-type(2)');
  await visit(p,'workshop');await p.waitForTimeout(400);await shot(p,'06-taller');
  await p.click('.spot[aria-label=Tratado]');await p.waitForTimeout(100);await shot(p,'07-tratado');await p.keyboard.press('Enter');await p.waitForTimeout(60);await p.keyboard.press('Enter');
  await p.waitForTimeout(100);await p.click('.leave');
  assert(await p.evaluate(()=>Game.state.clues.length)===8,'los ocho indicios se pueden encontrar');
  await visit(p,'llull');await skip(p);await p.waitForTimeout(100);await shot(p,'08-rueda');
  await p.click('.choice:has-text("Siete platos")');await p.click('.choice:has-text("campanada")');await p.waitForTimeout(100);await skip(p);
  assert(await p.evaluate(()=>Game.state.found[0])==='ausente','la rueda cruza dos indicios');
  await p.keyboard.press('m');await p.waitForTimeout(200);await shot(p,'09-mapa');await p.keyboard.press('Escape');
  await p.keyboard.press('Escape');await p.waitForTimeout(100);await shot(p,'10-menu');await p.click('.menu .btn');await p.waitForTimeout(100);await shot(p,'11-diario');await p.keyboard.press('Escape');await p.keyboard.press('Escape');
  await visit(p,'wild');await p.waitForTimeout(4800);await shot(p,'12-combate');await p.keyboard.press('Enter');await p.waitForTimeout(150);await shot(p,'12b-movimientos');await duel(p);
  assert(await mode(p)!=='battle','el combate salvaje termina');
  for(let n=0;n<4;n++){if(await p.evaluate(()=>Game.objects().some(o=>o.kind==='wild'))){await visit(p,'wild');await duel(p);await p.waitForTimeout(60)}await visit(p,'heal');await skip(p)}
  console.log('equipo',await p.evaluate(()=>Game.state.team.map(m=>Battle.name(m)+' '+m.lv).join(', ')));
  let tries=0;
  while(!await p.evaluate(()=>Game.state.seals)&&tries++<6){
    if(await p.evaluate(()=>Game.state.place)==='town'){await p.waitForTimeout(100);await visit(p,'nuño');await skip(p);await p.waitForTimeout(80);await p.click('.choice')}
    await p.waitForTimeout(200);if(tries===1)await shot(p,'13-aula');
    for(const d of ['d1','d2','d3'])for(let q=0;q<4&&!await p.evaluate(d=>Game.state.pupils.includes(d),d);q++){await visit(p,d);await skip(p);await p.waitForTimeout(80);if(d==='d1'&&!q&&tries===1)await shot(p,'13b-discipulo');await p.click('.choice');await p.waitForTimeout(60);await skip(p);await duel(p);await p.waitForTimeout(80);await skip(p)}
    await visit(p,'leader');await skip(p);await p.waitForTimeout(80);if(tries===1)await shot(p,'14-pregunta');await p.click('.choice:nth-of-type(2)');
    if(tries===1){await p.evaluate(()=>window.BATTLE_SPEED=1);await p.waitForTimeout(900);await shot(p,'15-vs');await p.waitForSelector('.cb.ask',{timeout:30000});await shot(p,'15-ibn')}
    await duel(p);await p.waitForTimeout(200);await skip(p);await p.waitForTimeout(150);
  }
  assert(await p.evaluate(()=>Game.state.seals)===1,'se gana el primer sello (intentos: '+tries+')');await shot(p,'16-sello');
  await p.click('.panel .gold');await p.reload();await p.click('.gold');
  assert(await p.evaluate(()=>Game.state.seals===1&&Game.state.won.aula!=null&&Game.state.clues.length===8),'la partida se conserva al volver a abrir');
  await visit(p,'elvira');await p.waitForTimeout(900);await shot(p,'17-despues');await skip(p);
  await visit(p,'heal');await skip(p);
  for(let n=0;n<6&&await p.evaluate(()=>Game.state.seals)<2;n++){
    await p.evaluate(()=>{if(Game.state.place!=='rueda')Game.travel('rueda')});await visit(p,'leader');await skip(p);await p.waitForTimeout(80);if(!n)await shot(p,'19-rueda');await p.click('.choice');await duel(p);await p.waitForTimeout(200);await skip(p);await p.waitForTimeout(150);
    if(await p.evaluate(()=>Game.state.seals)<2){await p.evaluate(()=>Game.travel('fungi'));await visit(p,'heal');await skip(p);for(let q=0;q<3;q++){await visit(p,'wild');await duel(p);await p.waitForTimeout(60)}await visit(p,'heal');await skip(p)}
  }
  assert(await p.evaluate(()=>Game.state.seals)===2,'se gana el segundo sello');await p.click('.panel .gold');
  await visit(p,'academy');await skip(p);await p.waitForTimeout(700);assert(await p.evaluate(()=>Game.state.place)==='fungi','la capilla baja a Caput Fungi');await shot(p,'20-fungi');
  for(const r of ['monja','simon','hildegarda','nudo1','nudo2','nudo3','n1','n2','n3','cofre','seta']){
    await visit(p,r);if(r==='monja'||r==='seta'||r==='simon'){await p.waitForTimeout(700);await shot(p,'21-'+r)}await skip(p);
    if(r==='monja'&&await mode(p)==='modal'){await p.click('.choice:nth-of-type(2)');await p.waitForTimeout(80)}
  }
  assert(await p.evaluate(()=>Game.state.clues.includes('clavo')&&Game.state.clues.includes('red')),'el micelio entrega los indicios de Simón y de los tres nudos');
  await visit(p,'dionisio');await p.waitForTimeout(600);await shot(p,'22-dionisio');await skip(p);await p.waitForTimeout(80);await p.click('.choice');await p.waitForTimeout(10500);await shot(p,'23-duelo');await duel(p);await p.waitForTimeout(100);await skip(p);
  console.log('Dionisio',await p.evaluate(()=>Game.state.beaten),await p.evaluate(()=>Game.state.team.map(m=>Battle.name(m)+' '+m.lv).join(', ')));
  p=await open({viewport:{width:800,height:360},hasTouch:true,isMobile:true,deviceScaleFactor:2});
  await p.tap('.gold');await p.tap('.entry');await p.waitForTimeout(500);await shot(p,'18-movil');
  const r=await p.evaluate(()=>{const q=document.querySelector('.pad').getBoundingClientRect();return[q.x+q.width*.5,q.y+q.height*.85]});
  await p.touchscreen.tap(500,200);await p.waitForTimeout(900);
  assert(await p.evaluate(()=>Game.hero.x!==17||Game.hero.y!==12),'el toque mueve a la viajera');
  assert(!errors.length,'sin errores '+errors.join(' | '));
  await b.close();
})().catch(e=>{console.error('FALLO',e.message);process.exit(1)});
