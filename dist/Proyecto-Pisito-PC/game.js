/* Prototipo de Valdálamo: título, paseo, diálogos, taller, aula, combate y guardado. */
(() => {
  'use strict';
  const $=s=>document.querySelector(s),T=24,SCALE=3,KEY='pisito-valdalamo-3';
  const stage=$('#stage'),view=$('#view'),ui=$('#ui'),modal=$('#modal'),battle=$('#battle'),toast=$('#toast'),land=$('#landscape');
  const music={travel:$('#travel'),duel:$('#duel')};
  const c=view.getContext('2d',{willReadFrequently:true});
  const town=Village.town;
  // Gimnasios. El equipo rival es [criatura, nivel]; `back` es la casilla a la que se vuelve.
  const GYMS={};
  const addGym=(id,g)=>GYMS[id]={map:Halls.maps[g.hall],paint:(c,t)=>Halls.draw(c,g.hall,t),gym:Story.gyms[g.story],from:'town',again:[],...g};
  addGym('aula',{hall:0,story:0,team:[[7,7],[14,9]],back:[15,9],host:'tomas',foe:{role:'ibn',x:13,y:5},again:Pueblo.aula.lines,lost:Pueblo.aula.lost,seal:Pueblo.seals[0]});
  addGym('rueda',{hall:1,story:1,team:[[3,11],[6,11],[4,13]],back:[13,21],host:'llull',again:Pueblo.rueda.again,lost:Pueblo.rueda.lost,seal:Pueblo.seals[1]});
  const SALAS=window.Salas?Salas.gyms.map((g,i)=>{
    const id='sala'+i;
    GYMS[id]={map:Salas.maps[i],paint:(c,t)=>Salas.draw(c,i,t),gym:g,team:g.foes,host:g.host,from:i?'town':'fungi',back:i?[9,19]:null,again:g.again,lost:g.lost,
      seal:{name:['Sello de la Sábana','Sello de la Lente'][i],mark:1+i,text:[g.leader+' reconoce tu victoria.',i?'Con esto se cierra la región alquímica. María la Judía y Paracelso esperan en el desierto y en el bosque, si aún no los has visto.':'Spinoza pule lentes en la casa del escribano. Dice que la puerta está abierta.']}};
    return id;
  }):[];
  for(const key in window.Regions||{})Regions[key].gyms.forEach((g,i)=>{
    const door=Regions[key].map.objects.find(o=>o.kind==='gym'&&o.gym===i);
    addGym(key+i,{hall:g.hall,story:g.story,team:g.foes,host:g.host,from:key,near:door,again:g.again,lost:g.lost,seal:{name:'Sello: '+Story.gyms[g.story].name,mark:i%3,text:[g.leader+' reconoce tu victoria.']}});
    GYMS[key+i].gym={...Story.gyms[g.story],leader:g.leader};
  });
  for(const id in Pueblo.aliados||{})if(GYMS[id])GYMS[id].team=[Pueblo.aliados[id],...GYMS[id].team];
  if(GYMS.sala1)GYMS.sala1.foe={role:'monja',x:13,y:5};
  for(const G of [GYMS.aula,GYMS.sala1])if(G){ const walk=G.map.walk;G.map.objects.push({x:G.foe.x,y:G.foe.y,kind:'leader'});G.map.walk=(x,y)=>walk(x,y)&&!(x===G.foe.x&&y===G.foe.y); }
  // Los discípulos cierran el paso como cualquier vecino y aparecen en el aula.
  { const M=GYMS.aula.map,walk=M.walk;for(const d of Pueblo.discipulos)M.objects.push({x:d.x,y:d.y,kind:'pupil',role:d.id});M.walk=(x,y)=>walk(x,y)&&!Pueblo.discipulos.some(d=>d.x===x&&d.y===y); }
  const region=place=>(window.Regions||{})[place];
  const STEP={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
  const KEYS={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
  const svg=d=>`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICON={
    play:svg('M4 2h3v2h2v2h2v4H9v2H7v2H4z'),map:svg('M1 3h4v10H1zM6 4h4v10H6zM11 3h4v10h-4z'),
    menu:svg('M2 3h12v2H2zM2 7h12v2H2zM2 11h12v2H2z'),close:svg('M3 2h2v2h2v2h2V4h2V2h2v2h-2v2H9v4h2v2h2v2h-2v-2H9v-2H7v2H5v2H3v-2h2v-2h2V6H5V4H3z'),
    book:svg('M2 2h5v11H2zM9 2h5v11H9zM7 3h2v11H7z'),team:svg('M6 1h4v4H6zM4 6h8v5h-2v4H6v-4H4z'),
    sound:svg('M2 6h3V4h2V2h2v12H7v-2H5v-2H2zM11 5h2v6h-2z'),home:svg('M7 2h2v2h2v2h2v2h-1v6H9v-4H7v4H4V8H3V6h2V4h2z'),
    pin:svg('M5 1h6v2h1v5h-2v3H9v4H7v-4H6V8H4V3h1z')
  };
  const clone=o=>JSON.parse(JSON.stringify(o));
  const FRESH={team:[],potions:3,flasks:8,seals:0,place:'town',x:town.start[0],y:town.start[1],dir:'down',
    talked:{},asked:{},clues:[],found:[],cleared:[],fungi:[],chest:false,chest2:false,beaten:false,won:{},regions:{},pupils:[],option:null,sound:true,clock:9,seen:{},caught:{}};

  let state=clone(FRESH),mode='title',hero={x:0,y:0,dir:'down',phase:0},buddy=null,step=null,path=[],goal=null,held=[],t=0,last=0,W=1080,cam=[0,0],
    back=null,near=null,starts=0,running=false,paused=false;

  /* ── Guardado ── */
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
  function load(){
    try{
      const s=JSON.parse(localStorage.getItem(KEY));
      if(!s||!Array.isArray(s.team)||!s.team.length)return null;
      const merged={...clone(FRESH),...s};
      if(!room(merged.place).walk(merged.x,merged.y))[merged.x,merged.y]=room(merged.place).start;
      return merged;
    }catch(e){return null}
  }
  const room=place=>GYMS[place]?GYMS[place].map:region(place)?region(place).map:place==='fungi'?Fungi.map:town;
  const here=()=>room(state.place);

  /* ── Música ── */
  function play(name){
    for(const k in music){
      const a=music[k];a.volume=.42;
      if(k===name&&state.sound&&!paused)a.play().catch(()=>{});
      else{a.pause();if(k==='duel')a.currentTime=0;}
    }
    play.now=name;
  }

  /* ── Ventanas ── */
  const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
  function button(label,cls,run){const b=el('button',cls,label);b.type='button';b.onclick=e=>{e.stopPropagation();run()};return b}
  function shut(){modal.textContent='';back=null;if(mode==='modal')mode='walk';hud()}
  const pxIcon=(paths)=>`<svg class="mico" viewBox="0 0 16 16" aria-hidden="true">${paths}</svg>`;
  const MENU_ICO={
    diary:pxIcon('<path fill="#1c1e26" d="M2 1h11v14H2z"/><path fill="#e8c878" d="M3 2h9v12H3z"/><path fill="#b88438" d="M3 2h2v12H3z"/><path fill="#fff4d0" d="M6 4h5v2H6zm0 4h5v1H6zm0 2h4v1H6z"/><path fill="#d84038" d="M10 12h2v3h-2z"/>'),
    team:pxIcon('<path fill="#1c1e26" d="M5 1h6v1h2v1h1v2h1v6h-1v2h-1v1h-2v1H5v-1H3v-1H2v-2H1V5h1V3h1V2h2z"/><path fill="#f04438" d="M5 2h6v1h2v2h1v2H2V5h1V3h2z"/><path fill="#ff8478" d="M5 3h3v1H4v1H3V4h2z"/><path fill="#f4f8ff" d="M2 9h12v2h-1v2h-2v1H5v-1H3v-2H2z"/><path fill="#c8d2e2" d="M3 11h10v1h-2v1H5v-1H3z"/><path fill="#1c1e26" d="M2 7h12v2H2zM6 5h4v6H6z"/><path fill="#ffffff" d="M7 6h2v4H7z"/>'),
    dex:pxIcon('<path fill="#1c1e26" d="M2 1h12v14H2z"/><path fill="#d83844" d="M3 2h10v12H3z"/><path fill="#f86870" d="M3 2h10v2H3z"/><path fill="#1c1e26" d="M4 3h4v4H4z"/><path fill="#48d8ff" d="M5 4h2v2H5z"/><path fill="#d8ffff" d="M5 4h1v1H5z"/><path fill="#f8d040" d="M9 3h1v1H9z"/><path fill="#58d868" d="M11 3h1v1h-1z"/><path fill="#28344c" d="M4 8h8v5H4z"/><path fill="#78c4f8" d="M5 9h6v3H5z"/>'),
    map:pxIcon('<path fill="#1c1e26" d="M1 2h14v12H1z"/><path fill="#f4e6b8" d="M2 3h12v10H2z"/><path fill="#58b868" d="M3 4h4v5H3zm6 3h4v5H9z"/><path fill="#4898e8" d="M7 4h3v4H7zm-4 5h5v3H3z"/><path fill="#e84838" d="M10 4h2v2h-2z"/>'),
    sound:pxIcon('<path fill="#1c1e26" d="M1 5h4V3h2V1h3v14H7v-2H5v-2H1z"/><path fill="#58a8f8" d="M2 6h4V4h2V2h1v12H8v-2H6v-2H2z"/><path fill="#a8dcff" d="M3 6h3v2H3z"/><path fill="#f8c840" d="M11 5h2v6h-2zm3-2h1v10h-1z"/>'),
    travel:pxIcon('<path fill="#1c1e26" d="M4 1h8v1h2v2h1v8h-1v2h-2v1H4v-1H2v-2H1V4h1V2h2z"/><path fill="#3888e0" d="M4 2h8v2h2v8h-2v2H4v-2H2V4h2z"/><path fill="#88d4ff" d="M5 3h6v2h2v6h-2v2H5v-2H3V5h2z"/><path fill="#f04438" d="M7 4h2v4H7z"/><path fill="#f4f8ff" d="M7 8h2v4H7z"/>'),
    home:pxIcon('<path fill="#1c1e26" d="M7 1h2v1h2v2h2v2h2v2h-2v7H3V8H1V6h2V4h2V2h2z"/><path fill="#d84840" d="M7 2h2v2h2v2h2v1H3V6h2V4h2z"/><path fill="#f4e8c8" d="M4 7h8v7H4z"/><path fill="#684830" d="M6 10h4v4H6z"/>'),
    speed:pxIcon('<path fill="#1c1e26" d="M1 2h14v12H1z"/><path fill="#485c88" d="M2 3h12v10H2z"/><path fill="#88d8ff" d="M3 4h10v4H3z"/><path fill="#f8c840" d="M4 9h3v3H4z"/><path fill="#58e078" d="M9 10h1v1H9zm2-1h1v1h-1z"/>')
  };
  function panel(title,cancel=shut){
    modal.textContent='';if(mode==='walk')mode='modal';
    const shade=el('div','shade'),p=el('div','panel'),h=el('div','header');
    h.append(el('h2','',title));if(cancel)h.append(button(ICON.close,'icon',cancel));h.lastChild.ariaLabel='Cerrar';
    p.append(h);shade.append(p);modal.append(shade);
    if(cancel)shade.onclick=e=>{if(e.target===shade)cancel()};
    back=cancel;hud();
    return p;
  }
  function note(text){toast.textContent=text;clearTimeout(note.id);note.id=setTimeout(()=>toast.textContent='',2600)}

  // Asocia un hablante con su figura para mostrar un retrato estilo Pokémon Añil junto al diálogo.
  const PORTRAITS=[['ibn jald','ibn'],['elvira','elvira'],['nuño','nuño'],['teresa de jes','monja'],['teresa','teresa'],['niña con capa','teresa'],['ramon llull','llull'],['llull','llull'],['tomás','tomas'],['herbolaria','herbalist'],['spinoza','spinoza'],['kant','kant'],['hegel','hegel'],['marx','marx'],['faraday','faraday'],['marta','marta'],['goethe','goethe'],['criada','criada'],['freud','freud'],['spielrein','spielrein'],['jung','jung'],['deleuze','deleuze'],['guattari','guattari'],['nick land','land'],['repartidora','repartidora'],['vigilante','vigilante']];
  function speakerRole(name){
    if(!name||!window.Figures||!Figures.bust)return null;
    const s=String(name).toLowerCase();
    const hit=PORTRAITS.find(([k])=>s.includes(k));
    return hit&&Figures.has(hit[1])?hit[1]:null;
  }

  // Escribe una conversación. Cada línea es [nombre, texto].
  function talk(lines){
    return new Promise(done=>{
      mode='talk';hud();let i=0,shown=0,timer=0;
      modal.textContent='';
      const shade=el('div','shade speaking'),box=el('button','talk'),who=el('span','who'),port=el('canvas','portrait'),text=el('span','dlg-text'),more=el('span','more',ICON.play);
      port.width=96;port.height=96;
      box.type='button';box.append(who,port,text,more);shade.append(box);modal.append(shade);
      const finish=()=>{clearInterval(timer);shown=lines[i][1].length;text.textContent=lines[i][1];more.hidden=false};
      const show=()=>{
        const spk=lines[i][0],role=speakerRole(spk);
        who.textContent=spk;who.hidden=!spk;
        if(role){Figures.bust(port.getContext('2d'),role,96,96);port.hidden=false;box.classList.add('has-port')}
        else{port.hidden=true;box.classList.remove('has-port')}
        shown=0;more.hidden=true;text.textContent='';clearInterval(timer);
        timer=setInterval(()=>{shown+=2;text.textContent=lines[i][1].slice(0,shown);if(shown>=lines[i][1].length)finish()},22);
      };
      const next=()=>{if(shown<lines[i][1].length)return finish();if(++i<lines.length)return show();clearInterval(timer);modal.textContent='';mode='walk';talk.next=null;hud();done()};
      shade.onclick=next;talk.next=next;show();
    });
  }
  // Una línea puede traer su propio hablante: [nombre, texto].
  const say=(name,texts)=>talk([].concat(texts).map(x=>Array.isArray(x)?x:[name,x]));
  // Preguntas opcionales tras una conversación; las ya hechas quedan marcadas.
  async function chat(T,key){
    if(!T.ask)return;
    for(;;){
      const i=await choose(T.name,[...T.ask.map((q,n)=>(state.asked[key+n]?'<span class="dim">✓</span> ':'')+q.q),'Despedirse'],null,true);
      if(i===T.ask.length)return;
      const q=T.ask[i];await say(T.name,q.a);state.asked[key+i]=1;learn(q.clue);save();
    }
  }
  function choose(title,options,hint,leave){
    return new Promise(done=>{
      const p=panel(title,null);if(hint)p.append(el('p','dim',hint));
      const pick=i=>{modal.textContent='';back=null;mode='walk';done(i)};
      options.forEach((o,i)=>p.append(button(o,'choice'+(leave&&i===options.length-1?' bye':''),()=>pick(i))));
      if(leave)back=()=>pick(options.length-1);
      focusFirst();
    });
  }
  const focusFirst=()=>{const b=modal.querySelector('.choice,.entry,.btn');if(b&&matchMedia('(pointer:fine)').matches)b.focus()};

  /* ── Título ── */
  function title(){
    mode='title';state=load()||clone(FRESH);land.hidden=false;view.hidden=true;battle.hidden=true;modal.textContent='';back=null;
    ui.innerHTML='';
    const cover=el('div','cover'),chapter=el('div','center chapter'),start=el('div','center start');
    chapter.append(el('div','ornament','Edición Añil'),el('h1','','Valdálamo'),el('div','ornament','Caput Corvi'));
    if(state.team.length){
      start.append(button(ICON.play+'Continuar','btn gold',enter),button('Nueva partida','secondary',()=>{
        const p=panel('¿Empezar de cero?',()=>{modal.textContent='';back=null});
        p.append(el('p','','Se borrará la partida guardada.'),button('Borrar y empezar','choice',()=>{modal.textContent='';state=clone(FRESH);affinity()}));
      }));
      start.classList.add('saved');
    }else start.append(button(ICON.play+'Empezar','btn gold',affinity));
    cover.append(chapter,start);ui.append(cover);
  }
  function affinity(){
    const p=panel('Elige compañía',()=>{modal.textContent='';back=null;title()});
const row=el('div','selects');
    Battle.STARTERS.forEach((sp,i)=>{
      const b=button('','entry',()=>{state.team=[Battle.make(sp,5)];state.caught[sp]=state.seen[sp]=1;modal.textContent='';enter();if(!window.TESTING)talk(Pueblo.intro)}),k=el('canvas');
      k.width=k.height=126;Creatures.draw(k.getContext('2d'),sp,63,63,126,0);
      b.append(k,el('span','',Battle.SPECIES[sp].n),el('div','',Battle.chip(Battle.SPECIES[sp].t[0])),el('small','',['Lenta y resistente','Rápido y nervioso','Equilibrado y sereno'][i]));row.append(b);
    });
    p.append(row);focusFirst();
  }
  function placeBuddy(){
    const [dx,dy]=STEP[hero.dir]||[0,1];
    const cand=[[hero.x-dx,hero.y-dy],[hero.x,hero.y+1],[hero.x-1,hero.y],[hero.x+1,hero.y],[hero.x,hero.y-1]].find(([x,y])=>open(x,y));
    const [bx,by]=cand||[hero.x,hero.y];
    buddy={x:bx,y:by,fromX:bx,fromY:by,toX:bx,toY:by,face:hero.dir==='right'};
  }
  function enter(){
    land.hidden=true;view.hidden=false;mode='walk';back=null;
    hero={x:state.x,y:state.y,dir:state.dir,phase:0};placeBuddy();step=null;path=[];goal=null;held=[];
    ui.innerHTML='';
    const place=el('div','location badge',ICON.pin+'<span><small></small><b></b></span>'),party=el('div','party-hud'),bar=el('div','toolbar');
    const map=button(ICON.map,'icon',openMap),menu=button(ICON.menu,'icon',openMenu);map.ariaLabel='Mapa';menu.ariaLabel='Menú';
    bar.append(map,menu);
    near=el('div','');near.id='near';near.hidden=true;
    const pad=el('div','pad'),act=button('A','',act_);act.id='action';act.ariaLabel='Interactuar';
    ['up','right','down','left'].forEach(d=>{
      const k=el('div','',ICON.play);pad.append(k);k.dataset.dir=d;
    });
    const hold=e=>{
      e.preventDefault();const r=pad.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      const d=Math.abs(x)>Math.abs(y)?(x>0?'right':'left'):(y>0?'down':'up');
      held=[d];path=[];goal=null;[...pad.children].forEach(k=>k.classList.toggle('on',k.dataset.dir===d));
    };
    const free=()=>{held=[];[...pad.children].forEach(k=>k.classList.remove('on'))};
    pad.onpointerdown=e=>{try{pad.setPointerCapture(e.pointerId)}catch(_){}hold(e)};pad.onpointermove=e=>{if(held.length)hold(e)};
    pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=free;
    ui.append(place,party,bar,near,pad,act);
    play('travel');save();hud();
    if(!starts++&&!Object.keys(state.talked).length)note(matchMedia('(pointer:coarse)').matches?'Toca el suelo para caminar':'Muévete con las flechas y habla con E');
  }
  function hud(){
    const b=ui.querySelector('.location'),ph=ui.querySelector('.party-hud');if(!b)return;
    b.querySelector('b').textContent=GYMS[state.place]?GYMS[state.place].gym.name:region(state.place)?region(state.place).name:state.place==='fungi'?'Caput Fungi':'Caput Corvi';
    b.querySelector('small').textContent=(isNight()?'Noche · ':hour()<8?'Alba · ':hour()>=18?'Ocaso · ':'Día · ')+(state.seals?`Sellos ${state.seals}`:`Indicios ${state.clues.length} de ${Object.keys(Pueblo.clues).length}`);
    if(ph){
      ph.innerHTML=Array.from({length:6},(_,i)=>{const m=state.team[i];return `<i class="${!m?'empty':m.hp>0?'ok':'ko'}" title="${m?Battle.name(m):''}"></i>`}).join('');
      ph.hidden=mode!=='walk';
    }
    for(const e of [b,ui.querySelector('.toolbar')])e.hidden=mode!=='walk';
    if(mode!=='walk')near.hidden=true;
  }

  /* ── Paneles ── */
  function openMenu(){
    const p=panel('Menú'),m=el('div','menu');
    m.append(
      button(MENU_ICO.dex+'Pokédex','btn',openDex),
      button(MENU_ICO.team+'Equipo','btn',openTeam),
      button(MENU_ICO.diary+'Diario','btn',openDiary),
      button(MENU_ICO.map+'Mapa','btn',openMap),
      button(MENU_ICO.travel+'Viajar','btn',openTravel),
      button(MENU_ICO.sound+(state.sound?'Música sí':'Música no'),'btn',()=>{state.sound=!state.sound;play('travel');save();openMenu()}),
      button(MENU_ICO.speed+'Combate ×'+(state.fast?2:1),'btn',()=>{state.fast=!state.fast;save();openMenu()}),
      button(MENU_ICO.home+'Portada','btn',()=>{save();for(const k in music)music[k].pause();title()})
    );
    p.append(m);p.parentNode.classList.add('side');focusFirst();
  }
  function openDex(){
    const p=panel('Pokédex',openMenu),list=el('div','list'),have=Object.keys(state.seen).filter(k=>Dex.NOTES[k]).length,got=Object.keys(state.caught).filter(k=>Dex.NOTES[k]).length;p.style.width='900px';p.classList.add('dex-screen');
    p.append(el('p','dim',`Vistos ${have} de ${Dex.total}. Capturados ${got}. Cada uno trae una nota.`));
    for(const id in Dex.ZONES){const Z=Dex.ZONES[id];list.append(button(Z.name+`<small>${Z.theme} · ${Z.list.filter(k=>state.seen[k]).length}/${Z.list.length}</small>`,'choice',()=>dexZone(id)))}
    p.append(list);focusFirst();
  }
  function dexZone(id){
    const Z=Dex.ZONES[id],p=panel(Z.name,openDex),list=el('div','notes scroll dex-list');p.style.width='920px';p.classList.add('dex-screen');
    for(const k of Z.list){
      const S=Battle.SPECIES[k],row=el('div','dex-row'+(state.seen[k]?' seen':''));
      if(state.seen[k]){
        const cv=el('canvas');cv.width=cv.height=64;Creatures.draw(cv.getContext('2d'),k,32,32,k>=1000?78:58,0);
        const body=el('div','dex-body',`<div class="dex-head"><b>#${S.dex} ${S.n}</b> ${S.t.map(Battle.chip).join(' ')} ${state.caught[k]?'<em class="got">● Capturado</em>':''}</div><p>${Dex.NOTES[k]}</p>`);
        row.append(cv,body);
      }else{
        row.innerHTML=`<div class="dex-q">?</div><div class="dex-body"><b>#${S.dex} ?????</b><p class="dim">Se esconde por esta zona.</p></div>`;
      }
      list.append(row);
    }
    p.append(list);
  }
  function openTravel(){
    const p=panel('Viajar',openMenu);
    p.append(el('p','dim','En la partida final cada región se abrirá al acabar la anterior. Aquí podéis visitarlas ya.'));
    const go=(name,place,small)=>p.append(button(name+'<small>'+small+'</small>','choice',()=>{shut();if(state.place!==place)travel(place)}));
    go('Valdálamo','town','Alquimia · niveles 4 a 20');
    go('Ruta de los Tres Reinos','desierto','Desierto · niveles 8 a 13');go('Bosque del Castillo','bosque','Alquimia · niveles 7 a 18');go('Templos Celestes','cielo','Zona de altura · niveles 17 a 24');
    if(region('bronce'))go('Puerto Bronce','bronce','Vapor · niveles 14 a 24');
    if(region('prisma'))go('Distrito Prisma','prisma','Ciberpunk · niveles 22 a 32');
    focusFirst();
  }
  function openDiary(){
    const p=panel('Diario',openMenu),list=el('div','notes'),goal=state.won.aula!=null?'La Capilla del Cuervo baja a Caput Fungi. Ramon Llull también quiere verte.':state.pupils.length?`Aula del Cuervo: convence a los discípulos (${state.pupils.length} de 3) y habla con Ibn Jaldún.`:state.clues.length<3?'Pregunta por el pueblo qué le pasó a Inés.':'Habla con Nuño para entrar en el Aula del Cuervo.';list.append(el('div','','<b>Ahora.</b> '+goal));p.style.width='880px';
    for(const id of state.clues){const [a,b]=Pueblo.clues[id];list.append(el('div','',`<b>${a}.</b> ${b}`))}
    for(const id of state.found){const f=Pueblo.crossings.find(x=>x.id===id);list.append(el('div','',`<b>Conclusión.</b> ${f.title}.`))}
    for(const id in state.won)if(GYMS[id]){const g=GYMS[id].gym,o=state.won[id];list.append(el('div','',`<b>${g.options[o]}.</b> ${g.after[o]}`))}
    if(list.children.length===1)list.append(el('div','','Aún no has anotado nada. Los vecinos con una marca dorada tienen algo que contar.'));
    list.classList.add('scroll');p.append(list);
  }
  function openTeam(){
    const p=panel('Equipo',openMenu),row=el('div','crew');p.style.width='940px';p.classList.add('party-screen');
    state.team.forEach((m,i)=>{
      const maxHp=Battle.stats(m)[0],pct=Math.max(0,Math.min(100,m.hp/maxHp*100)),cls=pct>50?'':pct>20?' mid':' low';
      const prev=m.lv**3,next=(m.lv+1)**3,xpPct=Math.max(0,Math.min(100,(m.xp-prev)/(next-prev)*100));
      const b=button('','entry'+(i===0?' lead':'')+(m.hp<=0?' fainted':''),()=>{state.team.unshift(state.team.splice(i,1)[0]);save();openTeam()}),k=el('canvas');
      k.width=k.height=96;Creatures.draw(k.getContext('2d'),m.sp,48,48,88,0);
      const ball=el('span','pball');
      const lv=el('span','plv',`Nv.${m.lv}`);
      const head=el('div','phead',`<b>${Battle.name(m)}</b><span class="ptypes">${Battle.SPECIES[m.sp].t.map(Battle.chip).join('')}</span>`);
      const bars=el('div','mbars',`<div class="mhp-row"><span class="hp-lbl">PS</span><div class="mhp${cls}"><i style="width:${pct}%"></i></div></div><div class="mxp"><i style="width:${xpPct}%"></i></div>`);
      const foot=el('div','pfoot',`<small>${Battle.NATURES[m.nat||0]}${Battle.SPECIES[m.sp].ab?' · '+Battle.ABILITIES[Battle.SPECIES[m.sp].ab][0]:''}</small><span class="php">${m.hp}/${maxHp}</span><span class="ebadge">E</span>`);
      b.append(ball,k,lv,head,bars,foot);row.append(b);
    });
    const bar=el('div','party-bar');
    bar.append(el('div','party-msg',`Elige un Pokémon. <small>Pociones: ${state.potions} · Redomas: ${state.flasks}</small>`),button('SALIR','party-exit',openMenu));
    p.append(row,bar);focusFirst();
  }
  const PLACES=[['Plaza',17,12],['Aula del Cuervo',15,9],['Torre de la campana',29,6],['Taller',21,19],['Rueda de Llull',13,21],['Caput Fungi',6,9],['Herbolaria',29,15]];
  function openMap(){
    if(state.place!=='town'){note(state.place==='fungi'?'Aquí abajo no hay mapa. Sigue los pulsos':'Sal para ver el mapa');return}
    const p=panel('Valdálamo'),row=el('div','row'),k=el('canvas','mapview'),legend=el('div','stack legend');
    k.width=864;k.height=624;const g=k.getContext('2d');Village.draw(g,t,scene(),hero);
    Retro.apply(g,864,624,palette(),tint());
    g.fillStyle='#211b2c';g.fillRect(hero.x*T+3,hero.y*T-32,18,18);g.fillStyle='#ff5949';g.fillRect(hero.x*T+6,hero.y*T-29,12,12);
    k.onclick=e=>{const r=k.getBoundingClientRect();shut();walkTo(Math.floor((e.clientX-r.left)/r.width*36),Math.floor((e.clientY-r.top)/r.height*26))};
    PLACES.forEach(([name,x,y])=>legend.append(button(name,'btn',()=>{shut();walkTo(x,y)})));
    row.append(k,legend);p.append(row);
  }

  /* ── Mundo ── */
  const known=o=>state.talked[o.role];
  function fresh(o){
    if(o.kind==='heal'||o.kind==='wild')return false;
    if(o.role==='academy')return !state.talked.fungi;
    if(o.role==='chest')return !state.chest;
    if(o.role==='llull')return !known(o)||pairsLeft();
    return !known(o)||(state.option!=null&&Pueblo.people[o.role]&&known(o)<2);
  }
  const pairsLeft=()=>Pueblo.crossings.some(f=>!state.found.includes(f.id)&&f.pairs.some(p=>p.split('+').every(k=>state.clues.includes(k))));
  const hour=()=>state.clock%24,isNight=()=>hour()>=20||hour()<6;
  // Tono exterior: amanecer, ocaso y noche. Los interiores y el Distrito Prisma no cambian.
  const TINT={alba:[1,.84,.88],ocaso:[1,.78,.62],noche:[.5,.6,.95]};
  function tint(){
    const p=state.place,h=hour();if(GYMS[p]||p==='fungi'||p==='prisma'||p==='cielo')return null;
    return isNight()?p==='town'?null:TINT.noche:h<8?TINT.alba:h>=18?TINT.ocaso:null;
  }
  const palette=()=>GYMS[state.place]?'sala':state.place==='town'&&isNight()?'noche':state.place;
  const scene=()=>({night:isNight(),seals:state.seals,chest:state.chest,cleared:state.cleared,fresh});
  const cleared=()=>region(state.place)?(state.regions[state.place]??={cleared:[]}).cleared:state.place==='fungi'?state.fungi:state.cleared;
  function objects(){
    return here().objects.map((o,i)=>({...o,i})).filter(o=>!(o.kind==='wild'&&cleared().includes(o.i)));
  }
  // Las casillas de un emblema vencido quedan libres; el mapa las tenía ocupadas.
  const occupied=(x,y)=>objects().some(o=>o.x===x&&o.y===y);
  const freed=new Set(town.objects.filter(o=>o.kind==='wild').map(o=>o.x+','+o.y));
  function open(x,y){
    if(here().walk(x,y))return !occupied(x,y);
    return state.place==='town'&&freed.has(x+','+y)&&!occupied(x,y);
  }
  function route(tx,ty,adjacent){
    const start=[Math.round(hero.x),Math.round(hero.y)],seen=new Map([[start+'',null]]),queue=[start];
    let best=null,score=1e9;
    while(queue.length){
      const n=queue.shift(),d=Math.abs(n[0]-tx)+Math.abs(n[1]-ty);
      if(d<score){score=d;best=n}
      if(d<=(adjacent?1:0))break;
      for(const k in STEP){const m=[n[0]+STEP[k][0],n[1]+STEP[k][1]];if(!seen.has(m+'')&&open(...m)){seen.set(m+'',n);queue.push(m)}}
    }
    const out=[];for(let n=best;n&&n+''!==start+'';n=seen.get(n+''))out.unshift(n);
    return {out,score};
  }
  function walkTo(x,y){
    if(mode!=='walk')return;
    const target=objects().find(o=>o.x===x&&o.y===y)||objects().find(o=>o.x===x&&o.y===y+1);
    const r=target?route(target.x,target.y,true):route(x,y,false);
    path=r.out;goal=target&&r.score<=1?target:null;
    if(!path.length&&goal)arrive();
  }
  function face(o){const x=o.x-Math.round(hero.x),y=o.y-Math.round(hero.y);hero.dir=Math.abs(x)>Math.abs(y)?(x>0?'right':'left'):(y>0?'down':'up')}
  function arrive(){const g=goal;goal=null;if(g){face(g);interact(g)}}
  function reachable(){
    const x=Math.round(hero.x),y=Math.round(hero.y),[dx,dy]=STEP[hero.dir],list=objects();
    return list.find(o=>o.x===x+dx&&o.y===y+dy)||list.find(o=>Math.abs(o.x-x)+Math.abs(o.y-y)===1);
  }
  function act_(){
    if(mode==='talk')return talk.next&&talk.next();
    if(mode!=='walk'||step)return;
    const o=reachable();if(o){face(o);interact(o)}
  }
  function label(o){
    if(o.kind==='exit')return 'Salir';if(o.kind==='leader')return 'Hablar con '+(state.place!=='aula'?GYMS[state.place].gym.leader:o.x===13?'Ibn Jaldún':'Tomás');
    if(o.kind==='pupil')return 'Hablar con '+Pueblo.discipulos.find(d=>d.id===o.role).name;
    if(o.kind==='gym')return GYMS[state.place+o.gym].gym.name;if(region(state.place)&&o.kind==='heal')return 'Descansar';if(o.kind==='note')return 'Examinar';
    if(o.kind==='heal')return state.place==='fungi'?'Tocar la seta':'Beber del pozo';if(o.kind==='wild')return Battle.SPECIES[o.sp??o.id].n;
    if(o.role==='academy')return 'Bajar a Caput Fungi';if(o.kind==='chest')return 'Abrir el cofre';if(o.role==='workshop')return 'Entrar en el taller';
    if(o.role==='llull')return 'Hablar con Llull';if(o.role==='dionisio')return 'Hablar con el encapuchado';if(o.role==='monja')return 'Hablar con Teresa';
    if(o.role==='judge'&&SALAS[1]&&state.won.sala0!=null)return 'Taller de lentes';
    const f=state.place==='fungi'&&Pueblo.fungi;if(f&&o.kind==='nudo')return 'Poner la mano';if(f&&f[o.role]&&f[o.role].name)return 'Hablar con '+f[o.role].name;
    const p=region(state.place)&&o.kind==='neighbor'?region(state.place).talk[o.role]:Pueblo.people[o.role];return p?'Hablar con '+p.name:'Examinar';
  }

  /* ── Encuentros ── */
  function learn(id){
    if(!id||state.clues.includes(id))return;
    state.clues.push(id);note('Nuevo indicio: '+Pueblo.clues[id][0]);
  }
  async function interact(o){
    held=[];path=[];goal=null;
    if(state.place==='fungi'&&o.kind!=='exit'&&o.kind!=='wild')return below(o);
    if(o.kind==='exit')return travel(GYMS[state.place]?GYMS[state.place].from:'town');
    if(o.kind==='note'&&o.text)return say('Inscripción',o.text);
    if(region(state.place)&&o.kind!=='wild')return abroad(o);
    if(o.kind==='leader')return trial();
    if(o.kind==='pupil')return pupil(Pueblo.discipulos.find(d=>d.id===o.role));
    if(o.kind==='heal'){
      state.team.forEach(Battle.heal);state.cleared=[];state.flasks=Math.max(state.flasks,5);save();
      return say('Pozo','El agua está helada. Tu equipo se recupera del todo.');
    }
    if(o.kind==='wild'){
      const lv=o.lv||(state.place==='fungi'?9:4)+Math.floor(Math.random()*3);
      return fight({leader:'',foes:[[o.sp??o.id,lv]]},result=>{if(result==='won'||result==='caught')cleared().push(o.i)});
    }
    if(o.role==='academy'){
      if(!state.talked.fungi){await say('Capilla del cuervo',Pueblo.fungi.enter);state.talked.fungi=1}
      return travel('fungi');
    }
    if(o.role==='chest'){
      if(state.chest)return say('Cofre','Está vacío. Huele a cera.');
      state.chest=true;state.potions+=2;state.flasks+=5;save();return say('Cofre',Pueblo.chest);
    }
    if(o.role==='workshop')return workshop();
    if(o.role==='llull')return llull();
    if(o.role==='judge'&&SALAS[1]&&state.won.sala0!=null)return travel('sala1');
    const p=Pueblo.people[o.role]||Pueblo.things[o.role];if(!p)return;
    const seen=known(o)||0,won=state.option!=null&&p.won;
    await say(p.name,!seen?p.first:won?p.won[state.option]:p.night&&isNight()?p.night:p.again);
    state.talked[o.role]=won&&seen?2:1;learn(p.clue);save();await chat(p,o.role);hud();
    if(o.role==='nuño'&&!state.seals&&await choose('¿Entrar en el Aula del Cuervo?',['Entrar','Todavía no'])===0)travel('aula');
  }
  // Casilla libre junto a un objeto del mapa actual, para salir de un edificio.
  const beside=o=>Object.values(STEP).map(([a,b])=>[o.x+a,o.y+b]).find(([x,y])=>here().walk(x,y))||here().start;
  async function abroad(o){
    const R=region(state.place),key=state.place+':'+o.role,T=R.talk[o.role];
    if(o.kind==='heal'){state.team.forEach(Battle.heal);cleared().length=0;state.flasks=Math.max(state.flasks,5);save();if(!T)return say('','Tu equipo se recupera del todo.')}
    if(o.kind==='gym')return travel(state.place+o.gym);
    if(!T)return;
    await say(T.name,!state.talked[key]||!T.again?T.first:T.night&&isNight()?T.night:T.again);state.talked[key]=1;save();await chat(T,key);
  }
  function travel(place){
    const from=state.place;state.place=place;
    const G=GYMS[from];
    [state.x,state.y]=G&&G.from===place?G.back||beside(G.near||Fungi.map.objects.find(o=>o.role==='monja')):place==='town'&&from==='fungi'?[6,9]:room(place).start;
    if(!open(state.x,state.y))[state.x,state.y]=room(place).start;
    state.dir=place==='town'?'down':'up';hero={x:state.x,y:state.y,dir:state.dir,phase:0};placeBuddy();step=null;path=[];save();mode='walk';hud();
  }
  async function below(o){
    const F=Pueblo.fungi;
    if(o.kind==='heal'){state.team.forEach(Battle.heal);state.fungi=[];save();return say('Seta grande',F.seta)}
    if(o.kind==='chest'){if(state.chest2)return say('Cofre','Solo quedan esporas.');state.chest2=true;state.potions+=3;state.flasks+=5;save();return say('Cofre',F.chest)}
    if(o.kind==='note')return talk([F.notes[o.role]]);
    if(o.kind==='nudo'){
      const N=F.nudos[o.role],first=!known(o);await say('',first?N.a:F.nudoAgain);state.talked[o.role]=1;save();
      if(first&&Object.keys(F.nudos).every(k=>state.talked[k])){await say('',F.todos);learn('red');state.potions+=2;save()}
      return;
    }
    if(o.role==='simon'||o.role==='hildegarda'){
      const N=F[o.role];await say(N.name,!known(o)?N.first:N.done&&state.clues.includes('red')?N.done:N.again);state.talked[o.role]=1;learn(N.clue);save();return chat(N,o.role);
    }
    if(o.role==='monja'){
      await say(F.monja.name,known(o)?F.monja.again:F.monja.first);state.talked.monja=1;save();await chat(F.monja,'monja');
      if(SALAS[0]&&state.seals&&await choose('Teresa de Jesús',['Entrar en su celda','Todavía no'])===0)travel('sala0');
      return;
    }
    const D=F.dionisio;
    if(state.beaten)return say(D.name,D.won[1]);
    await say(D.name,state.clues.includes('red')&&!state.asked.red?D.red:known(o)?D.first[3]:D.first);if(state.clues.includes('red'))state.asked.red=1;state.talked.dionisio=1;save();
    const pick=await choose(D.ask,D.options,'Es el combate más difícil de esta entrega. Conviene llevar varios tipos y pociones.');
    if(pick===2){mode='walk';hud();return}
    fight({leader:D.name,foes:[[1302,13],[6,14],[4,15],[5,16]],elite:true,negative:true,option:pick},async result=>{
      if(result==='won'){state.beaten=true;save();await say(D.name,D.won)}
      else if(result==='lost')await say(D.name,D.lost);
    });
  }
  async function llull(){
    const L=Pueblo.llull;
    if(state.seals&&state.won.rueda==null){
      const go=await choose('Ramon Llull',['Entrar en la Rueda de las Razones','Cruzar indicios','Nada, gracias']);
      if(go===0)return travel('rueda');if(go===2){mode='walk';hud();return}
    }
    if(!state.talked.llull){await say(L.name,L.first);state.talked.llull=1;save()}
    if(state.found.length===Pueblo.crossings.length)return say(L.name,L.all);
    if(state.clues.length<2)return say(L.name,L.need);
    const pick=[];
    const p=panel('La rueda de Llull');p.style.width='900px';
    p.append(el('p','dim','Elige dos indicios que creas relacionados.'));
    const list=el('div','list');
    state.clues.forEach(id=>{
      const b=button(Pueblo.clues[id][0],'choice',async()=>{
        const k=pick.indexOf(id);if(k>=0)pick.splice(k,1);else pick.push(id);b.classList.toggle('gold');
        if(pick.length<2)return;
        const pair=pick.sort().join('+');
        const hit=Pueblo.crossings.find(f=>f.pairs.some(x=>x.split('+').sort().join('+')===pair));shut();
        if(!hit){await say(L.name,L.miss[Math.floor(Math.random()*3)]);return}
        const first=!state.found.includes(hit.id);
        await say(L.name,first?hit.lines:'Eso ya lo hemos girado. '+hit.title+'.');
        if(first){state.found.push(hit.id);state.potions++;save();note(hit.title+'. Recibes una poción')}
        hud();
      });
      list.append(b);
    });
    p.append(list);focusFirst();
  }
  function workshop(){
    mode='modal';hud();near.hidden=true;modal.textContent='';
    const room=el('div','workshop');
    const leave=button('Salir del taller','btn leave',shut);
    for(const o of Pueblo.workshop){
      const b=button('<i></i>','spot',async()=>{
        room.classList.add('quiet');
        await new Promise(done=>{
          let i=0;const box=el('button','talk'),text=el('span','',''),more=el('span','more',ICON.play);
          box.type='button';box.append(el('span','who',o.name),text,more);
          const next=()=>{if(i>=o.text.length){box.remove();talk.next=null;back=shut;return done()}text.textContent=o.text[i++]};
          talk.next=next;box.onclick=e=>{e.stopPropagation();next()};back=next;room.append(box);next();
        });
        room.classList.remove('quiet');b.classList.add('seen');
        state.talked['w:'+o.name]=1;learn(o.clue);save();
      });
      b.ariaLabel=o.name;b.style.left=o.x+'%';b.style.top=o.y+'%';if(state.talked['w:'+o.name])b.classList.add('seen');
      room.append(b);
    }
    room.append(leave);modal.append(room);back=shut;state.talked.workshop=1;save();
  }
  // Misma figura con otra ropa: solo cambian los verdes y azules, no la piel.
  function dyed(d){
    if(dyed[d.id])return dyed[d.id];
    const k=el('canvas');k.width=48;k.height=52;const g=k.getContext('2d');Figures.draw(g,d.base||'ibn',24,48);const img=g.getImageData(0,0,48,52),q=img.data;
    for(let i=0;i<q.length;i+=4){const top=Math.max(q[i+1],q[i+2]);if(q[i+3]&&q[i]<top-15&&top>50)for(let j=0;j<3;j++)q[i+j]=Math.min(255,d.dye[j]*top/140)}
    g.putImageData(img,0,0);return dyed[d.id]=k;
  }
  async function pupil(d){
    if(state.pupils.includes(d.id))return say(d.name,d.again);
    await say(d.name,d.first);const pick=await choose(d.ask,d.options,'Si aciertas, tu equipo sale con más defensa. Si no, su criatura sale con más ataque.'),good=pick===d.good;
    await say(d.name,good?d.right:d.wrong);
    fight({leader:d.name,foes:d.foe,indoors:true,boost:good?1:-1},async result=>{
      if(result!=='won'){if(result==='lost')await say(d.name,'Respira. El maestro dice que perder bien también se apunta.');return}
      state.pupils.push(d.id);state.team.forEach(Battle.heal);save();
      await say(d.name,'Pasas. Toma, agua para tu equipo.'+(state.pupils.length===3?' Ya puedes hablar con el maestro.':''));
    });
  }
  async function trial(){
    const id=state.place,G=GYMS[id],gym=G.gym,A=Pueblo.aula,first=id==='aula';
    if(state.won[id]!=null)return say(gym.leader,G.again);
    if(first&&state.pupils.length<3)return say(gym.leader,A.wait);
    const extra=!first?[]:(state.found.length?state.found.map(k=>A.ready[k]).slice(-2):[A.empty]).map(x=>['Tomás de Aquino',x]);
    const ruin=first&&state.team.some(m=>m.sp===9)?[[gym.leader,A.tortuga]]:[];
    await talk([...extra,...gym.before,...ruin,...(first?A.cycle.map(x=>[gym.leader,x]):[])]);
    const option=await choose(gym.question,[...gym.options,'Pensarlo un poco más'],'Tu respuesta cambia cómo empieza el combate y lo que pase después.');
    if(option===2){mode='walk';hud();return}
    fight({leader:gym.leader,foes:G.team,option,indoors:true,portrait:first?'ibn':G.host,...(first?{weather:'arena',cycle:true}:{})},async result=>{
      if(result!=='won'){if(result==='lost')await say('',G.lost);return}
      state.won[id]=option;state.seals++;if(first)state.option=option;state.potions+=2;save();
      if(first)await say(gym.leader,A.lines);
      await talk([['',gym.after[option]]]);
      const S=G.seal,p=panel(S.name),k=el('canvas');k.width=k.height=88;k.style.cssText='width:176px;height:176px;align-self:center';
      const g=k.getContext('2d');g.imageSmoothingEnabled=false;Figures.mark(g,S.mark,44,44,88);
      const leave=()=>{shut();travel(G.from)};
      p.append(k,...S.text.map(x=>el('p','',x)),button('Volver al camino','btn gold',leave));
      back=leave;p.querySelector('.header .icon').onclick=leave;focusFirst();
    });
  }
  function fight(cfg,done){
    if(!window.TESTING)window.BATTLE_SPEED=state.fast?2:1;
    cfg.foes.forEach(f=>state.seen[f[0]]=1);
    mode='battle';toast.textContent='';hud();ui.hidden=true;battle.hidden=false;play('duel');
    Battle.start({root:battle,game:state,place:GYMS[state.place]?'sala':state.place,night:isNight(),...cfg,done:async result=>{
      if(result==='caught')state.caught[cfg.foes[0][0]]=1;
      battle.hidden=true;ui.hidden=false;mode='walk';held=[];play('travel');
      if(result==='lost'){
        state.team.forEach(Battle.heal);
        if(!GYMS[state.place]){[state.x,state.y]=here().start;hero={x:state.x,y:state.y,dir:'down',phase:0}}
        note('Tu equipo descansa y se recupera');
      }
      save();hud();await done(result);save();hud();
    }});
  }

  /* ── Hierba alta ── */
  const lawns={};
  const lawn=()=>lawns[state.place]??=GYMS[state.place]?new Set():Dex.cells(state.place,(x,y)=>here().walk(x,y)&&!here().objects.some(o=>o.x===x&&o.y===y));
  function rustle(){
    if(window.TESTING||!lawn().has(hero.x+','+hero.y)||Math.random()>.13)return false;
    return meet();
  }
  function meet(){
    const foe=Dex.roll(state.place,isNight());if(!foe)return false;
    path=[];goal=null;held=[];hero.phase=0;fight({leader:'',foes:[foe]},()=>{});return true;
  }
  function grow(g,x0,y0,front){
    for(const k of lawn()){const [x,y]=k.split(',').map(Number),me=x===Math.round(hero.x)&&y===Math.round(hero.y);if(me===front&&(front||Math.abs(x*T-cam[0]-view.width/2)<view.width&&Math.abs(y*T-cam[1]-view.height/2)<view.height))Dex.blade(g,state.place,x*T,y*T,t,front)}
  }

  /* ── Bucle ── */
  function begin(dir){
    hero.dir=dir;const [dx,dy]=STEP[dir],x=Math.round(hero.x)+dx,y=Math.round(hero.y)+dy;
    if(!open(x,y))return false;
    const ox=Math.round(hero.x),oy=Math.round(hero.y);
    if(!buddy)buddy={x:ox,y:oy,fromX:ox,fromY:oy,toX:ox,toY:oy,face:dx>0};
    else{buddy.fromX=buddy.x;buddy.fromY=buddy.y;buddy.toX=ox;buddy.toY=oy;if(ox!==buddy.fromX)buddy.face=ox>buddy.fromX;else if(dx)buddy.face=dx>0}
    step={x:hero.x,y:hero.y,dx,dy,k:0};return true;
  }
  function update(dt){
    if(mode!=='walk'){hero.phase=0;return}
    let budget=dt*(path.length||running?8.2:5.8);
    while(budget>0){
      if(!step){
        if(held.length){path=[];goal=null;if(!begin(held[held.length-1])){hero.phase=0;return}}
        else if(path.length){
          const n=path.shift(),d=Object.keys(STEP).find(k=>Math.round(hero.x)+STEP[k][0]===n[0]&&Math.round(hero.y)+STEP[k][1]===n[1]);
          if(!d||!begin(d)){path=[];goal=null;return}
        }else{hero.phase=0;if(goal)arrive();return}
      }
      const use=Math.min(budget,1-step.k);step.k+=use;budget-=use;
      hero.x=step.x+step.dx*step.k;hero.y=step.y+step.dy*step.k;hero.phase=((hero.phase||.001)+use*.5)%1||.001;
      if(buddy){buddy.x=buddy.fromX+(buddy.toX-buddy.fromX)*step.k;buddy.y=buddy.fromY+(buddy.toY-buddy.fromY)*step.k}
      if(step.k>=1){hero.x=step.x+step.dx;hero.y=step.y+step.dy;if(buddy){buddy.x=buddy.toX;buddy.y=buddy.toY}step=null;state.x=hero.x;state.y=hero.y;state.dir=hero.dir;save();if(rustle())return}
    }
  }
  function render(){
    const w=view.width,h=view.height,map=here(),mw=map.width*T,mh=map.height*T;
    const at=(p,size,full)=>full<=size?Math.round((full-size)/2):Math.round(Math.max(0,Math.min(full-size,p-size/2)));
    cam=[at(hero.x*T+12,w,mw),at(hero.y*T+4,h,mh)];
    c.fillStyle='#090e18';c.fillRect(0,0,w,h);
    c.save();c.translate(-cam[0],-cam[1]);
    const G=GYMS[state.place];
    if(G){
      G.paint(c,t);
      const L=map.objects.find(o=>o.kind==='leader'),look=(role,x,y)=>({y,paint:()=>Figures.draw(c,role,x*T+12,y*T+21)});
      const cast=[look(G.host,L.x,L.y),{y:hero.y,paint:()=>person(c)}];if(G.foe)cast.push(look(G.foe.role,G.foe.x,G.foe.y));
      if(state.place==='aula')for(const d of Pueblo.discipulos)cast.push({y:d.y,paint(){c.drawImage(dyed(d),d.x*T-12,d.y*T-27);if(!state.pupils.includes(d.id)){const u=d.x*T+12,v=d.y*T-24-Math.round(1+Math.sin(t*4+d.x));c.fillStyle='#101018';c.fillRect(u-3,v,6,9);c.fillStyle='#f8d840';c.fillRect(u-2,v+1,4,7);c.fillStyle='#101018';c.fillRect(u-1,v+2,2,3);c.fillRect(u-1,v+6,2,1)}}});
      cast.sort((a,b)=>a.y-b.y).forEach(o=>o.paint());
    }else if(region(state.place)){cleared();region(state.place).draw(c,t,state,hero,person)}
    else if(state.place==='fungi')Fungi.draw(c,t,state,hero,person);
    else Village.draw(c,t,scene(),hero);
    c.restore();
    Retro.apply(c,w,h,palette(),tint(),t);
  }
  function drawBuddy(g){
    const lead=state.team.find(m=>m.hp>0);
    if(!lead||!buddy||Math.hypot(buddy.x-hero.x,buddy.y-hero.y)<.18)return;
    const bx=Math.round(buddy.x*T)+12,by=Math.round(buddy.y*T)+21,hop=step?Math.abs(Math.sin(step.k*Math.PI))*3.5:0;
    g.save();g.fillStyle='rgba(12,18,38,0.34)';g.beginPath();g.ellipse(bx,by,8,2.8,0,0,Math.PI*2);g.fill();g.restore();
    Creatures.draw(g,lead.sp,bx,by-12-hop,30,t,!!buddy.face,false);
  }
  function person(g){
    grow(g,0,0,false);
    if(buddy&&buddy.y<=hero.y){drawBuddy(g);body(g)}
    else{body(g);drawBuddy(g)}
    grow(g,0,0,true);
  }
  function body(g){
    if(Figures.has&&Figures.has('hero'))Figures.draw(g,'hero',Math.round(hero.x*T)+12,Math.round(hero.y*T)+21,hero.dir,hero.phase);
    else World.actor(g,hero.x,hero.y,hero.dir,hero.phase,t);
  }
  Village.person=person;
  function prompt(){
    const o=mode==='walk'&&!step&&!path.length?reachable():null;
    if(!o){near.hidden=true;near.id_=null;return}
    const text=label(o);
    if(near.id_!==text){near.id_=text;near.textContent='';near.append(button('<span class="key">E</span>'+text,'btn',act_))}
    near.hidden=false;
  }
  function frame(now){
    requestAnimationFrame(frame);
    const dt=Math.min(.05,(now-last)/1000||0);last=now;t+=dt;
    if(paused||view.hidden||mode==='battle')return;
    // Un día entero dura doce minutos.
    const was=isNight();state.clock=(state.clock+dt/30)%24;if(was!==isNight()){hud();if(!GYMS[state.place]&&state.place!=='fungi'&&mode==='walk')note(isNight()?'Se hace de noche':'Amanece')}
    update(dt);if(mode==='battle')return;render();if(near)prompt();
  }

  /* ── Entrada ── */
  function resize(){
    const iw=innerWidth,ih=innerHeight;W=Math.round(Math.max(960,Math.min(1420,608*iw/ih)));
    const k=Math.min(iw/W,ih/608);
    stage.style.width=W+'px';stage.style.transform=`translate(-50%,-50%) scale(${k})`;
    view.width=Math.ceil(W/SCALE);view.height=Math.ceil(608/SCALE);
    view.style.width=view.width*SCALE+'px';view.style.height=view.height*SCALE+'px';
    c.imageSmoothingEnabled=false;
  }
  function goBack(){
    if(mode==='battle')return Battle.key('Escape');
    if(back){back();return true}
    if(mode==='talk'){talk.next&&talk.next();return true}
    if(mode==='walk'){openMenu();return true}
    return false;
  }
  addEventListener('resize',resize);
  addEventListener('keydown',e=>{
    const k=e.key.length===1?e.key.toLowerCase():e.key;
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    if(mode==='battle'){const m=k==='e'||k===' '?'Enter':k;if(Battle.key(m))e.preventDefault();return}
    if(k==='Escape'){e.preventDefault();goBack();return}
    if(['Enter',' ','e'].includes(k)){
      if(talk.next){e.preventDefault();if(!e.repeat)talk.next();return}
      if(mode==='walk'){e.preventDefault();if(!e.repeat)act_()}
      else if(k==='e'&&document.activeElement.click){e.preventDefault();document.activeElement.click()}
      return;
    }
    const d=KEYS[k];
    if(mode==='walk'){
      if(d){e.preventDefault();if(!held.includes(d))held.push(d)}
      else if(k==='m')openMap();
    }else if(d&&modal.firstChild&&!talk.next){
      const list=[...modal.querySelectorAll('button')],i=list.indexOf(document.activeElement);
      e.preventDefault();list[(i+(d==='up'||d==='left'?-1:1)+list.length)%list.length].focus();
    }
  });
  addEventListener('keyup',e=>{const d=KEYS[e.key.length===1?e.key.toLowerCase():e.key];if(d)held=held.filter(x=>x!==d)});
  addEventListener('blur',()=>held=[]);
  for(const type of ['keydown','keyup'])addEventListener(type,e=>running=e.shiftKey);
  view.onpointerdown=e=>{
    if(mode!=='walk')return;
    const r=view.getBoundingClientRect();
    walkTo(Math.floor(((e.clientX-r.left)/r.width*view.width+cam[0])/T),Math.floor(((e.clientY-r.top)/r.height*view.height+cam[1])/T));
  };
  const halt=on=>{paused=on;held=[];Battle.pause(on);if(on)for(const k in music)music[k].pause();else if(!view.hidden)play(play.now||'travel')};
  addEventListener('gamepause',()=>halt(true));addEventListener('gameresume',()=>halt(false));
  document.addEventListener('visibilitychange',()=>halt(document.hidden));
  window.gameBack=()=>!!goBack();
  window.Game={get state(){return state},get mode(){return mode},get hero(){return hero},walkTo,interact,objects,travel,meet,gyms:Object.keys(GYMS)};

  resize();title();requestAnimationFrame(frame);
})();
