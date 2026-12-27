/* Puerto Bronce, región de vapor: vecinos, objetos, gimnasios 5 a 8 y atardecer.
   Diálogos ficticios que parafrasean ideas documentadas en docs/02-vapor.md; ninguna línea es una cita literal. */
window.Regions = window.Regions || {};
(() => {
  'use strict';
  const T=24,PW=864,PH=624,zone=World.maps[0];

  const talk={
    /* ── Vecinos ── */
    vigilante:{name:'Vigilante',first:[
      'Buenas. Hago la ronda y después la olvido, que es lo que manda el reglamento. Esta semana no me ha salido.',
      'Recuerdo una nevada que el Archivo niega. Y como vigilante me toca firmar que no pasó nada.',
      'Kant, el de ahí dentro, me lo partió en dos. En el puesto, cumple. Fuera, escribe a los lectores y critica la orden que has cumplido.',
      'A lo del puesto lo llama uso privado de la razón, y a lo de los lectores, uso público. Yo lo tenía al revés, como medio puerto.',
      'Me parece bien. Lo que pasa es que, cuando sale el artículo, la orden ya está cumplida.'
    ],again:['He escrito el artículo contra el archivo. Mañana me toca archivarlo a mí.']},
    jacobi:{name:'Jacobi',first:[
      '¿Usted sabe que esta plaza existe? No me lo demuestre, que se hace de noche. Lo sabe y ya está.',
      'Toda prueba se apoya en otra, y esa en otra más. En algún momento hay que pisar un suelo que nadie ha demostrado.',
      'A pisar ahí lo llamo creer. Me acusan de dar sermones, y solo hablo de lo que ha hecho usted para cruzar la plaza.',
      'Kant contesta que con un salto así cualquier iluminado se da la razón. Eso, por desgracia, también es verdad.'
    ],again:['Kant dice que algo nos afecta y que de ese algo no podemos saber nada. Yo le pregunto cómo sabe entonces que nos afecta. Ahí se pone a pasear.']},
    criada:{name:'Criada',first:[
      'Salgo a por aceite. El señor ha tocado la campanilla porque se apaga la lámpara. De dónde sale la luz, no lo sabe.',
      'Quiere que lo admire. Pero como a mí no me toma en serio, mi admiración tampoco le sirve de mucho.',
      'Yo, de tanto arreglar la casa, me la encuentro hecha a mi manera. Hay un cajón que cierra bien gracias a mí, y lo abro solo por gusto.',
      'Hegel lo cuenta muy bien. Luego la gente entiende que al final mando yo. Mire el cubo y dígame quién lo lleva.'
    ],again:['También probé a sentirme libre por dentro. Muy agradable. El cubo pesaba lo mismo.']},
    goethe:{name:'Goethe',first:[
      'Escribí de un hombre que ganaba tierra al mar. Le estorbaba la casita de dos ancianos, justo donde quería mirar su obra.',
      'Fausto mandó que los trasladaran. Los mataron, y él se quejó de que eso no era lo que había pedido.',
      'Al final, ya ciego, oye palas y cree que levantan su gran proyecto. Le están cavando la tumba.',
      'Y yo voy y lo salvo. Muchos me lo reprochan. Tuve la prudencia de que esa parte se publicara después de mi muerte.'
    ],again:['Cuando le enseñen el plano de un puerto nuevo, busque la casita. Suele estar dibujada muy pequeña.']},
    marta:{name:'Marta, fogonera',first:[
      'Cuidado con la manga, que mancho. Ayer me quemé esta mano y hoy amanece sana, así que nadie me debe una cura.',
      'La jornada me la pagan como se acordó. En la nómina no me roban, que la repaso yo con lápiz.',
      'El truco es otro. A media tarde ya he sacado lo que cuesta pagarme, y me quedan horas de pala.',
      'Luego trajeron una caldera que ahorra trabajo. Me pusieron dos. Trabajo se habrá ahorrado, pero a mí no me ha llegado.'
    ],again:['Dicen que la máquina no tiene la culpa. Estoy de acuerdo. La máquina no ha puesto el horario.']},
    cocinera:{name:'Cocinera',first:[
      'Coge un cuenco. La sopa es de ayer, como todo en este puerto.',
      'Los de la caldera entran a las seis cenados, dormidos y con la camisa limpia. En su recibo eso no aparece.',
      'Hay compañeras que piden un salario por el trabajo de casa. Fregar no les gusta. Quieren que se vea que es trabajo, y así poder negarse.',
      'Otras temen que, si nos pagan por ello, no nos dejen salir nunca de la cocina.',
      'Lo discutimos todas las noches. Después hay que fregar los cuencos, y ahí se acaba la teoría.'
    ],again:['¿Huelga? Claro que sí. Dime quién les hace la cena a los huelguistas y seguimos hablando.']},
    delegada:{name:'Delegada',first:[
      'Firma aquí. Bueno, léelo antes, que luego me dicen.',
      'Tengo a los inquilinos, a las enfermeras y a los fogoneros. Cada uno pide lo suyo, y nadie pensaba ir a la reunión del otro.',
      'Laclau y Mouffe dicen que esa unión no viene dada por el oficio. Hay que montarla, con un nombre común y alguien enfrente.',
      'El nombre nos ha llevado tres tardes. Un fogonero viejo dice que, si no paramos la fábrica, el nombre no va a parar nada.',
      'Puede que tenga razón. Lo he apuntado para la cuarta tarde.'
    ],again:['A los de enfrente los quiero vencer, no hacer desaparecer. Mañana habrá otra discusión y hará falta gente.']},
    farera:{name:'Farera',first:[
      'Esta luz sale de un imán, una bobina y mi brazo. Lo del brazo no lo ponen en el folleto.',
      'Faraday me dejó un imán metido en la bobina y me dijo que mirara la aguja. Miré un buen rato. Nada.',
      'Lo saqué, la aguja pegó un salto y creí que lo había roto. La corriente sale cuando el imán se mueve. Quieto, no hay manera.',
      'De joven encuadernaba libros, y de matemáticas iba justo. Dibujó líneas alrededor del imán, y Maxwell les puso después las ecuaciones.'
    ],again:['Si una noche ves el faro apagado, es que he parado a cenar.']},
    deshollinadora:{name:'Deshollinadora',first:[
      'No me des la mano, que luego no te la quitas de encima en una semana.',
      'Cuento polillas en los troncos. Con tanto hollín, los pájaros encuentran antes a las claras, y cada año veo más negras.',
      'Ninguna se ha esforzado en ponerse negra. Unas nacen de un color y otras de otro. Luego unas crían y otras acaban en un pico.',
      'El dueño de la fábrica dice que así se quedan las mejores. ¿Mejores para qué? Que limpie las paredes y verá cuáles se quedan.'
    ],again:['Que algo sobreviva no quiere decir que deba. Las chinches de mi colchón sobreviven estupendamente.']},

    /* ── Inscripciones y objetos ── */
    gaceta:{name:'Gaceta del Puerto',first:[
      '«Se ruega a los lectores que piensen por su cuenta. Las cartas se admiten hasta el jueves.»',
      'Kant llamó Ilustración a salir de una tutela en la que se está bastante cómodo. Pedía valor para pensar sin que otro te dirija.',
      'Alguien ha añadido a lápiz: «Yo ya pienso. Lo que me falta es que me lo publiquen».'
    ],again:['Hay once cartas nuevas. Diez contestan a la primera y una pregunta por un paraguas.']},
    lechuza:{name:'Lechuza de bronce',first:[
      'Tiene las alas a medio abrir. Hegel usó una lechuza que vuela al anochecer para decir que la filosofía comprende una época cuando ya acaba.',
      'Sirve para entender el día que ha pasado. Sobre qué hacer esta noche no dice gran cosa.',
      'En la peana han grabado «tesis, antítesis, síntesis». Debajo, otra mano: «Él no lo explicaba así. Preguntad dentro».'
    ],again:['Está anocheciendo y la lechuza no se mueve. Será por el bronce.']},
    bobina:{name:'Mesa de Faraday',first:[
      'Un imán entra y sale de una bobina de cobre. La aguja salta hacia un lado cuando entra y hacia el otro cuando sale.',
      'Cuando el imán se para, la aguja vuelve a cero. El imán sigue ahí. Lo que falta es que algo cambie.',
      'Al lado hay una libreta: «Apunta antes lo que esperas ver. Si falla, corrige la idea y deja en paz la aguja».'
    ],again:['El imán se para. Cuentas hasta tres. La aguja, a cero otra vez.']},
    tronco:{name:'Tronco tiznado',first:[
      'Hay una polilla clara. Al acercarte ves otra, negra, a dos dedos. Llevaba ahí todo el rato.',
      'En este tronco el hollín la esconde. En uno limpio la verían la primera. La ventaja depende del sitio, y el sitio cambia.',
      'Darwin explicó cómo se conservan las diferencias que ayudan. Cómo pasaban de padres a hijos no lo sabía.'
    ],again:['Ahora hay tres negras. O dos y una mancha.']},
    fichador:{name:'Reloj de fichar',first:[
      'Por la mañana adelanta y por la tarde atrasa. El capataz jura que es la humedad.',
      'El dueño ha comprado la jornada y quiere usarla hasta el final. Marta la ha vendido y quiere poder volver mañana.',
      'Marx veía ahí dos derechos iguales, el de quien compra y el de quien vende. Entre ellos decide la fuerza. Acortar el día por ley también costó peleas.'
    ],again:['Marca la hora de salir. Llevas un rato mirándolo y sigue marcando la hora de salir.']},
    carbon:{name:'Vagoneta de carbón',first:[
      'La caldera nueva gasta menos carbón por cada vuelta. Desde que la instalaron llegan más vagonetas que nunca.',
      'Jevons avisó en 1865. Si el vapor sale más barato, se encuentran muchas más cosas que mover con él.',
      'En el costado pone «Ahorro», con letras muy grandes. No cabe ni una piedra más.'
    ],again:['Han traído otra igual y la han dejado detrás. También es de ahorro.']},

    /* ── Sopa y tren ── */
    olla:{name:'Olla de la cantina',first:['Col, patata y algo que prefieres no preguntar. Está muy caliente. Tu equipo se recupera del todo.'],
      again:['Repites. Tu equipo se recupera del todo y la cocinera hace como que no te ha visto.']},
    tren:{name:'Maquinista',first:['Volvemos a Valdálamo cuando quieras. Salimos a la hora de ayer, como siempre, así que llegas puntual.'],
      again:['Sube. Y no apoyes nada en la caldera.']}
  };

  const objects=[
    {x:13,y:24,kind:'exit',role:'tren'},
    {x:16,y:9,kind:'gym',role:'umbral',gym:0},
    {x:8,y:5,kind:'gym',role:'reverso',gym:1},
    {x:30,y:10,kind:'gym',role:'invernadero',gym:2},
    {x:30,y:16,kind:'gym',role:'turno',gym:3},
    {x:14,y:10,kind:'neighbor',role:'vigilante'},
    {x:15,y:14,kind:'neighbor',role:'jacobi'},
    {x:9,y:6,kind:'neighbor',role:'criada'},
    {x:5,y:16,kind:'neighbor',role:'goethe'},
    {x:29,y:18,kind:'neighbor',role:'marta'},
    {x:22,y:13,kind:'neighbor',role:'cocinera'},
    {x:22,y:16,kind:'neighbor',role:'delegada'},
    {x:31,y:11,kind:'neighbor',role:'farera'},
    {x:29,y:5,kind:'neighbor',role:'deshollinadora'},
    {x:21,y:13,kind:'heal',role:'olla'},
    {x:18,y:10,kind:'note',role:'gaceta'},
    {x:9,y:9,kind:'note',role:'lechuza'},
    {x:32,y:10,kind:'note',role:'bobina'},
    {x:27,y:6,kind:'note',role:'tronco'},
    {x:32,y:17,kind:'note',role:'fichador'},
    {x:31,y:19,kind:'note',role:'carbon'},
    {x:14,y:4,kind:'wild',sp:2,lv:14},
    {x:3,y:17,kind:'wild',sp:0,lv:14},
    {x:10,y:15,kind:'wild',sp:7,lv:15},
    {x:20,y:6,kind:'wild',sp:4,lv:16},
    {x:24,y:18,kind:'wild',sp:1,lv:16},
    {x:32,y:7,kind:'wild',sp:3,lv:17},
    {x:29,y:21,kind:'wild',sp:5,lv:18}
  ];
  // Las casillas que ocupaban los objetos provisionales de World quedan libres. Como en Caput Fungi,
  // las criaturas no cierran el paso en walk(): el juego las trata como ocupadas mientras sigan ahí.
  const at=(x,y)=>y*36+x,freed=new Set(zone.objects.map(o=>at(o.x,o.y))),solid=new Set(objects.filter(o=>o.kind!=='wild').map(o=>at(o.x,o.y)));
  const map={width:36,height:26,start:[13,22],objects,
    walk:(x,y)=>x>=0&&y>=0&&x<36&&y<26&&(zone.walk(x,y)||freed.has(at(x,y)))&&!solid.has(at(x,y))};

  const gyms=[
    {leader:'Kant y Jacobi',hall:4,story:4,host:'kant',foes:[[7,16],[1,16],[4,17]],
      again:['Ya tiene nuestro sello. Jacobi dice que se fía de usted. Yo he pedido que conste por escrito.','Esta noche seguimos discutiendo. Él da el salto y yo mido dónde cae.'],
      lost:'Kant consulta el reloj. «Descanse. Mañana, a la misma hora, lo volvemos a examinar.»'},
    {leader:'Hegel',hall:5,story:5,host:'hegel',foes:[[14,18],[5,18],[4,19]],
      again:['Me ha vencido, y algo de esta casa se lleva usted puesto. A eso lo llamo superar: se cancela y se conserva.','El señor ha encendido hoy la lámpara. Ha tardado una hora y quiere que se lo reconozcamos.'],
      lost:'Hegel levanta una silla caída. «Ahora sabe por dónde no se sostenía. Con eso ya se empieza.»'},
    {leader:'Darwin y Faraday',hall:6,story:6,host:'faraday',foes:[[2,20],[3,20],[11,21]],
      again:['El señor Darwin ha salido a mirar troncos. Volverá de noche, o cuando se le acabe la libreta.','No saque de una polilla el reglamento de una fábrica. Nos lo piden todas las semanas.'],
      lost:'Faraday endereza la aguja. «Un ensayo fallido también se apunta. Repítalo cuando quiera.»'},
    {leader:'Marx',hall:7,story:7,host:'marx',foes:[[0,22],[6,22],[7,23],[9,24]],
      again:['La gente tiene la tarde libre y no sabe dónde ponerla. Llevaba años queriendo tener ese problema.','Si preguntan por mí los acreedores, no estoy. Si es Marta, dígale que ya voy con el cubo.'],
      lost:'Suena la sirena y Marx recoge los papeles. «Vuelva mañana. Turno, por desgracia, va a haber.»'}
  ];

  /* ── Dibujo ── */
  const ink='#1c1626',sheet=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
  const box=(c,x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h)};
  const frame=(c,x,y,w,h,k,e=ink)=>{box(c,x,y,w,h,e);box(c,x+1,y+1,w-2,h-2,k)};
  function disc(c,x,y,rx,ry,k){for(let j=-ry;j<=ry;j++){const n=Math.round(rx*Math.sqrt(1-(j/(ry+.5))**2));box(c,x-n,y+j,n*2+1,1,k)}}
  let seed=1;const rnd=n=>{seed=(seed*16807)%2147483647;return Math.floor(seed/2147483647*n)};
  const lights=[],stacks=[],doors={};
  let decor,shade,mask,spot,puffs;
  // World prepara su mapa usando objects[3]; se le deja una marca muda y nada más, así no pinta guías ni jefes.
  const mute=[];mute[3]={x:zone.objects[3].x,y:zone.objects[3].y,kind:'plaza'};
  function terrain(c,t){const own=zone.objects;zone.objects=mute;try{World.draw(c,0,t,{})}finally{zone.objects=own}}

  function survey(){
    for(const {x,y,w,h,type} of zone.pieces){
      if(type==='lamp')lights.push([x,y-6,34]);
      if(!w)continue;
      if(type==='tower'){lights.push([x,y-h+16,h>60?44:34]);continue}
      const left=x-w/2+5,span=w-10;
      for(const u of [left+17,x,left+span-17])lights.push([u,y-8,30]);
      if(type==='works')for(const [u,v] of [[left+12,28],[left+25,23],[left+span-17,26]])stacks.push([u,y-62-v]);
    }
    for(const o of objects){
      if(o.kind==='gym'){const p=zone.pieces.find(p=>p.w&&p.y===(o.y+1)*T&&Math.abs(p.x-o.x*T-12)<20);doors[o.gym]=[p.x,p.y]}
      if(o.kind==='neighbor'||o.kind==='note')lights.push([o.x*T+12,o.y*T+2,29]);
      if(o.kind==='heal'||o.kind==='exit')lights.push([o.x*T+12,o.y*T+14,44]);
    }
  }
  function bake(){
    seed=5177;survey();
    decor=sheet(PW,PH);let c=decor.getContext('2d');
    const land=(x,y)=>zone.tile(Math.floor(x/T),Math.floor(y/T))!==' ';
    // Reflejos del último sol, más apretados hacia el oeste.
    for(let i=0;i<330;i++){const x=Math.floor(rnd(1000)*rnd(1000)/1e6*PW),y=rnd(PH/2)*2;if(!land(x,y)&&!land(x+14,y)&&!land(x,y+3)&&!land(x+6,y+40))box(c,x,y,4+rnd(11),i%3?1:2,['#ffb43c','#ff8a4a','#ffe27a'][rnd(3)])}
    // Vía sobre el muelle del sur y polvo de carbón alrededor de las dos fábricas.
    for(let y=556;y<PH;y+=7)box(c,307,y,34,3,'#4a2f2b');
    for(const u of [311,334]){box(c,u,554,3,PH-554,ink);box(c,u,554,1,PH-554,'#b9a7a0')}
    frame(c,305,549,38,7,'#a8493a');box(c,308,551,32,1,'#f0b27a');
    for(const [x,y,w,h,n] of [[656,410,130,50,210],[330,240,132,30,90],[740,440,40,36,90]])
      for(let i=0;i<n;i++){const u=x+rnd(w),v=y+rnd(h);if(land(u,v)&&land(u+3,v))box(c,u,v,1+rnd(3),1,['#5a2f3a','#734a4a','#3a2338'][rnd(3)])}
    // Capa multiplicar de tintas planas: un tono de ocaso y charcos de luz con borde duro.
    shade=sheet(PW,PH);c=shade.getContext('2d');box(c,0,0,PW,PH,'#a4707a');
    for(let y=0;y<26;y++)for(let x=0;x<36;x++)if(zone.tile(x,y)===' ')box(c,x*T,y*T,T,T,'#9c7cae');
    for(const [grow,k] of [[0,'#dba07e'],[-9,'#ffe3b4']])for(const [x,y,r] of lights)if(r+grow>16)disc(c,x,y,r+grow,Math.round((r+grow)*.8),k);
    mask=sheet(PW,PH);mask.getContext('2d').drawImage(shade,0,0);
    // Humo opaco, en cinco tamaños.
    puffs=[2,3,5,7,9].map(r=>{const k=sheet(r*2+3,r*2+3),q=k.getContext('2d'),m=r+1;disc(q,m,m,r+1,r+1,ink);disc(q,m,m,r,r,'#4a2838');disc(q,m-Math.floor(r/4),m-Math.floor(r/4),Math.ceil(r*.7),Math.ceil(r*.7),'#7c4a4c');if(r>3)disc(q,m-Math.floor(r/3),m-Math.floor(r/3),Math.floor(r*.35),Math.floor(r*.35),'#e08a50');return k});
  }

  // Vecinos sin figura propia en Figures: mismo esqueleto, con ropa, pelo y tocado de cada oficio.
  // [abrigo, sombra, delantal o camisa, pelo, brillo del pelo, tocado, color del tocado, brillo del tocado]
  const WEAR={
    vigilante:['#3f5480','#2a3859','#e0b45c','#3a2a30','#5c4142','gorra','#2c3b60','#5670a4'],
    jacobi:['#5a2f5a','#3c2044','#fff8e6','#fff8ee','#ffffff','coleta','#2b2633','#2b2633'],
    cocinera:['#a8574a','#7c3a37','#f6ead0','#5a2f2a','#96513c','cofia','#f1e2c2','#fff8e6'],
    delegada:['#4d5a63','#343e4a','#d9c49a','#2b1f27','#553b41','melena','#b93640','#ec6a5e'],
    farera:['#187b8b','#105868','#f6d37a','#5a2939','#8b3931','sueste','#e0a63c','#ffd978'],
    deshollinadora:['#4a434e','#312b37','#7d6f72','#8a4a2c','#c9753f','visera','#38323d','#655b68']
  },worn=new Map();
  function dressed(role){
    if(!worn.has(role)){
      const k=sheet(48,64),g=k.getContext('2d'),look=WEAR[role];worn.set(role,k);
      if(!look){World.villager(g,.5,35/T,0);return k}
      const [a,b,w,h,l,hat,q,z]=look,x=24,y=56,skin='#f4bd88',warm='#d98a62',soot=role==='deshollinadora';
      disc(g,x,y-1,9,2,'#1c162655');
      for(const s of [-6,1]){box(g,x+s,y-5,6,5,ink);box(g,x+s+1,y-4,4,3,'#6b4433')}
      for(let i=0;i<12;i++){const n=5+Math.floor(i/4);box(g,x-n-1,y-16+i,n*2+3,1,ink);box(g,x-n,y-16+i,n*2+1,1,i>8?b:a);box(g,x+n-1,y-16+i,2,1,b)}
      for(const s of [-10,6]){box(g,x+s,y-15,5,10,ink);box(g,x+s+1,y-14,3,6,s<0?a:b);box(g,x+s+1,y-8,3,2,skin)}
      box(g,x-3,y-15,7,hat==='cofia'?11:7,w);if(hat==='gorra'){box(g,x-3,y-15,7,7,a);for(let i=0;i<3;i++)box(g,x,y-14+i*3,1,1,w)}
      // Cabeza
      for(let i=0;i<16;i++){const n=[5,7,8,9,9,9,9,9,9,9,9,9,8,8,7,5][i];box(g,x-n-1,y-32+i,n*2+3,1,ink);box(g,x-n,y-32+i,n*2+1,1,h)}
      box(g,x-10,y-28,1,7,ink);box(g,x-6,y-31,9,2,l);box(g,x-8,y-28,2,4,l);
      for(let i=0;i<9;i++){const n=i>7?4:i>5?5:6;box(g,x-n,y-26+i,n*2+1,1,skin)}
      box(g,x-6,y-26,13,1,h);box(g,x-5,y-25,3,1,h);box(g,x+3,y-25,4,1,h);
      for(const s of [-4,3]){box(g,x+s,y-23,2,3,ink);box(g,x+s,y-23,1,1,'#fff0d8')}
      box(g,x-6,y-20,2,1,warm);box(g,x+5,y-20,2,1,warm);box(g,x-1,y-19,3,1,'#8d4a3c');
      if(soot){box(g,x+3,y-19,3,2,'#5b4a4b');box(g,x-6,y-22,1,3,'#5b4a4b')}
      if(hat==='gorra'||hat==='visera'){for(let i=0;i<7;i++){const n=[6,8,9,10,10,10,9][i];box(g,x-n-1,y-35+i,n*2+3,1,ink);box(g,x-n,y-35+i,n*2+1,1,i<2?z:q)}box(g,x-9,y-28,20,3,ink);box(g,x-8,y-28,18,1,z);if(!soot)box(g,x-1,y-33,3,3,'#f0c65f')}
      if(hat==='sueste'){for(let i=0;i<7;i++){const n=[4,6,7,8,8,8,8][i];box(g,x-n-1,y-36+i,n*2+3,1,ink);box(g,x-n,y-36+i,n*2+1,1,i<3?z:q)}box(g,x-13,y-30,27,4,ink);box(g,x-12,y-29,25,2,z);box(g,x-12,y-28,25,1,b)}
      if(hat==='cofia'){for(let i=0;i<8;i++){const n=[5,7,9,10,10,10,10,9][i];box(g,x-n-1,y-36+i,n*2+3,1,ink);box(g,x-n,y-36+i,n*2+1,1,i<5?z:q)}for(let i=0;i<5;i++)box(g,x-8+i*4,y-29,2,1,'#c9ab86')}
      if(hat==='melena'){for(const s of [-10,8]){box(g,x+s,y-25,3,12,ink);box(g,x+s+(s<0?1:0),y-25,2,11,h)}box(g,x-9,y-30,19,3,q);box(g,x-7,y-30,9,1,z)}
      if(hat==='coleta'){for(const s of [-11,8]){box(g,x+s,y-26,4,7,ink);box(g,x+s+1,y-25,2,5,l);box(g,x+s+1,y-23,2,1,h)}box(g,x-2,y-15,5,4,'#fff8e6')}
      // Lo que lleva en la mano
      if(role==='vigilante'){box(g,x+8,y-9,1,2,ink);box(g,x+6,y-7,6,8,ink);box(g,x+7,y-6,4,5,'#ffd36b')}
      if(role==='cocinera'){box(g,x+9,y-17,2,12,'#8e6245');disc(g,x+10,y-18,2,2,ink);box(g,x+9,y-19,3,2,'#c9c2c4')}
      if(role==='delegada'){box(g,x-12,y-14,8,10,ink);box(g,x-11,y-13,6,8,'#fbeccb');for(let i=0;i<3;i++)box(g,x-10,y-11+i*2,4,1,'#8d6e62')}
      if(soot){for(let i=0;i<26;i++)box(g,x+10,y-30+i,2,1,'#8e6245');box(g,x+7,y-36,8,6,ink);for(let i=0;i<4;i++)box(g,x+7+i*2,y-37,1,6,'#655b68')}
    }
    return worn.get(role);
  }
  function neighbor(c,o,x,y){
    if(Figures.has&&Figures.has(o.role))Figures.draw(c,o.role,x,y);
    else c.drawImage(dressed(o.role),x-24,y-56);
  }
  const puff=(c,n,x,y)=>c.drawImage(puffs[n],Math.round(x-puffs[n].width/2),Math.round(y-puffs[n].height/2));
  // Vaho: gotas claras que crecen y desaparecen de golpe.
  const steam=(c,x,y,t,wind=0)=>{for(let i=0;i<3;i++){const a=(t*.4+i/3)%1,r=a<.3?1:a<.75?2:1;disc(c,Math.round(x+Math.sin(a*5+i)*3+a*wind),Math.round(y-a*18),r+1,r+1,ink);disc(c,Math.round(x+Math.sin(a*5+i)*3+a*wind),Math.round(y-a*18),r,r,'#fff6e0')}};

  const things={
    gaceta(c,x,y){
      for(const s of [-10,8])frame(c,x+s,y-28,4,28,'#7b4a35');
      frame(c,x-13,y-29,27,19,'#8c5539');box(c,x-15,y-32,31,4,ink);box(c,x-14,y-31,29,2,'#c0803f');
      box(c,x-10,y-26,12,13,'#fbeccb');box(c,x-9,y-25,10,2,'#5a4148');for(let i=0;i<4;i++)box(c,x-9,y-21+i*2,i%2?7:10,1,'#a58d7e');
      box(c,x+4,y-25,7,8,'#e8d2a4');box(c,x+5,y-23,5,1,'#8d6e62');box(c,x+5,y-21,4,1,'#8d6e62');box(c,x+7,y-26,1,2,'#c43f3a');
    },
    lechuza(c,x,y){
      disc(c,x,y-2,12,3,'#1c162655');frame(c,x-9,y-8,19,8,'#8f8792');box(c,x-8,y-7,17,1,'#c9c2c4');
      frame(c,x-7,y-16,15,9,'#a59ca3');box(c,x-6,y-15,2,7,'#d3cccb');box(c,x-3,y-12,9,1,'#5e5566');box(c,x-3,y-10,7,1,'#5e5566');
      for(const s of [-1,1])for(let i=0;i<5;i++)box(c,x+s*(7+i)-1,y-30+i*2,3,8-i,i===4?ink:'#8a5a2c');
      frame(c,x-7,y-34,15,19,'#b57a38');box(c,x-6,y-33,13,1,'#e8b765');
      for(const s of [-7,4]){box(c,x+s,y-37,4,4,ink);box(c,x+s+1,y-36,2,3,'#b57a38')}
      for(const s of [-3,4]){box(c,x+s-2,y-31,4,5,'#f7dc91');box(c,x+s-1,y-30,2,3,ink)}
      box(c,x,y-27,2,3,'#f2a93f');for(let i=0;i<3;i++)for(let j=0;j<4;j++)box(c,x-5+j*3+i%2,y-23+i*3,2,1,'#7d4d26');
    },
    bobina(c,x,y,t){
      // El imán entra, se para dentro, sale y vuelve a parar. La aguja responde solo al movimiento.
      const q=(t*.5)%4,ease=k=>k*k*(3-2*k),pos=q<1?ease(q):q<2?1:q<3?1-ease(q-2):0,v=q<1?Math.sin(q*Math.PI):q>=2&&q<3?-Math.sin((q-2)*Math.PI):0;
      frame(c,x-14,y-13,29,5,'#a5683c');box(c,x-13,y-12,27,1,'#dc9c5c');for(const s of [-12,9])frame(c,x+s,y-9,4,9,'#76452f');
      const m=Math.round(x-15+pos*7);frame(c,m,y-20,12,5,'#c8413a');box(c,m+6,y-19,5,3,'#dfe3df');
      frame(c,x-3,y-23,9,11,'#7a3d22');for(let i=0;i<4;i++)box(c,x-2+i*2,y-23,1,11,'#f0a254');
      box(c,x+6,y-14,2,1,'#f0a254');disc(c,x+11,y-18,5,5,ink);disc(c,x+11,y-18,4,4,'#fff0c9');
      for(let i=0;i<5;i++)box(c,x+11+v*i*.8,y-16-i,1,1,'#b02f35');
    },
    tronco(c,x,y){
      disc(c,x,y-1,10,2,'#1c162655');
      for(let i=0;i<32;i++){const w=i>27?7:i<2?4:5;box(c,x-w-1,y-33+i,w*2+3,1,ink);box(c,x-w,y-33+i,w*2+1,1,'#6d6266');box(c,x-w,y-33+i,3,1,'#93868a')}
      for(const [a,b,w] of [[-4,-28,5],[1,-24,4],[-3,-19,4],[0,-13,5],[-5,-9,4],[2,-6,3]])box(c,x+a,y+b,w,2,'#3f363e');
      box(c,x+5,y-26,6,3,ink);box(c,x+5,y-25,5,1,'#6d6266');
      box(c,x-4,y-24,3,3,'#f4ead3');box(c,x,y-24,3,3,'#f4ead3');box(c,x-1,y-25,1,5,'#a99b8c');box(c,x-3,y-23,1,1,'#a99b8c');
      box(c,x-1,y-16,3,3,'#2a232b');box(c,x+3,y-16,3,3,'#2a232b');box(c,x+2,y-17,1,5,'#17121a');
    },
    fichador(c,x,y,t){
      disc(c,x,y-1,11,2,'#1c162655');frame(c,x-8,y-20,17,20,'#7d4733');box(c,x-7,y-19,2,18,'#b46a42');
      frame(c,x-10,y-39,21,21,'#93573a');box(c,x-9,y-38,19,1,'#d99355');
      disc(c,x,y-29,8,8,ink);disc(c,x,y-29,7,7,'#fff0c9');for(const [a,b] of [[0,-6],[6,0],[0,6],[-6,0]])box(c,x+a,y-29+b,1,1,ink);
      const back=Math.sin(t*2)>.2?1:0;for(let i=0;i<5;i++)box(c,x+back*i*.35,y-29-i,1,1,ink);for(let i=0;i<4;i++)box(c,x-i,y-29+i*.6,1,1,'#a33431');
      box(c,x-4,y-15,9,2,ink);box(c,x-2,y-17,5,3,'#f4ead3');frame(c,x-4,y-10,9,7,'#5c3429');box(c,x+9,y-13,3,2,'#d9a955');box(c,x+11,y-16,2,4,'#c43f3a');
    },
    carbon(c,x,y){
      box(c,x-15,y-2,31,2,ink);box(c,x-15,y-2,31,1,'#a8999a');
      [3,6,8,9,10,11,11,12,12].forEach((w,i)=>box(c,x-w,y-25+i,w*2+1,1,i%3?'#2a2430':ink));
      for(const [a,b] of [[-6,-21],[1,-23],[5,-19],[-2,-19],[-9,-18]])box(c,x+a,y+b,2,1,'#6b6375');
      for(let i=0;i<11;i++){const w=13-Math.floor(i/3);box(c,x-w-1,y-17+i,w*2+3,1,ink);box(c,x-w,y-17+i,w*2+1,1,i<2?'#cf8a4e':'#87493a')}
      box(c,x-7,y-13,14,3,'#f0d49c');for(let i=0;i<4;i++)box(c,x-6+i*3,y-12,2,1,'#87493a');
      for(const s of [-7,7]){disc(c,x+s,y-4,3,3,ink);disc(c,x+s,y-4,1,1,'#c9a15e')}
    },
    olla(c,x,y,t){
      disc(c,x,y-1,14,3,'#1c162655');for(const s of [-11,8])box(c,x+s,y-3,4,3,ink);
      frame(c,x-12,y-15,25,13,'#4c4350');box(c,x-11,y-14,23,1,'#83747f');
      frame(c,x-5,y-12,11,8,'#c4461f');box(c,x-4,y-9,9,4,'#ff9c33');box(c,x-3+Math.round(Math.sin(t*6)),y-10,3,4,'#ffe07a');box(c,x+2,y-9+Math.round(Math.sin(t*8)),2,3,'#ffd25c');
      for(const s of [-2,2])box(c,x+s,y-12,1,8,ink);
      frame(c,x-11,y-26,23,12,'#7d8791');box(c,x-10,y-24,3,9,'#b9c2c3');box(c,x-14,y-22,4,3,ink);box(c,x+11,y-22,4,3,ink);
      disc(c,x,y-26,12,3,ink);disc(c,x,y-26,11,2,'#b9c2c3');disc(c,x,y-26,9,1,'#d98a3a');box(c,x-4+Math.round(Math.sin(t*3)*2),y-27,2,1,'#8fae55');
      for(let i=0;i<11;i++)box(c,x+4+Math.floor(i/2),y-28-i,2,1,i>8?'#e8c37c':'#8e6245');
      steam(c,x,y-29,t);
    },
    tren(c,x,y,t){
      // Locomotora de frente, con el fogón encendido.
      y+=16;disc(c,x,y-1,16,2,'#1c162666');frame(c,x-14,y-9,29,6,'#a8392f');box(c,x-13,y-8,27,1,'#ee8660');for(const s of [-12,8])frame(c,x+s,y-6,5,6,'#5e4c57');
      for(let i=0;i<5;i++)box(c,x-7+i,y-4+i,15-i*2,1,i%2?'#d9a955':ink);
      frame(c,x-13,y-28,27,20,'#2f4c4d');box(c,x-12,y-27,25,1,'#5f8a80');disc(c,x,y-19,11,11,ink);disc(c,x,y-19,10,10,'#3b6260');disc(c,x,y-19,8,8,'#d9a955');disc(c,x,y-19,7,7,'#28393f');
      box(c,x-5,y-24,3,2,'#6d918b');box(c,x-6,y-19,13,1,'#d9a955');box(c,x,y-25,1,12,'#d9a955');disc(c,x,y-19,2,2,'#f3d27f');
      frame(c,x-4,y-43,9,13,'#3a3440');box(c,x-3,y-42,2,11,'#6e6170');frame(c,x-6,y-45,13,4,'#d9a955');
      disc(c,x,y-32,4,3,ink);disc(c,x,y-32,3,2,'#fff3b8');
      for(const s of [-11,9])box(c,x+s,y-11,3,2,'#ffd77d');steam(c,x,y-46,t,26);
    }
  };
  // Rótulo esmaltado sobre la puerta de cada gimnasio.
  function sign(c,n,t){
    const [x,y]=doors[n],v=y-31,k=['#335c86','#6c3a72','#2f6b52','#9a2f2f'][n],w='#fff0c9',g='#f0bd59';
    disc(c,x,v,9,9,ink);disc(c,x,v,8,8,g);disc(c,x,v,7,7,k);
    if(n===0){box(c,x-5,v,11,1,w);disc(c,x,v,3,3,w);disc(c,x,v,1,1,ink)} // Ojo que se examina
    if(n===1){box(c,x-4,v-5,5,5,w);box(c,x-3,v-4,3,3,k);box(c,x-2,v,1,5,w);box(c,x-1,v+3,2,1,w);box(c,x+1,v+1,5,5,g);box(c,x+2,v+2,3,3,k);box(c,x+3,v-4,1,5,g);box(c,x+1,v-3,2,1,g)} // Dos llaves, una del revés
    if(n===2){for(let i=0;i<4;i++)for(const s of [-1,1])box(c,x+s*(i+2),v-4+i,1,7-i,w);box(c,x,v-4,1,9,g);box(c,x-2,v-6,1,2,g);box(c,x+2,v-6,1,2,g)} // Polilla
    if(n===3){disc(c,x,v,5,5,w);disc(c,x,v,3,3,k);box(c,x-3,v,7,1,w);box(c,x,v-3,1,7,w);for(const [a,b] of [[0,-6],[0,6],[-6,0],[6,0]])box(c,x+a,v+b,1,1,w)} // Válvula
    if(Math.sin(t*1.6+n*2)>.93)box(c,x-5,v-6,2,2,'#ffffff');
  }

  function draw(c,t,state,hero,paint){
    if(!decor)bake();
    const cleared=(state&&state.regions&&state.regions.bronce&&state.regions.bronce.cleared)||[];
    terrain(c,t);c.drawImage(decor,0,0);
    for(let n=0;n<4;n++)sign(c,n,t);
    const cast=hero?[{x:hero.x*T+12,y:hero.y*T+21,paint:()=>paint(c)}]:[];
    objects.forEach((o,i)=>{
      if(o.kind==='gym'||(o.kind==='wild'&&cleared.includes(i)))return;
      const x=o.x*T+12,y=o.y*T+21;
      cast.push({x,y,paint(){
        if(o.kind==='wild'){box(c,x-10,y-1,20,2,'#1c162666');Creatures.draw(c,o.sp,x,y-15,36,t+i,!!hero&&x>hero.x*T)}
        else if(o.kind==='neighbor')neighbor(c,o,x,y);
        else things[o.role](c,x,y,t);
      }});
    });
    cast.sort((a,b)=>a.y-b.y).forEach(o=>{o.paint();World.cover(c,0,o.x,o.y)});
    // La viajera lleva su propio charco de luz: solo se rehace ese trozo de la máscara.
    const m=mask.getContext('2d');m.globalCompositeOperation='source-over';if(spot)m.drawImage(shade,...spot,64,64,...spot,64,64);
    if(hero){
      const x=Math.max(32,Math.min(PW-32,Math.round(hero.x*T)+12)),y=Math.max(32,Math.min(PH-32,Math.round(hero.y*T)+4));spot=[x-32,y-32];
      m.globalCompositeOperation='lighten';disc(m,x,y,29,25,'#dba07e');disc(m,x,y,20,18,'#ffe3b4');
    }
    c.save();c.globalCompositeOperation='multiply';c.drawImage(mask,0,0);c.restore();
    stacks.forEach(([x,y],i)=>{for(let j=4;j>=0;j--){const a=(t*.12+j/5+i*.13)%1;puff(c,a<.12?0:a<.3?1:a<.55?2:a<.8?3:a<.92?2:0,x+a*46+Math.sin(a*6+i)*4,y-a*36)}});
    // Destellos del faro y pavesas, en tinta plana.
    if(t%2.4<1.2)for(const [dx,dy,w,h] of [[-32,0,9,2],[24,0,9,2],[-26,-13,5,2],[22,-13,5,2],[-26,12,5,2],[22,12,5,2]])box(c,732+dx,204+dy,w,h,'#ffe639');
    for(let i=0;i<16;i++){const q=(t*(.06+i%5*.012)+i*.37)%1,[x,y]=stacks[i%stacks.length];if(Math.sin(t*3+i)>-.3)box(c,x+q*120+Math.sin(q*9+i)*12,y+q*100-Math.sin(q*3)*46,2,1,q<.5?'#ffe639':'#f66a24')}
    // Un destello en lo que se puede examinar.
    for(const o of objects)if(o.kind==='note'&&Math.sin(t*2.2+o.x)>.72){const x=o.x*T+20,y=o.y*T-10;box(c,x-2,y,5,1,'#fff3c4');box(c,x,y-2,1,5,'#fff3c4')}
  }

  Regions.bronce={name:'Puerto Bronce',map,draw,talk,gyms};
})();
