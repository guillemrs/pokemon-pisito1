/* Genera web/dex-datos.js con las 809 especies de la 1.ª a la 7.ª generación. Uso: npm run pokedex
   Datos públicos de PokeAPI (CSV): nombres, tipos, características, evolución, habilidad y movimientos por nivel de Ultrasol/Ultraluna.
   Las especies ya escritas a mano en web/dex.js no se tocan; solo se les añade la evolución que les faltase.
   Cada familia completa va a una zona según tipo, hábitat y tamaño del reparto. */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),D=path.join(R,'.local/datos'),B='https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv/';
const FILES=['pokemon_species','pokemon_species_names','pokemon_stats','pokemon_types','pokemon_abilities','pokemon_evolution','abilities','moves','move_names','pokemon_moves'];
const TYPE={1:11,2:13,3:6,4:14,5:7,6:10,7:9,8:8,9:16,10:0,11:1,12:2,13:3,14:4,15:12,16:15,17:5,18:17};
const SHORT=['fue','agu','pla','ele','psi','sin','vol','tie','fan','bic','roc','nor','hie','luc','ven','dra','ace','had'];
const AB={overgrow:'espesura',blaze:'marllamas',torrent:'torrente',swarm:'enjambre',levitate:'levitacion',intimidate:'intimidacion',guts:'agallas','super-luck':'afortunado',technician:'experto','huge-power':'potencia','pure-power':'potencia',adaptability:'adaptable',sturdy:'robustez','thick-fat':'sebo',static:'estatica','flame-body':'cuerpollama','poison-point':'puntotoxico','rough-skin':'pieltosca','iron-barbs':'pieltosca','water-absorb':'absorbeagua','storm-drain':'absorbeagua','dry-skin':'absorbeagua','volt-absorb':'absorbelec','lightning-rod':'absorbelec','motor-drive':'absorbelec','flash-fire':'absorbefuego','sap-sipper':'herbivoro','sand-stream':'chorroarena','speed-boost':'impulso'};
const ZONES=['town','bosque','desierto','fungi','cielo','bronce','prisma'];
// Afinidad de cada zona con los tipos (índices de Battle.TYPES) y los hábitats de la saga.
const LIKE={
  town:{t:{11:3,6:2,5:3,14:1,1:2,8:1,17:1},h:{8:3,3:1,9:2}},
  bosque:{t:{2:4,9:4,17:2,11:1,8:1,6:1},h:{2:4,3:3}},
  desierto:{t:{7:4,10:3,0:4,13:2,15:1},h:{4:3,6:3}},
  fungi:{t:{14:4,8:4,5:2,9:2,10:1,2:1},h:{1:4}},
  cielo:{t:{6:3,15:4,12:4,17:3,4:2,10:1},h:{4:1,5:3}},
  bronce:{t:{1:4,3:2,16:3,13:2,0:1},h:{7:4,9:3}},
  prisma:{t:{4:4,3:3,5:2,16:2,11:2,17:1},h:{8:3}}
};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
function csv(name){
  const text=fs.readFileSync(path.join(D,name+'.csv'),'utf8'),rows=[];let row=[],cell='',q=false;
  for(let i=0;i<text.length;i++){const c=text[i];if(q){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else q=false}else cell+=c}else if(c==='"')q=true;else if(c===','){row.push(cell);cell=''}else if(c==='\n'){row.push(cell);rows.push(row);row=[];cell=''}else if(c!=='\r')cell+=c}
  const head=rows.shift();return rows.map(r=>Object.fromEntries(head.map((h,i)=>[h,r[i]])));
}
(async()=>{
  fs.mkdirSync(D,{recursive:true});
  for(const f of FILES)if(!fs.existsSync(path.join(D,f+'.csv'))){const r=await fetch(B+f+'.csv');if(!r.ok)throw Error('No se pudo bajar '+f);fs.writeFileSync(path.join(D,f+'.csv'),await r.text())}
  global.window=global;global.addEventListener??=()=>{};const run=f=>(0,eval)(fs.readFileSync(path.join(R,'web',f),'utf8'));
  run('types.js');run('combate.js');const M=Battle.MOVES;
  const by=(rows,k)=>rows.reduce((m,r)=>((m[r[k]]??=[]).push(r),m),{});
  const species=csv('pokemon_species').filter(s=>+s.id<=809),stats=by(csv('pokemon_stats'),'pokemon_id'),types=by(csv('pokemon_types'),'pokemon_id'),abil=by(csv('pokemon_abilities'),'pokemon_id'),abName=Object.fromEntries(csv('abilities').map(a=>[a.id,a.identifier]));
  const names={},genus={};for(const n of csv('pokemon_species_names'))if(n.local_language_id==='7'){names[n.pokemon_species_id]=n.name;genus[n.pokemon_species_id]=n.genus}
  for(const n of csv('pokemon_species_names'))if(n.local_language_id==='9')names[n.pokemon_species_id]??=n.name;
  // Movimiento oficial → movimiento del juego: por nombre; si no está, el más parecido de su tipo y categoría.
  const own=Object.fromEntries(Object.entries(M).map(([id,q])=>[norm(q.n),id])),es=Object.fromEntries(csv('move_names').filter(n=>n.local_language_id==='7').map(n=>[n.move_id,n.name]));
  const map={},exact=new Set();
  for(const m of csv('moves')){
    const id=own[norm(es[m.id]||'')];if(id){map[m.id]=id;exact.add(m.id);continue}
    const p=+m.power,t=TYPE[m.type_id];if(!p||t==null)continue;
    const near=Object.entries(M).filter(([,q])=>q.t===t&&q.p>19&&!!q.e===(m.damage_class_id==='3')).sort((a,b)=>Math.abs(a[1].p-p)-Math.abs(b[1].p-p))[0];
    if(near&&Math.abs(near[1].p-p)<=35)map[m.id]=near[0];
  }
  const learn={};for(const r of csv('pokemon_moves'))if(+r.pokemon_id<=809&&r.pokemon_move_method_id==='1'&&(r.version_group_id==='18'||r.version_group_id==='17'||+r.pokemon_id>807&&+r.version_group_id>=19&&+r.version_group_id<=20))((learn[r.pokemon_id]??={})[r.version_group_id]??=[]).push([+r.level,r.move_id]);
  const evo={};for(const e of csv('pokemon_evolution'))if(+e.evolved_species_id<=809)(evo[e.evolved_species_id]??=[]).push(e);
  const dex=fs.readFileSync(path.join(R,'web/dex.js'),'utf8'),hand={};let zone='';
  for(const line of dex.split('\n')){const z=line.match(/^    (\w+):\{name:/);if(z)zone=z[1];const n=line.match(/^(\d+)\|/);if(n)hand[n[1]]=zone}
  const info={};
  for(const s of species){
    const b=[];for(const x of stats[s.id])if(+x.stat_id<=6)b[+x.stat_id-1]=+x.base_stat;
    const t=types[s.id].sort((a,b)=>a.slot-b.slot).map(x=>TYPE[x.type_id]),ab=abil[s.id].sort((a,b)=>a.is_hidden-b.is_hidden||a.slot-b.slot).filter(a=>a.is_hidden==='0').map(a=>AB[abName[a.ability_id]]).find(Boolean)||'';
    const L=learn[s.id]||{},raw=(L[18]||L[17]||L[19]||L[20]||[]).sort((a,b)=>a[0]-b[0]),got=new Set(),list=[];
    for(const [lv,m] of [...raw.filter(r=>exact.has(r[1])),...raw.filter(r=>!exact.has(r[1]))]){const id=map[m];if(id&&!got.has(id)){got.add(id);list.push([Math.max(1,lv),id])}}
    list.sort((a,b)=>a[0]-b[0]);
    // Siempre sale con algún ataque.
    if(!list.some(([l,id])=>l<=5&&M[id].p)){const first=list.find(([,id])=>M[id].p>19&&M[id].p<=65);if(first)first[0]=1;else list.unshift([1,'placaje'])}
    list.sort((a,b)=>a[0]-b[0]);
    // Doce como mucho; se respetan los del principio y se reparten los demás.
    let keep=list;if(list.length>12){const a=list.filter(x=>x[0]<=5).slice(0,4),z=list.filter(x=>!a.includes(x)&&(M[x[1]].p||x[0]<30));keep=[...a,...z.filter((_,i)=>Math.floor(i*(12-a.length)/z.length)!==Math.floor((i-1)*(12-a.length)/z.length))]}
    info[s.id]={n:+s.id,name:names[s.id],t,b,ab,mv:keep,from:+s.evolves_from_species_id||0,chain:s.evolution_chain_id,hab:+s.habitat_id||0,rare:s.is_legendary==='1'||s.is_mythical==='1'||(+s.id>=793&&+s.id<=799)||(+s.id>=803&&+s.id<=806),genus:genus[s.id]||''};
  }
  const next={};
  for(const n in info){const s=info[n];if(!s.from)continue;
    const e=(evo[n]||[]).map(x=>+x.minimum_level).filter(Boolean),grand=info[s.from]&&info[s.from].from,lv=e.length?Math.min(...e):(evo[n]||[]).some(x=>+x.minimum_happiness)?(grand?30:16):grand?36:28;
    (next[s.from]??=[]).push([+n,lv]);
  }
  // Reparto por familias: primero las que ya tienen casa, luego las demás, equilibrando.
  const fam={};for(const n in info)(fam[info[n].chain]??=[]).push(info[n]);
  const load=Object.fromEntries(ZONES.map(z=>[z,0])),place={},score=(z,F)=>{const L=LIKE[z],a=F[0];let v=0;for(const x of F)v+=x.t.reduce((s,t,i)=>s+(L.t[t]||0)*(i?0.8:1),0)/F.length;return v+(L.h[a.hab]||0)};
  for(const c in fam){const z=fam[c].map(x=>hand[x.n]).find(Boolean);if(z){place[c]=z;load[z]+=fam[c].length}}
  const target=809/ZONES.length;
  for(const c of Object.keys(fam).filter(c=>!place[c]).sort((a,b)=>Math.max(...ZONES.map(z=>score(z,fam[b])))-Math.max(...ZONES.map(z=>score(z,fam[a]))))){
    const F=fam[c],opts=F.some(x=>x.rare)?['cielo','prisma','bronce','fungi']:ZONES,z=opts.map(z=>[score(z,F)-Math.max(0,load[z]/target-.55)*7,z]).sort((a,b)=>b[0]-a[0])[0][1];place[c]=z;load[z]+=F.length;
  }
  const out={},late=[];
  for(const n in info){const s=info[n],N=next[n]||[],ev=N.length?N.map(x=>x[0]).join('/')+'@'+Math.min(...N.map(x=>x[1])):'';
    if(hand[n]){if(ev)late.push(n+':'+ev);continue}
    (out[place[s.chain]]??=[]).push([s.n,s.name+(s.rare?'*':''),s.t.map(t=>SHORT[t]).join(' '),s.b.join(' '),ev,s.ab,s.mv.map(([l,id])=>l+':'+id).join(' '),s.genus].join('|'));
  }
  fs.writeFileSync(path.join(R,'web/dex-datos.js'),'/* Generado con: npm run pokedex. Datos: PokeAPI. número|nombre|tipos|PS atk def spa spd vel|evoluciona a@nivel|habilidad|nivel:movimiento|categoría */\nwindow.DEXDATA={evo:'+JSON.stringify(late.join(' '))+',\n'+ZONES.map(z=>z+':`'+(out[z]||[]).join('\n')+'`').join(',\n')+'};\n');
  const all=csv('moves').filter(m=>+m.power),used=new Set(Object.values(info).flatMap(s=>s.mv.map(x=>x[1])));
  console.log(Object.values(out).flat().length+' especies nuevas + '+Object.keys(hand).length+' escritas a mano. Por zona:',ZONES.map(z=>z+' '+((out[z]||[]).length+Object.values(hand).filter(x=>x===z).length)).join(', '));
  console.log('Movimientos usados:',used.size,'de',Object.keys(M).length,'· sin nombre oficial:',Object.entries(M).filter(([id])=>!Object.values(map).includes(id)).map(x=>x[1].n).join(', '));
})();
