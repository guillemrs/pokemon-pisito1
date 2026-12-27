/* Combate por turnos con las reglas de la quinta generación: cuatro movimientos con PP, velocidad,
   tabla de tipos, golpe crítico, estados, características, captura, experiencia y evolución. */
(() => {
  'use strict';
  const TYPES=[['Fuego','#e8602c'],['Agua','#3b86d8'],['Planta','#4f9f3c'],['Eléctrico','#d9a514'],['Psíquico','#d9558f'],['Siniestro','#5b4a63'],['Volador','#7f8fd8'],['Tierra','#b98a3f'],['Fantasma','#6a5a9c'],['Bicho','#8f9e22'],['Roca','#9a8648'],['Normal','#8d8a7c'],
    ['Hielo','#58b8c8'],['Lucha','#b84038'],['Veneno','#9848a0'],['Dragón','#5848d0'],['Acero','#7888a0'],['Hada','#d870a8']];
  // Atacante → [muy eficaz, poco eficaz, sin efecto]
  const CHART=[
    [[2,9,12,16],[0,1,10,15],[]],[[0,7,10],[1,2,15],[]],[[1,7,10],[0,2,6,9,14,15,16],[]],[[1,6],[3,2,15],[7]],[[13,14],[4,16],[5]],[[4,8],[5,13,17],[]],
    [[2,9,13],[3,10,16],[]],[[0,3,10,14,16],[2,9],[6]],[[4,8],[5],[11]],[[2,4,5],[0,6,8,13,14,16,17],[]],[[0,6,9,12],[7,13,16],[]],[[],[10,16],[8]],
    [[2,6,7,15],[0,1,12,16],[]],[[5,10,11,12,16],[4,6,9,14,17],[8]],[[2,17],[7,8,10,14],[16]],[[15],[16],[17]],[[10,12,17],[0,1,3,16],[]],[[5,13,15],[0,14,16],[]]];
  const effect=(t,types)=>types.reduce((n,d)=>n*(CHART[t][0].includes(d)?2:CHART[t][1].includes(d)?.5:CHART[t][2].includes(d)?0:1),1);

  // id:Nombre|tipo|potencia|precisión (0 = nunca falla)|PP|marcas. e: especial, c: crítico alto, pN: prioridad.
  const MOVES={};
  for(const line of `placaje:Placaje|11|40|100|35
destructor:Destructor|11|40|100|35
aranazo:Arañazo|11|40|100|35
constriccion:Constricción|11|15|90|20
ataquerapido:Ataque Rápido|11|40|100|30|p1
pisoton:Pisotón|11|65|100|20|amedrentar30
cuchillada:Cuchillada|11|70|100|20|c
golpecuerpo:Golpe Cuerpo|11|85|100|15|paralizar30
derribo:Derribo|11|90|85|20|retroceso25
atizar:Atizar|11|80|75|20
meteoros:Rapidez|11|60|0|20|e
triataque:Triataque|11|80|100|10|e paralizar15
poderoculto:Poder Oculto|11|60|100|15|e
grunido:Gruñido|11|0|100|40|atk-1
malicioso:Malicioso|11|0|100|30|def-1
aullido:Aullido|11|0|0|40|atk+1
refugio:Refugio|1|0|0|40|def+1
rizodefensa:Rizo Defensa|11|0|0|40|def+1
fortaleza:Fortaleza|11|0|0|30|def+1
danzaespada:Danza Espada|11|0|0|20|atk+2
recuperacion:Recuperación|11|0|0|10|curar
proteccion:Protección|11|0|0|10|p4 proteger
transformacion:Transformación|11|0|0|10|transformar
copion:Copión|11|0|0|20|copiar
ascuas:Ascuas|0|40|100|25|e quemar10
giratuego:Giro Fuego|0|35|85|15|e
nitrocarga:Nitrocarga|0|50|100|20|spd+1
lanzallamas:Lanzallamas|0|90|100|15|e quemar10
pistolaagua:Pistola Agua|1|40|100|25|e
burbuja:Rayo Burbuja|1|65|100|20|e
surf:Surf|1|90|100|15|e
absorber:Absorber|2|20|100|25|e drenar
megaagotar:Megaagotar|2|40|100|15|e drenar
gigadrenado:Gigadrenado|2|75|100|10|e drenar
hojaafilada:Hoja Afilada|2|55|95|25|c
hojamagica:Hoja Mágica|2|60|0|20|e
brazopincho:Brazo Pincho|2|60|100|15|amedrentar30
bombagermen:Bomba Germen|2|80|100|15
energibola:Energibola|2|90|100|10|e
mazazo:Mazazo|2|120|100|15|retroceso33
paralizador:Paralizador|2|0|75|30|paralizar100
impactrueno:Impactrueno|3|40|100|30|e paralizar10
chispa:Chispa|3|65|100|20|paralizar30
ondavoltio:Onda Voltio|3|60|0|20|e
punotrueno:Puño Trueno|3|75|100|15|paralizar10
chispazo:Chispazo|3|80|100|15|e paralizar30
rayo:Rayo|3|90|100|15|e paralizar10
ondatrueno:Onda Trueno|3|0|90|20|paralizar100
confusion:Confusión|4|50|100|25|e
psicorrayo:Psicorrayo|4|65|100|20|e
psicoonda:Psicoonda|4|1|100|15|e nivel
psicocorte:Psicocorte|4|70|100|20|c
zenheadbutt:Cabezazo Zen|4|80|90|15|amedrentar20
paranormal:Paranormal|4|80|100|20|e amedrentar10
psiquico:Psíquico|4|90|100|10|e
mantoespejo:Manto Espejo|4|1|100|20|e p-5 devolver
mordisco:Mordisco|5|60|100|25|amedrentar30
finta:Finta|5|60|0|20
tajoumbrio:Tajo Umbrío|5|70|100|15|c
triturar:Triturar|5|80|100|15
pulsoumbrio:Pulso Umbrío|5|80|100|15|e amedrentar20
picotazo:Picotazo|6|35|100|35
tornado:Tornado|6|40|100|35|e
ataqueala:Ataque Ala|6|60|100|35
golpeaereo:Golpe Aéreo|6|60|0|20
tajoaereo:Tajo Aéreo|6|75|95|15|e amedrentar30
ataquearena:Ataque Arena|7|0|100|15|acc-1
bofetonlodo:Bofetón Lodo|7|20|100|10|e baja:acc:100
excavar:Excavar|7|80|100|10
tierraviva:Tierra Viva|7|90|100|10|e
terremoto:Terremoto|7|100|100|10
impresionar:Impresionar|8|30|100|15|amedrentar30
lenguetazo:Lengüetazo|8|30|100|30|paralizar30
sombravil:Sombra Vil|8|40|100|30|p1
tinieblas:Tinieblas|8|1|100|15|e nivel
infortunio:Infortunio|8|65|100|10|e estado
punosombra:Puño Sombra|8|60|0|20
garraumbria:Garra Umbría|8|70|100|15|c
bolasombra:Bola Sombra|8|80|100|15|e
disparodemora:Disparo Demora|9|0|95|40|spd-2
cortefuria:Corte Furia|9|40|95|20
picadura:Picadura|9|60|100|20
chupavidas:Chupavidas|9|80|100|10|drenar
tijerax:Tijera X|9|80|100|15
lanzarrocas:Lanzarrocas|10|50|90|15
poderpasado:Poder Pasado|10|60|100|5|e
avalancha:Avalancha|10|75|90|10|amedrentar30
joyaluz:Joya de Luz|10|80|100|20|e
rayoaurora:Rayo Aurora|12|65|100|20|e
patadabaja:Patada Baja|13|60|100|20
ultrapuno:Ultrapuño|13|40|100|30|p1
golpekarate:Golpe Kárate|13|50|100|25|c
palmeo:Palmeo|13|60|100|10|paralizar30
sumision:Sumisión|13|80|80|20|retroceso25
machada:Machada|13|100|90|10
tajocruzado:Tajo Cruzado|13|100|80|5|c
contraataque:Contraataque|13|1|100|20|p-5 devolver
picotazoven:Picotazo Veneno|14|15|100|35|envenenar30
acido:Ácido|14|40|100|30|e
residuos:Residuos|14|65|100|20|e envenenar30
bombalodo:Bomba Lodo|14|90|100|10|e envenenar30
ciclon:Ciclón|15|40|100|20|e amedrentar20
dragoaliento:Dragoaliento|15|60|100|20|e paralizar30
garradragon:Garra Dragón|15|80|100|15
pulsodragon:Pulso Dragón|15|85|100|10|e
garrametal:Garra Metal|16|50|95|35
alaacero:Ala de Acero|16|70|90|25
focoresplandor:Foco Resplandor|16|80|100|10|e
cabezahierro:Cabeza de Hierro|16|80|100|15|amedrentar30
vozcautiv:Voz Cautivadora|17|40|0|15|e
carantona:Carantoña|17|90|90|10
brillomagico:Brillo Mágico|17|80|100|10|e
golpecabeza:Golpe Cabeza|11|70|100|15|amedrentar30
doblefilo:Doble Filo|11|120|100|15|retroceso33
vozarron:Vozarrón|11|90|100|10|e
cornada:Cornada|11|65|100|25
hipercolmillo:Hipercolmillo|11|80|90|15|amedrentar10
retribucion:Retribución|11|90|100|20
canto:Canto|11|0|55|15|dormir100
latigo:Látigo|11|0|100|30|def-1
chirrido:Chirrido|11|0|85|40|def-2
carasusto:Cara Susto|11|0|100|10|spd-2
desarrollo:Desarrollo|11|0|0|20|atk+1
agilidad:Agilidad|4|0|0|30|spd+2
amnesia:Amnesia|4|0|0|20|spd2+2
pazmental:Paz Mental|4|0|0|20|spa+1
hipnosis:Hipnosis|4|0|60|20|dormir100
maquinacion:Maquinación|5|0|0|20|spa+2
alarido:Alarido|5|55|95|15|e
corpulencia:Corpulencia|13|0|0|20|atk+1
danzadragon:Danza Dragón|15|0|0|20|atk+1
defensaferrea:Defensa Férrea|16|0|0|15|def+2
somnifero:Somnífero|2|0|75|15|dormir100
espora:Espora|2|0|100|15|dormir100
polvoveneno:Polvo Veneno|14|0|75|35|envenenar100
toxico:Tóxico|14|0|90|10|envenenar100
fuegofatuo:Fuego Fatuo|0|0|85|15|quemar100
ruedafuego:Rueda Fuego|0|60|100|25|quemar10
colmilloigneo:Colmillo Ígneo|0|65|95|15|quemar10
punofuego:Puño Fuego|0|75|100|15|quemar10
llamarada:Llamarada|0|110|85|5|e quemar10
enviteigneo:Envite Ígneo|0|120|100|15|retroceso33
acuajet:Acua Jet|1|40|100|20|p1
hidropulso:Hidropulso|1|60|100|20|e
cascada:Cascada|1|80|100|15|amedrentar20
acuacola:Acua Cola|1|90|90|10
hidrobomba:Hidrobomba|1|110|80|5|e
latigocepa:Látigo Cepa|2|45|100|25
hojaaguda:Hoja Aguda|2|90|100|15|c
colmillorayo:Colmillo Rayo|3|65|95|15|paralizar10
voltiocruel:Voltio Cruel|3|90|100|15|retroceso25
trueno:Trueno|3|110|70|10|e paralizar30
nievepolvo:Nieve Polvo|12|40|100|25|e helar10
cantohelado:Canto Helado|12|40|100|30|p1
colmillohielo:Colmillo Hielo|12|65|95|15|helar10
punohielo:Puño Hielo|12|75|100|15|helar10
chuzos:Chuzos|12|85|90|10|amedrentar30
rayohielo:Rayo Hielo|12|90|100|10|e helar10
ventisca:Ventisca|12|110|70|5|e helar10
doblepatada:Doble Patada|13|60|100|30
punodrenaje:Puño Drenaje|13|75|100|10|drenar
esferaaural:Esfera Aural|13|80|0|20|e
abocajarro:A Bocajarro|13|120|100|5
ondacerteza:Onda Certera|13|120|70|5|e
colaveneno:Cola Veneno|14|50|100|25|c
cargatoxica:Carga Tóxica|14|65|100|10|e estado
puyanociva:Puya Nociva|14|80|100|20|envenenar30
ondatoxica:Onda Tóxica|14|95|100|10|e envenenar10
terratemblor:Terratemblor|7|60|100|20
huesopalo:Hueso Palo|7|65|85|20|amedrentar10
taladradora:Taladradora|7|80|95|10|c
aireafilado:Aire Afilado|6|60|95|25|e c
picotaladro:Pico Taladro|6|80|100|20
acrobata:Acróbata|6|110|100|15
vendaval:Vendaval|6|110|70|10|e
pajaroosado:Pájaro Osado|6|120|100|15|retroceso33
vientoplata:Viento Plata|9|60|100|5|e
zumbido:Zumbido|9|90|100|10|e
megacuerno:Megacuerno|9|120|85|10
tumbarocas:Tumba Rocas|10|60|95|15
rocaafilada:Roca Afilada|10|100|80|5|c
testarazo:Testarazo|10|150|80|5|retroceso50
cargadragon:Carga Dragón|15|100|75|10|amedrentar20
enfado:Enfado|15|120|100|10
cometadraco:Cometa Draco|15|130|90|5|e
punobala:Puño Bala|16|40|100|30|p1
bombaiman:Bomba Imán|16|60|0|20
punometeoro:Puño Meteoro|16|90|90|10
colaferrea:Cola Férrea|16|100|75|15
vientofeerico:Viento Feérico|17|40|100|30|e
besodrenaje:Beso Drenaje|17|50|100|10|e drenar
fuerzalunar:Fuerza Lunar|17|95|100|15|e`.split('\n')){
    const [id,rest]=line.split(':',2),[n,t,p,a,pp,marks='']=line.slice(id.length+1).split('|'),q=MOVES[id]={n,t:+t,p:+p,a:+a,pp:+pp};
    for(const k of marks.split(' ').filter(Boolean)){
      let m;if(k==='e')q.e=1;else if(k==='c')q.c=1;else if(m=k.match(/^p(-?\d)$/))q.first=+m[1];
      else if(m=k.match(/^(atk|def|spa|spd2|spd|acc)([+-]\d)$/))q.fx=[m[1],+m[2]];
      else if(m=k.match(/^baja:(\w+):(\d+)$/))q.fx=['bajar',+m[2],m[1]];
      else if(m=k.match(/^([a-z]+)(\d*)$/))q.fx=[m[1],+m[2]];
    }
  }
  const NATURES='Fuerte Huraña Audaz Firme Pícara Osada Dócil Plácida Agitada Floja Miedosa Activa Seria Alegre Ingenua Modesta Afable Mansa Tímida Alocada Serena Amable Grosera Cauta Rara'.split(' '),NSTAT=[1,2,5,3,4];
  const ABILITIES={espesura:['Espesura','Con pocos PS, potencia los ataques de Planta.'],marllamas:['Mar Llamas','Con pocos PS, potencia los ataques de Fuego.'],torrente:['Torrente','Con pocos PS, potencia los ataques de Agua.'],levitacion:['Levitación','Los ataques de Tierra no le alcanzan.'],intimidacion:['Intimidación','Al salir, baja el ataque del rival.'],agallas:['Agallas','Con un problema de estado, sube su ataque.'],afortunado:['Afortunado','Acierta más golpes críticos.'],experto:['Experto','Potencia los movimientos flojos.'],
    enjambre:['Enjambre','Con pocos PS, potencia los ataques de Bicho.'],potencia:['Potencia','Duplica su ataque.'],adaptable:['Adaptable','Saca más partido a los ataques de su tipo.'],robustez:['Robustez','Con todos los PS, aguanta cualquier golpe.'],sebo:['Sebo','Resiste mejor el Fuego y el Hielo.'],
    estatica:['Elec. Estática','Puede paralizar a quien lo golpea.'],cuerpollama:['Cuerpo Llama','Puede quemar a quien lo golpea.'],puntotoxico:['Punto Tóxico','Puede envenenar a quien lo golpea.'],pieltosca:['Piel Tosca','Hiere a quien lo golpea.'],
    absorbeagua:['Absorbe Agua','El Agua no le hace daño.'],absorbelec:['Absorbe Electricidad','La Electricidad no le hace daño.'],absorbefuego:['Absorbe Fuego','El Fuego no le hace daño.'],herbivoro:['Herbívoro','La Planta no le hace daño.'],chorroarena:['Chorro Arena','Al salir, levanta una tormenta de arena.'],impulso:['Impulso','Gana velocidad cada turno.']};
  // b: PS, ataque, defensa, ataque especial, defensa especial, velocidad. Los nombres son provisionales.
  const S=(n,t,b,m,x={})=>({n,t,b,m,rate:120,exp:70,...x});
  const SPECIES=[
    S('Gavial fraile',[0],[60,58,55,68,55,50],{1:'placaje',2:'refugio',5:'ascuas',9:'mordisco',14:'lanzallamas'}),
    S('Pez casero',[1],[68,55,62,55,58,40],{1:'placaje',2:'refugio',4:'pistolaagua',9:'mordisco',14:'surf'}),
    S('Rana torre',[2],[65,58,60,55,60,38],{1:'placaje',2:'grunido',4:'hojaafilada',9:'megaagotar',14:'lanzarrocas'}),
    S('Lagarto palacio',[3],[55,60,50,65,50,72],{1:'placaje',2:'grunido',4:'impactrueno',9:'mordisco',14:'rayo'}),
    S('Caballo triple',[4],[62,50,52,75,62,68],{1:'placaje',2:'grunido',5:'confusion',12:'mordisco',14:'psiquico'},{rate:75,exp:95}),
    S('Bestia de pico',[5],[72,78,62,48,55,52],{1:'placaje',2:'danzaespada',5:'mordisco',9:'ataqueala',14:'triturar'},{ab:'intimidacion',rate:75,exp:95}),
    S('Carpa de viento',[6],[58,62,52,62,55,78],{1:'placaje',2:'ataquerapido',5:'ataqueala',9:'pistolaagua',14:'golpeaereo'},{ab:'levitacion',rate:90,exp:85}),
    S('Caracolada',[7],[62,55,75,45,60,25],{1:'placaje',2:'refugio',5:'bofetonlodo',9:'megaagotar',14:'terremoto'}),
    S('Tortuga maceta',[2],[62,64,64,48,55,34],{1:'placaje',2:'refugio',5:'hojaafilada',8:'megaagotar'},{ab:'espesura',evolve:[9,10],rate:45}),
    S('Tortuga caravasar',[2,10],[92,100,100,72,82,50],{1:'placaje',5:'hojaafilada',8:'megaagotar',10:'lanzarrocas',16:'avalancha'},{ab:'espesura',rate:45,exp:160}),
    S('Mono de azufre',[0],[52,60,48,60,48,64],{1:'placaje',2:'grunido',5:'ascuas',8:'ataquerapido'},{ab:'marllamas',evolve:[11,10],rate:45}),
    S('Mono élitro',[0,9],[76,102,72,102,72,104],{1:'placaje',5:'ascuas',8:'ataquerapido',10:'picadura',14:'lanzallamas',18:'tijerax'},{ab:'marllamas',rate:45,exp:160}),
    S('Pingüino redoma',[1],[56,54,56,64,58,44],{1:'placaje',2:'grunido',5:'pistolaagua',8:'mordisco'},{ab:'torrente',evolve:[13,10],rate:45}),
    S('Pingüino sudario',[1,8],[84,84,86,108,98,64],{1:'placaje',5:'pistolaagua',8:'mordisco',10:'impresionar',14:'surf',18:'bolasombra'},{ab:'torrente',rate:45,exp:160}),
    S('Camello de duna',[7],[74,72,66,45,55,48],{1:'placaje',2:'grunido',5:'bofetonlodo',9:'lanzarrocas',14:'terremoto'},{rate:75,exp:95}),
    S('Huésped',[8,5],[90,95,100,110,100,85],{1:'impresionar',2:'malicioso',5:'sombravil',9:'finta',14:'garraumbria',18:'bolasombra',24:'pulsoumbrio'},{rate:12,exp:190,ab:'levitacion'})
  ];
  const STARTERS=[8,10,12],MAX=40,XP=3;
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const stats=m=>SPECIES[m.sp].b.map((b,i)=>{
    const v=Math.floor((2*b+(m.iv?m.iv[i]:15))*m.lv/100);if(!i)return v+m.lv+10;
    const n=m.nat||0,up=NSTAT[Math.floor(n/5)],down=NSTAT[n%5];return Math.floor((v+5)*(up===down?1:i===up?1.1:i===down?.9:1));
  });
  const learned=(sp,lv)=>Object.keys(SPECIES[sp].m).map(Number).filter(l=>l<=lv).sort((a,b)=>a-b).map(l=>SPECIES[sp].m[l]);
  function make(sp,lv){
    const m={sp,lv,xp:lv**3,st:null,iv:Array.from({length:6},()=>rand(0,31)),nat:rand(0,24),mv:[...new Set(learned(sp,lv))].slice(-4).map(id=>({id,pp:MOVES[id].pp}))};
    m.hp=stats(m)[0];return m;
  }
  function heal(m){m.hp=stats(m)[0];m.st=null;m.mv.forEach(k=>k.pp=MOVES[k.id].pp)}
  const name=m=>SPECIES[m.sp].n;
  const chip=t=>`<span class="ty" style="background:${TYPES[t][1]}">${TYPES[t][0]}</span>`;

  let live=null;
  function start(cfg){
    if(live)live.kill();
    const {root,game,done}=cfg,wild=!cfg.leader,foes=cfg.foes.map(([sp,lv])=>make(sp,lv));
    if(cfg.elite)foes.forEach(m=>{m.elite=1;m.hp=max(m)});
    let dead=false,paused=false,raf=0,last=0,t=0,jobs=[],picks=null,back=null,skip=null,megaOn=false,megaUsed=false,runs=0,foeAt=0,over=false;
    const side=[{m:game.team.find(m=>m.hp>0),up:{},seen:new Set()},{m:foes[0],up:{}}];
    side[0].seen.add(side[0].m);
    function max(m){return Math.floor(stats(m)[0]*(m.elite?1.15:1))}
    const SAFE={levitacion:7,absorbeagua:1,absorbelec:3,absorbefuego:0,herbivoro:2},TOUCH={estatica:'paralizar',cuerpollama:'quemar',puntotoxico:'envenenar'};
    const against=(q,b)=>SAFE[ab(b)]===q.t?0:effect(q.t,sp(b).t);
    const stage=k=>k>=0?(2+k)/2:2/(2-k);
    const form=s=>s.as||s.m,sp=s=>SPECIES[form(s).sp],ab=s=>SPECIES[s.m.sp].ab;
    const stat=(s,i,k)=>{const x=stats(form(s))[i]*stage(s.up[k]||0)*(k==='atk'&&s.m.st&&ab(s)==='agallas'?1.5:1)*(k==='atk'&&ab(s)==='potencia'?2:1)*(s.mega?1.3:1)*(s.m.elite?1.08:1);return Math.max(1,x*(k==='spd'&&s.m.st==='par'?.25:1))};

    root.innerHTML=`<div class="cb${cfg.indoors?' in':''}"><div class="cb-bg"></div><canvas></canvas>
      <section class="cb-plate foe"></section><section class="cb-plate me"></section>
      <div class="cb-box"><p role="status" aria-live="polite"></p><div class="cb-menu"></div></div></div>`;
    const ui=root.firstChild,cv=ui.querySelector('canvas'),c=cv.getContext('2d'),text=ui.querySelector('p'),menu=ui.querySelector('.cb-menu'),bg=ui.querySelector('.cb-bg');
    const plates=[ui.querySelector('.me'),ui.querySelector('.foe')];
    const view=[{x:-420,a:1,s:1,y:0,f:0,hp:1},{x:420,a:1,s:1,y:0,f:0,hp:1}],parts=[];

    /* Tiempo: todo pasa por un único fotograma, para poder pausar. */
    const run=(ms,fn)=>new Promise(ok=>jobs.push({t:0,ms:ms/(window.BATTLE_SPEED||1),fn,ok}));
    const wait=ms=>run(ms,null);
    function frame(now){
      if(dead||paused)return;raf=requestAnimationFrame(frame);
      const dt=Math.min(50,now-last||16);last=now;t+=dt/1000;
      for(const j of [...jobs]){j.t+=dt;const p=Math.min(1,j.t/j.ms);if(j.fn)j.fn(p);if(p>=1){jobs.splice(jobs.indexOf(j),1);j.ok()}}
      paint(dt);
    }
    const spot=i=>i?[cv.width*.735,160]:[cv.width*.24,306];
    const off=document.createElement('canvas');off.width=off.height=460;const oc=off.getContext('2d');
    const shOff=document.createElement('canvas');shOff.width=shOff.height=460;const shc=shOff.getContext('2d');
    const back_=document.createElement('canvas');
    function field(W){
      const w=Math.ceil(W/3),H=154;
      if(back_.width!==w){back_.width=w;back_.height=H;window.Campo.paint(back_.getContext('2d'),w,H,cfg.place,cfg.night)}
      c.drawImage(back_,0,0,w*3,H*3);
    }
    function paint(dt){
      const W=root.clientWidth||1080;if(cv.width!==W){cv.width=W;cv.height=608}
      c.imageSmoothingEnabled=false;field(W);
      // Partículas ambientales sutiles de la arena (esporas, lluvia, polen, brasas)
      if(cfg.place==='prisma'){
        c.fillStyle='rgba(120,224,255,0.34)';
        for(let i=0;i<36;i++){const y=(i*97+t*320)%450,x=(i*151+W*2-y*.25)%W;c.fillRect(Math.round(x),Math.round(y),2,12)}
      }else if(cfg.place==='fungi'||cfg.place==='bronce'||cfg.place==='bosque'){
        const mk=cfg.place==='fungi'?'#72f8e4':cfg.place==='bronce'?'#ffb860':'#e8ffb0';
        c.fillStyle=mk;
        for(let i=0;i<18;i++){
          const a=.16+.35*Math.max(0,Math.sin(t*1.6+i*2.3));if(a<.18)continue;
          c.globalAlpha=a;const x=(i*137+t*(cfg.place==='bronce'?26:12))%W,y=(i*79+Math.sin(t+i)*18+(cfg.place==='bronce'?-t*22:0)+440)%440;
          c.fillRect(Math.round(x),Math.round(y),4,4);
        }
        c.globalAlpha=1;
      }
      for(const i of [1,0]){
        const [x,y]=spot(i),v=view[i],s=side[i],big=(i?288:336)*v.s*(s.mega?1.08:1),fy=y+(i?112:142);
        if(v.a<=0||!s.m)continue;
        const base=i?288:336;oc.clearRect(0,0,460,460);Creatures.draw(oc,form(s).sp,230,230,base,t+i,!!i,!i);
        // Sombra animada proyectada con la silueta del Pokémon (seña de identidad de Pokémon Añil)
        shc.clearRect(0,0,460,460);shc.drawImage(off,0,0);
        shc.globalCompositeOperation='source-in';shc.fillStyle='#0c152e';shc.fillRect(0,0,460,460);shc.globalCompositeOperation='source-over';
        const pulse=Math.sin(t*3.6+i*2.1),sx=1+pulse*.016,sy=1-pulse*.022;
        const z=big*460/base,dw=Math.round(z*sx),dh=Math.round(z*sy);
        c.save();c.globalAlpha=v.a*.32;c.translate(Math.round(x+v.x),Math.round(fy));
        c.transform(1,0,i?-.32:.28,.23,0,0);
        c.drawImage(shOff,-Math.round(dw/2),-Math.round(dh*.86),dw,dh);
        c.restore();
        if(v.f>0||s.mega){oc.globalCompositeOperation='source-atop';oc.globalAlpha=v.f>0?v.f:.16+.08*Math.sin(t*4);oc.fillStyle=v.f>0?(v.k||'#fff'):'#ffd34d';oc.fillRect(0,0,460,460);oc.globalAlpha=1;oc.globalCompositeOperation='source-over'}
        c.globalAlpha=v.a;c.drawImage(off,Math.round(x+v.x-dw/2),Math.round(y+v.y+z/2-dh),dw,dh);c.globalAlpha=1;
        if(s.mega&&Math.random()<.3)parts.push({x:x+(Math.random()-.5)*200,y:fy,vx:0,vy:-.16,l:800,k:'#ffd98a',z:8});
      }
      if(cfg.weather==='arena'){c.fillStyle='#f0d090';for(let i=0;i<70;i++){const q=(t*(420+i%7*60)+i*197)%(W+120)-60;c.globalAlpha=.35+i%3*.2;c.fillRect(Math.round(q/4)*4,Math.round(((i*83+t*50)%456)/4)*4,16+i%4*10,4)}c.globalAlpha=1}
      for(const p of [...parts]){
        p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g||0)*dt;p.l-=dt;
        if(p.l<=0){parts.splice(parts.indexOf(p),1);continue}
        c.globalAlpha=Math.min(1,p.l/240);c.fillStyle=p.k;
        if(p.ring){c.strokeStyle=p.k;c.lineWidth=4;c.beginPath();c.arc(p.x,p.y,p.z*(1.6-p.l/420),0,Math.PI*2);c.stroke()}
        else c.fillRect(Math.round(p.x/3)*3,Math.round(p.y/3)*3,p.z,p.z);
      }
      c.globalAlpha=1;
    }
    const burst=(i,color,n=28,v=.38,type=-1)=>{
      const [x,y]=spot(i);
      if(type===4||type===8||type===17||type===15)parts.push({x,y,vx:0,vy:0,l:380,k:color,z:48,ring:1});
      for(let j=0;j<n;j++){
        const a=Math.random()*6.3,q=v*(.3+Math.random());
        const up=type===0?-.18:type===1?-.12:0;
        parts.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q+up,g:type===0?-.0003:type===8||type===4?0:.0005,l:280+Math.random()*420,k:j%4?color:'#fff9e0',z:j%3?8:12});
      }
    };

    /* Textos y marcadores */
    async function say(s,ms=1050){
      text.textContent=s;menu.textContent='';ui.classList.remove('ask');back=null;
      await new Promise(ok=>{let on=true;const end=()=>{if(on){on=false;skip=null;ok()}};skip=end;wait(ms).then(end)});
    }
    function plate(i){
      const m=side[i].m,p=plates[i];if(!m)return;const v=view[i].hp,full=max(m),low=v>.5?'':v>.2?' mid':' low',next=(m.lv+1)**3,prev=m.lv**3;
      p.innerHTML=`<div class="nm"><b>${name(m)}</b><span>Nv. ${m.lv}</span></div><div class="ln">${sp(side[i]).t.map(chip).join('')}${m.st?`<em class="${m.st}">${m.st.toUpperCase()}</em>`:''}<div class="hp-wrap"><span class="hp-lbl">PS</span><div class="hp${low}"><i style="width:${v*100}%"></i></div></div></div>`+
        (i?wild?'':`<div class="dots">${foes.map(f=>`<u class="${f.hp>0?'':'ko'}"></u>`).join('')}</div>`:`<div class="num">${Math.round(v*full)} / ${full}</div><div class="xp-row"><span class="xp-lbl">EXP</span><div class="xp"><i style="width:${clamp((m.xp-prev)/(next-prev)*100,0,100)}%"></i></div></div>`);
    }
    async function drain(i,to){
      const v=view[i],a=v.hp,b=clamp(to,0,1);await run(250+Math.abs(a-b)*900,p=>{v.hp=a+(b-a)*p;const bar=plates[i].querySelector('.hp i');bar.style.width=v.hp*100+'%';bar.parentNode.className='hp'+(v.hp>.5?'':v.hp>.2?' mid':' low');const n=plates[i].querySelector('.num');if(n)n.textContent=Math.round(v.hp*max(side[i].m))+' / '+max(side[i].m)});
    }
    async function enter(i){
      const s=side[i],v=view[i];s.up={};s.mega=false;s.as=null;s.guard=s.guarded=s.flinch=false;s.took=null;if(!i)s.seen.add(s.m);
      Object.assign(v,{x:i?420:-420,y:0,s:1,a:1,f:0,hp:s.m.hp/max(s.m)});plate(i);plates[i].hidden=false;
      const x=v.x;await run(480,p=>v.x=x*(1-p)*(1-p));
      if(ab(s)==='chorroarena'&&cfg.weather!=='arena'){cfg.weather='arena';await say(`${name(s.m)} levanta una tormenta de arena.`,1100)}
      if(ab(s)==='intimidacion'&&side[1-i].m&&side[1-i].m.hp>0&&!plates[1-i].hidden){side[1-i].up.atk=Math.max(-6,(side[1-i].up.atk||0)-1);await say(`Intimidación de ${name(s.m)}: baja el ataque rival.`,1100)}
    }

    /* Menús. Devuelven el valor de la opción pulsada. */
    function ask(prompt,options,{cols=2,cancel=null,cls=''}={}){
      return new Promise(ok=>{
        text.textContent=prompt;menu.textContent='';menu.className='cb-menu c'+cols+' '+cls;ui.classList.add('ask');
        const end=v=>{picks=null;back=null;menu.textContent='';ui.classList.remove('ask');ok(v)};
        options.forEach(o=>{const b=document.createElement('button');b.type='button';b.className=o.cls||'';b.innerHTML=o.html;b.disabled=!!o.off;b.dataset.v=o.v;if(o.color)b.style.setProperty('--k',o.color);b.onclick=e=>{e.stopPropagation();end(o.v)};menu.append(b)});
        picks=[...menu.querySelectorAll('button:not(:disabled)')];if(picks[0]&&matchMedia('(pointer:fine)').matches)picks[0].focus({preventScroll:true});
        back=cancel===null?null:()=>end(cancel);
      });
    }
    const usable=()=>game.team.filter(m=>m.hp>0&&m!==side[0].m);
    async function chooseTeam(forced){
      const o=game.team.map((m,i)=>({v:i,off:m.hp<=0||m===side[0].m,html:`<b>${name(m)}</b><small>Nv. ${m.lv} · ${m.hp}/${max(m)}</small>`}));
      if(!forced)o.push({v:-1,html:'<b>Volver</b>',cls:'min'});
      const r=await ask('¿Quién sale?',o,{cols:3,cancel:forced?null:-1});return r;
    }
    async function command(){
      for(;;){
        const a=await ask(`¿Qué debe hacer ${name(side[0].m)}?`,[{v:'luchar',html:'<b>Luchar</b>',cls:'main',color:'#c9412f'},{v:'bolsa',html:'<b>Mochila</b>',color:'#c98a1e'},{v:'equipo',html:'<b>Equipo</b>',color:'#3f8a46'},{v:'huir',html:'<b>'+(wild?'Huir':'Retirarse')+'</b>',color:'#3a6fae'}],{cls:'cmd'});
        if(a==='luchar'){
          const mine=form(side[0]),canMega=game.seals>=2&&!megaUsed&&SPECIES[mine.sp].t.length>1&&STARTERS.some(s=>SPECIES[s].evolve[0]===side[0].m.sp);
          if(mine.mv.every(k=>k.pp<=0))return {k:'mov',id:'forcejeo'};
          for(;;){
            const o=mine.mv.map((k,i)=>{
              const q=MOVES[k.id],e=q.p?against(q,side[1]):1,cat=!q.p?'EST':q.e?'ESP':'FÍS',catCls=!q.p?'st':q.e?'sp':'ph';
              const ppCls=k.pp<=0?'pp-zero':k.pp<=Math.ceil(q.pp*.25)?'pp-low':'';
              return {v:i,off:k.pp<=0,color:TYPES[q.t][1],cls:'mv',html:`<b><span>${q.n}</span><span class="cat ${catCls}">${cat}${q.p>1?' '+q.p:''}</span></b><small>${TYPES[q.t][0]}${side[1].known&&q.p&&e!==1?e>1?' · muy eficaz':e?' · poco eficaz':' · no afecta':''}</small><i class="${ppCls}">PP ${k.pp}/${q.pp}</i>`};
            });
            if(canMega)o.push({v:'mega',cls:'mega'+(megaOn?' on':''),html:`<b>Megaevolución</b><small>${megaOn?'Lista':'Una por combate'}</small>`});
            o.push({v:-1,html:'<b>Volver</b>',cls:'min'});
            const r=await ask('Elige un movimiento.',o,{cancel:-1,cls:'moves'});
            if(r==='mega'){megaOn=!megaOn;continue}
            if(r===-1){megaOn=false;break}
            return {k:'mov',slot:mine.mv[r],id:mine.mv[r].id};
          }
        }else if(a==='bolsa'){
          const m=side[0].m,r=await ask('Mochila',[{v:'pocion',off:!game.potions||m.hp>=max(m)&&!m.st,html:`<b>Poción ×${game.potions}</b><small>Cura 30 PS y los estados</small>`},{v:'redoma',off:!wild||!game.flasks,html:`<b>Redoma ×${game.flasks}</b><small>${wild?'Para capturar':'No se puede capturar'}</small>`},{v:-1,html:'<b>Volver</b>',cls:'min'}],{cancel:-1});
          if(r!==-1)return {k:r};
        }else if(a==='equipo'){
          if(!usable().length){await say('No hay nadie más en condiciones de luchar.');continue}
          const r=await chooseTeam(false);if(r!==-1)return {k:'cambio',to:game.team[r]};
        }else return {k:'huir'};
      }
    }

    /* Reglas */
    function damage(a,b,q,crit){
      const e=against(q,b),h=ab(a);if(!e)return {e,d:0};
      if(q.fx&&q.fx[0]==='nivel')return {e:1,d:a.m.lv};
      if(q.fx&&q.fx[0]==='devolver')return {e:1,d:a.took&&!!a.took.e===!!q.e?a.took.d*2:0};
      let p=q.p;if(h==='experto'&&p<=60)p*=1.5;if(q.fx&&q.fx[0]==='estado'&&b.m.st)p*=2;
      if({espesura:2,marllamas:0,torrente:1,enjambre:9}[h]===q.t&&a.m.hp<=max(a.m)/3)p*=1.5;
      const A=stat(a,q.e?3:1,q.e?'spa':'atk'),D=stat(b,q.e?4:2,q.e?'spd2':'def');
      let d=Math.floor(Math.floor(Math.floor(2*a.m.lv/5+2)*p*A/D)/50)+2;
      if(crit)d*=1.5;if(sp(a).t.includes(q.t))d*=h==='adaptable'?2:1.5;if(ab(b)==='sebo'&&(q.t===0||q.t===12))d*=.5;if(a.m.st==='que'&&!q.e&&h!=='agallas')d*=.5;
      return {e,d:Math.max(1,Math.floor(d*e))};
    }
    function foeMove(){
      const a=side[1],b=side[0],list=form(a).mv.filter(k=>k.pp>0);if(!list.length)return {id:'forcejeo'};
      const score=list.map(k=>{const q=MOVES[k.id];if(q.p)return damage(a,b,q).d*(q.a||100)/100/Math.max(1,b.m.hp)*100;
        if(q.fx[0]==='curar')return a.m.hp<max(a.m)*.4?70:0;if(/^(paralizar|dormir|quemar|envenenar)$/.test(q.fx[0]))return b.m.st?0:35;if(q.fx[0]==='transformar')return a.as?0:200;if(q.fx[0]==='proteger')return 8;if(q.fx[0]==='copiar')return 20;
        const s=a.up[q.fx[0]]||0;return cfg.leader?(q.fx[0]==='atk'&&q.fx[1]<0?(b.up.atk||0)>-1?18:0:s<1?20:0):16});
      if(cfg.leader&&Math.random()<.8)return list[score.indexOf(Math.max(...score))];
      let r=Math.random()*score.reduce((n,x)=>n+x+4,0);return list.find((k,i)=>(r-=score[i]+4)<=0)||list[0];
    }
    const who=i=>i?(wild?side[1].m.sp<1000?'El '+name(side[1].m).toLowerCase()+' salvaje':name(side[1].m)+' salvaje':name(side[1].m)+' rival'):name(side[0].m);
    // Pone un problema de estado si el tipo no lo impide. Devuelve si ha tenido efecto.
    async function afflict(i,k){
      const s=side[i],no={quemar:[0],paralizar:[3],envenenar:[14,16],dormir:[],helar:[12]}[k];if(s.m.hp<=0||s.m.st||sp(s).t.some(x=>no.includes(x)))return false;
      s.m.st={quemar:'que',paralizar:'par',envenenar:'env',dormir:'dor',helar:'con'}[k];if(k==='dormir')s.m.zz=rand(1,3);plate(i);
      await say(who(i)+{quemar:' se ha quemado.',paralizar:' queda paralizado.',envenenar:' queda envenenado.',dormir:' se queda dormido.',helar:' queda congelado.'}[k]);return true;
    }
    async function use(i,id,slot){
      const a=side[i],b=side[1-i];let q=id==='forcejeo'?{n:'Forcejeo',t:11,p:50,a:100}:MOVES[id];
      if(a.m.hp<=0||b.m.hp<=0||dead)return;
      if(a.flinch){a.flinch=false;return say(who(i)+' se amedrenta y no se mueve.')}
      if(a.m.st==='par'&&Math.random()<.25)return say(who(i)+' está paralizado y no se mueve.');
      if(a.m.st==='dor'){if((a.m.zz=(a.m.zz??rand(1,3))-1)>=0)return say(who(i)+' está dormido como un tronco.');a.m.st=null;delete a.m.zz;plate(i);await say('¡'+who(i)+' se despierta!',800)}
      if(a.m.st==='con'){if(Math.random()>.2&&q.t!==0)return say(who(i)+' está congelado.');a.m.st=null;plate(i);await say('¡'+who(i)+' se descongela!',800)}
      if(slot)slot.pp--;
      say(who(i)+' usa '+q.n+'.',900);
      if(q.fx&&q.fx[0]==='copiar'&&b.last&&b.last!=='copion'){await wait(700);q=MOVES[b.last]||q;say('Copia '+q.n+'.',700)}
      a.last=id;
      const v=view[i],w=view[1-i],d=i?-1:1,color=TYPES[q.t][1];
      await run(150,p=>v.x=-24*d*p);
      const aim=(a.up.acc||0)<0?3/(3-a.up.acc):1;
      if(b.guard&&(q.p||q.fx&&(/^(paralizar|dormir|quemar|envenenar)$/.test(q.fx[0])||q.fx[1]<0))){await run(150,p=>v.x=-24*d*(1-p));return say(who(1-i)+' se protege.')}
      if(q.a&&Math.random()*100>q.a*aim){await run(150,p=>v.x=-24*d*(1-p));await wait(400);return say('Pero falla.')}
      if(!q.p){
        await run(300,p=>{v.x=-24*d*(1-p);v.f=Math.sin(p*3.14)*.7;v.k='#fff2c0'});v.f=0;await wait(450);
        if(q.fx[0]==='curar'){a.m.hp=Math.min(max(a.m),a.m.hp+Math.floor(max(a.m)/2));await drain(i,a.m.hp/max(a.m));plate(i);return say(who(i)+' recupera vida.')}
        if(q.fx[0]==='proteger'){if(a.guarded){a.guarded=false;return say('Pero falla.')}a.guard=a.guarded=true;return say(who(i)+' se prepara para cubrirse.')}
        if(q.fx[0]==='copiar')return say('Pero falla.');
        if(q.fx[0]==='transformar'){if(a.as)return say('Pero falla.');a.as={sp:form(b).sp,lv:a.m.lv,iv:a.m.iv,nat:a.m.nat,mv:form(b).mv.map(k=>({id:k.id,pp:5}))};burst(i,'#f0a0e0',40);plate(i);return say(who(i)+' se transforma en '+SPECIES[a.as.sp].n+'.')}
        if(q.fx[0]==='paralizar'){if(b.m.st||sp(b).t.includes(3)||!against(q,b))return say('No tiene efecto.');b.m.st='par';plate(1-i);return say(who(1-i)+' queda paralizado.')}
        if(/^(dormir|quemar|envenenar)$/.test(q.fx[0]))return await afflict(1-i,q.fx[0])||say('No tiene efecto.');
        const down=q.fx[1]<0,s=down?b:a,k=q.fx[0],label={atk:'ataque',def:'defensa',spd:'velocidad',acc:'precisión',spa:'ataque especial',spd2:'defensa especial'}[k];
        if(Math.abs((s.up[k]||0)+q.fx[1])>6)return say('No ocurre nada.');
        s.up[k]=(s.up[k]||0)+q.fx[1];if(k==='atk'&&!down)s.up.spa=(s.up.spa||0)+1;
        return say(`${/^(def|vel|pre)/.test(label)?'La':'El'} ${label} de ${who(down?1-i:i).replace(/^El /,'el ')} ${down?'baja':Math.abs(q.fx[1])>1?'sube mucho':'sube'}.`.replace(' de el ',' del '));
      }
      const crit=!(q.fx&&/nivel|devolver/.test(q.fx[0]))&&Math.random()<(q.c||ab(a)==='afortunado'?1/8:1/24),{e,d:base}=damage(a,b,q,crit);
      if(!q.e)await run(170,p=>v.x=(-24+170*p)*d);
      else{const [x,y]=spot(i),[X,Y]=spot(1-i);await run(330,p=>{v.x=-24*d*(1-p);for(let n=0;n<3;n++)parts.push({x:x+(X-x)*p+(Math.random()-.5)*50,y:y+(Y-y)*p-Math.sin(p*3.14)*50+(Math.random()-.5)*50,vx:0,vy:0,l:260,k:n?color:'#fff7dc',z:n?12:8})})}
      if(!e){await run(180,p=>v.x*=1-p);await wait(350);return say('No afecta a '+who(1-i).replace(/^El /,'el ')+'.')}
      if(!base){await run(180,p=>v.x*=1-p);return say('Pero falla.')}
      let hit=Math.min(b.m.hp,Math.max(1,Math.floor(base*rand(85,100)/100)));const firm=ab(b)==='robustez'&&b.m.hp===max(b.m)&&hit===b.m.hp&&hit>1;if(firm)hit--;b.took={d:hit,e:q.e};
      burst(1-i,color,e>1?48:28,e>1?.55:.38,q.t);const x0=v.x;
      bg.classList.remove('hit');void bg.offsetWidth;if(e>1||crit)bg.classList.add('hit');
      await run(360,p=>{v.x=x0*(1-p);w.x=Math.sin(p*25)*14*(1-p);w.f=p<.7&&Math.floor(p*14)%2?.8:0;w.k='#fff'});w.f=0;v.x=w.x=0;
      b.m.hp-=hit;await drain(1-i,b.m.hp/max(b.m));
      if(crit)await say('¡Golpe crítico!',800);
      if(e>1)await say('¡Es muy eficaz!',850);else if(e<1)await say('No es muy eficaz…',850);
      if(!i)side[1].known=true;
      if(firm)await say(who(1-i)+' aguanta gracias a Robustez.',900);
      if(!q.e&&id!=='forcejeo'){
        if(TOUCH[ab(b)]&&Math.random()<.3)await afflict(i,TOUCH[ab(b)]);
        if(ab(b)==='pieltosca'){a.m.hp=Math.max(0,a.m.hp-Math.max(1,Math.floor(max(a.m)/8)));await drain(i,a.m.hp/max(a.m));await say(who(i)+' se araña con la piel rival.',800)}
      }
      if(id==='forcejeo'){a.m.hp=Math.max(0,a.m.hp-Math.ceil(max(a.m)/4));await drain(i,a.m.hp/max(a.m));await say(who(i)+' se resiente del esfuerzo.')}
      if(q.fx&&q.fx[0]==='retroceso'){a.m.hp=Math.max(0,a.m.hp-Math.max(1,Math.floor(hit*q.fx[1]/100)));await drain(i,a.m.hp/max(a.m));await say(who(i)+' también se hace daño.',800);return}
      if(!q.fx||b.m.hp<=0&&q.fx[0]!=='drenar')return;
      if(q.fx[0]==='amedrentar'){if(Math.random()*100<q.fx[1])b.flinch=true;return}
      if(q.fx[0]==='spd'){a.up.spd=Math.min(6,(a.up.spd||0)+1);return say('La velocidad de '+who(i).replace(/^El /,'el ')+' sube.')}
      if(q.fx[0]==='bajar'){b.up[q.fx[2]]=Math.max(-6,(b.up[q.fx[2]]||0)-1);return say('La precisión de '+who(1-i).replace(/^El /,'el ')+' baja.')}
      if(q.fx[0]==='drenar'){a.m.hp=Math.min(max(a.m),a.m.hp+Math.ceil(hit/2));await drain(i,a.m.hp/max(a.m));await say(who(i)+' absorbe vida.',800)}
      else if(!b.m.st&&/quemar|paralizar|envenenar|dormir|helar/.test(q.fx[0])&&Math.random()*100<q.fx[1])await afflict(1-i,q.fx[0]);
    }
    async function faint(i){
      const v=view[i];await run(420,p=>{v.y=130*p*p;v.a=1-p});plates[i].hidden=true;await say(who(i)+' se debilita.');
    }
    async function reward(){
      const f=side[1].m,list=[...side[0].seen].filter(m=>m.hp>0&&m.lv<MAX);
      const share=Math.max(1,Math.floor(SPECIES[f.sp].exp*f.lv*(wild?1:1.5)*XP/7/Math.max(1,list.length)));
      for(const m of list){
        m.xp+=share;await say(`${name(m)} gana ${share} puntos de experiencia.`,900);
        while(m.lv<MAX&&m.xp>=(m.lv+1)**3){
          const was=max(m);m.lv++;m.hp+=max(m)-was;
          if(m===side[0].m){view[0].hp=m.hp/max(m);burst(0,'#ffe08a',30,.3)}plate(0);await say(`¡${name(m)} sube al nivel ${m.lv}!`);
          await teach(m,SPECIES[m.sp].m[m.lv]);
        }
        plate(0);
      }
      side[0].seen=new Set(side[0].m.hp>0?[side[0].m]:[]);
    }
    async function teach(m,id){
      if(!id||m.mv.some(k=>k.id===id))return;
      if(m.mv.length<4){m.mv.push({id,pp:MOVES[id].pp});return say(`¡${name(m)} aprende ${MOVES[id].n}!`)}
      const r=await ask(`${name(m)} quiere aprender ${MOVES[id].n} (${TYPES[MOVES[id].t][0]}). ¿Cuál olvida?`,[...m.mv.map((k,i)=>({v:i,cls:'mv',color:TYPES[MOVES[k.id].t][1],html:`<b>${MOVES[k.id].n}</b><small>${TYPES[MOVES[k.id].t][0]}${MOVES[k.id].p?' · '+MOVES[k.id].p:''}</small>`})),{v:-1,html:'<b>No aprender</b>',cls:'min'}],{cancel:-1,cls:'moves'});
      if(r>=0){const old=MOVES[m.mv[r].id].n;m.mv[r]={id,pp:MOVES[id].pp};await say(`Olvida ${old} y aprende ${MOVES[id].n}.`)}
    }
    async function evolve(){
      for(const m of game.team){
        const S=SPECIES[m.sp],e=S.branch?[S.branch[rand(0,S.branch.length-1)],S.evolve[1]]:S.evolve;if(!e||m.lv<e[1]||m.hp<=0)continue;
        const v=view[0];side[0].m=m;side[0].mega=false;plates[1].hidden=true;view[1].a=0;Object.assign(v,{x:0,y:0,a:1,s:1,hp:m.hp/max(m)});plate(0);
        await say(`¡Algo le pasa a ${name(m)}!`,1300);
        const old=name(m),sp=m.sp;v.k='#fff';await run(1700,p=>{v.f=Math.min(1,p*1.5);m.sp=p>.4&&Math.floor(p*p*22)%2?e[0]:sp;v.s=1+Math.sin(p*3.14)*.1});
        const was=(m.sp=sp,max(m));m.sp=e[0];m.hp+=max(m)-was;view[0].hp=m.hp/max(m);burst(0,'#ffe9a8',70,.6);plate(0);await run(700,p=>v.f=1-p);v.f=0;
        await say(`¡${old} ha evolucionado a ${name(m)}! Ahora es ${SPECIES[m.sp].t.map(x=>TYPES[x][0]).join(' y ')}.`,2300);
        for(const l in SPECIES[m.sp].m)if(+l<=m.lv&&+l>=e[1])await teach(m,SPECIES[m.sp].m[l]);
      }
    }
    async function finish(result){
      if(over)return;over=true;if(result==='won'||result==='caught')await evolve();
      if(dead)return;kill();done(result);
    }
    async function capture(){
      game.flasks--;await say('Lanzas una redoma.',700);
      const m=side[1].m,v=view[1];await run(420,p=>{v.s=1-p*.8;v.f=p;v.k='#b4ffe0'});burst(1,'#b4ffe0',30);
      const M=max(m),a=(3*M-2*m.hp)*SPECIES[m.sp].rate*1.5/(3*M)*(m.st?1.5:1),ok=65536*Math.pow(Math.min(1,a/255),.25);
      let n=0;while(n<3&&Math.random()*65536<ok){n++;await run(420,p=>v.x=Math.sin(p*12)*12);v.x=0}
      if(n===3&&Math.random()*65536<ok){
        burst(1,'#ffe08a',50,.5);await say(`¡${name(m)} se queda en la redoma!`,1500);
        if(game.team.length<6)game.team.push(m);else{(game.box=game.box||[]).push(m);await say('El equipo está lleno. Lo guardas en el taller.')}
        await finish('caught');return true;
      }
      await run(260,p=>{v.s=.2+.8*p;v.f=1-p});v.f=0;v.s=1;await say(['Se escapa enseguida.','Casi parecía dentro.','¡Por muy poco!','¡Por muy poco!'][n]);
    }
    async function turn(act,foe){
      const mine=side[0];
      if(act.k==='huir'){
        if(!wild){const sure=await ask('¿Retirarte del duelo?',[{v:0,html:'<b>Seguir luchando</b>'},{v:1,html:'<b>Retirarse</b>'}],{cancel:0});if(!sure)return 'again';await say('Te retiras del duelo.');await finish('fled');return}
        runs++;const a=stat(mine,5,'spd'),b=stat(side[1],5,'spd');if(a>=b||Math.random()*256<a*128/b+30*runs){await say('Escapas sin problemas.');await finish('fled');return}
        await say('¡No puedes escapar!');
      }else if(act.k==='cambio'){const v=view[0];await say(`Vuelve, ${name(mine.m)}.`,600);await run(260,p=>{v.x=-420*p});mine.m=act.to;await say(`¡Adelante, ${name(mine.m)}!`,500);await enter(0)}
      else if(act.k==='pocion'){game.potions--;const m=mine.m;m.hp=Math.min(max(m),m.hp+30);m.st=null;await say(`Usas una poción con ${name(m)}.`,700);await drain(0,m.hp/max(m));plate(0)}
      else if(act.k==='redoma'){if(await capture())return}
      const order=[];
      if(act.k==='mov'){
        if(megaOn){megaOn=false;megaUsed=true;await say(`¡${name(mine.m)} megaevoluciona!`,900);burst(0,'#ffd34d',80,.6);await run(500,p=>{view[0].f=Math.sin(p*3.14);view[0].k='#ffd34d'});view[0].f=0;mine.mega=true}
        const p0=MOVES[act.id]?.first||0,p1=MOVES[foe.id]?.first||0,s0=stat(mine,5,'spd'),s1=stat(side[1],5,'spd');
        order.push(0,1);if(p1>p0||p1===p0&&(s1>s0||s1===s0&&Math.random()<.5))order.reverse();
      }else order.push(1);
      for(const i of order){
        await use(i,i?foe.id:act.id,i?foe:act.slot);if(dead)return;
        if(side[1].m.hp<=0||side[0].m.hp<=0)break;
      }
      for(const s of side)if(ab(s)==='impulso'&&s.m.hp>0)s.up.spd=Math.min(6,(s.up.spd||0)+1);
      for(const s of side){s.guarded=s.guard;s.guard=s.flinch=false;s.took=null}
      for(const i of [0,1]){const s=side[i];if(s.m.hp>0&&side[1-i].m.hp>0&&(s.m.st==='que'||s.m.st==='env')){s.m.hp=Math.max(0,s.m.hp-Math.max(1,Math.floor(max(s.m)/8)));await drain(i,s.m.hp/max(s.m));await say(who(i)+(s.m.st==='que'?' sufre por la quemadura.':' sufre por el veneno.'),800)}}
      if(cfg.weather==='arena'&&side.every(s=>s.m.hp>0)){
        let told=false;
        for(const i of [0,1]){const s=side[i];if(sp(s).t.some(x=>x===7||x===10||x===16)||s.m.hp<=0)continue;if(!told){told=true;await say('La tormenta de arena no afloja.',700)}s.m.hp=Math.max(0,s.m.hp-Math.max(1,Math.floor(max(s.m)/16)));await drain(i,s.m.hp/max(s.m))}
      }
      if(side[0].m.hp<=0)await faint(0);
      if(side[1].m.hp<=0){
        await faint(1);await reward();
        if(++foeAt>=foes.length){if(!wild)await say(`¡Has vencido a ${cfg.leader}!`,1500);await finish('won');return}
      }
      if(side[0].m.hp<=0){
        if(!usable().length){await say('No te quedan compañeros en pie.',1500);await finish('lost');return}
        side[0].m=game.team[await chooseTeam(true)];await say(`¡Adelante, ${name(side[0].m)}!`,500);await enter(0);
      }
      if(side[1].m.hp<=0){side[1].m=foes[foeAt];side[1].known=false;await say(`${cfg.leader} saca a ${name(foes[foeAt])}.`,900);await enter(1)}
    }
    async function fight(){
      plates[0].hidden=plates[1].hidden=true;raf=requestAnimationFrame(frame);
      if(!side[0].m)return finish('lost');
      if(!wild&&cfg.portrait&&window.Figures&&Figures.has(cfg.portrait)){
        const v=document.createElement('div'),k=document.createElement('canvas');v.className='cb-vs';k.width=48;k.height=44;const g=k.getContext('2d');Figures.draw(g,cfg.portrait,24,42);
        v.innerHTML='<i></i><span></span><b>VS</b>';v.querySelector('span').textContent=cfg.leader;v.append(k);ui.append(v);await wait(1700);v.remove();
      }
      if(dead)return;
      say(wild?`¡Aparece ${side[1].m.sp<1000?'un '+name(side[1].m).toLowerCase():name(side[1].m)} salvaje!`:`${cfg.leader} te desafía. Saca a ${name(side[1].m)}.`,1500);await enter(1);await wait(wild?500:900);
      say(`¡Adelante, ${name(side[0].m)}!`,900);await enter(0);await wait(350);
      if(cfg.option===0){side[0].up={atk:1,spa:1};await say('Tu respuesta pesa. Empiezas con más ataque.')}
      if(cfg.option===1){side[0].up={def:1,spd2:1};await say('Tu respuesta te cubre. Empiezas con más defensa.')}
      if(cfg.boost===1)side[0].up={def:1,spd2:1};
      if(cfg.boost===-1)side[1].up={...side[1].up,atk:1,spa:1};
      if(cfg.negative)await say('Vía negativa: antes de cada turno solo te dirá lo que no va a usar.',2600);
      if(cfg.weather==='arena')await say('Se levanta una tormenta de arena. Solo Tierra, Roca y Acero la aguantan sin daño.',2300);
      let round=0;
      while(!dead&&!over){
        // El ciclo de las dinastías: cada tres turnos cambia de generación el equipo del líder.
        if(cfg.cycle&&round%3===0){
          const G=[['Primera generación: acaban de llegar del desierto. Sube el ataque de Ibn Jaldún.',{atk:1,spa:1}],['Segunda generación: ya tienen palacio. Suben las defensas y baja el empuje.',{def:1,spd2:1}],['Tercera generación: nadie recuerda por qué luchaba. Bajan sus defensas. ¡Ahora!',{def:-1,spd2:-1,atk:-1}]][round/3%3];
          Object.assign(side[1].up,{atk:0,spa:0,def:0,spd2:0},G[1]);await say(G[0],2500);
        }
        round++;
        const foe=foeMove();
        if(cfg.negative){const no=form(side[1]).mv.filter(k=>k!==foe);if(no.length)await say(`«No voy a usar ${MOVES[no[rand(0,no.length-1)].id].n}».`,1500)}
        let r;do r=await turn(await command(),foe);while(r==='again');
      }
    }
    function kill(){if(dead)return;dead=true;cancelAnimationFrame(raf);jobs=[];root.textContent='';if(live===api)live=null}
    const api={kill,
      pause(on){if(dead||on===paused)return;paused=on;cancelAnimationFrame(raf);if(!on){last=performance.now();raf=requestAnimationFrame(frame)}},
      key(k){
        if(k==='Escape'){if(back)back();return true}
        if(!picks){if(k==='Enter'&&skip){skip();return true}return false}
        const now=picks.indexOf(document.activeElement);if(k==='Enter'){(picks[now]||picks[0]).click();return true}
        const d={ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0],ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1]}[k];if(!d)return false;
        if(now<0){picks[0].focus();return true}
        const at=b=>{const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},[x,y]=at(picks[now]);let best=null,score=1e9;
        for(const b of picks){const [u,v]=at(b),along=(u-x)*d[0]+(v-y)*d[1],aside=Math.abs((u-x)*d[1])+Math.abs((v-y)*d[0]);if(along>6&&along+aside*2<score){score=along+aside*2;best=b}}
        if(best)best.focus();return true;
      }};
    live=api;ui.onclick=()=>{if(!picks&&skip)skip()};fight();
  }
  window.Battle={start,make,heal,stats,name,chip,TYPES,MOVES,SPECIES,STARTERS,NATURES,ABILITIES,effect,key:k=>live?live.key(String(k)):false,pause:on=>live&&live.pause(!!on)};
})();
