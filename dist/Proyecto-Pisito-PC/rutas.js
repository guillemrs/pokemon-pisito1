/* Tres rutas de la región alquímica: desierto, bosque del castillo y templos celestes, con los gimnasios
   de María la Judía y Paracelso. Diálogos ficticios que parafrasean ideas; ninguna línea es una cita literal. */
window.Regions=window.Regions||{};
(() => {
  'use strict';
  const T=24,W=30,H=24,PW=W*T,PH=H*T,INK='#14101c';
  Story.gyms.push(
    {name:'Baño de María',leader:'María la Judía',before:[
      ['María la Judía','Lo que sabes de mí te lo ha contado Zósimo, que escribió más tarde. Mis libros se perdieron.'],
      ['María la Judía','Se me atribuyen hornos y un alambique de tres picos. Mi nombre se ha quedado en una cazuela dentro de otra, con agua en medio.'],
      ['María la Judía','El agua no pasa de hervir, así que lo de dentro no se quema. Cuidar algo consiste, a menudo, en ponerle un límite al fuego.'],
      ['Aprendiz','Pues a mí me han dicho que sin fuego fuerte no hay oro.'],
      ['María la Judía','Oro no te prometo. Teñíamos metales, destilábamos y apuntábamos lo que pasaba. De ahí salió un oficio.']],
     question:'Un aprendiz ha encontrado una receta peligrosa. ¿Qué haces con ella?',
     options:['Publicarla clara, con el riesgo escrito','Guardarla en símbolos para iniciados'],
     after:['La receta circula. Dos talleres evitan un accidente y un tercero lo busca a propósito. Nadie puede decir que no lo sabía.','La receta queda a salvo, y también su error. Pasan tres generaciones de aprendices hasta que alguien entiende qué era el león verde.']},
    {name:'La Dosis',leader:'Paracelso',before:[
      ['Paracelso','En Basilea eché al fuego un manual de medicina, dicen que el de Avicena. Quería que miraran al enfermo antes que al libro.'],
      ['Paracelso','También di clase en alemán, para que me entendieran los barberos. La facultad me duró menos de un año.'],
      ['Boticaria','Y con los mineros acertó. Escribió sobre sus pulmones cuando casi nadie los miraba.'],
      ['Paracelso','Uso mercurio, azufre y sal como principios de todo cuerpo: lo que se evapora, lo que arde y lo que queda.'],
      ['Paracelso','Todo es veneno y nada lo es. Lo decide la dosis. Con el mercurio, eso sí, se me fue la mano.']],
     question:'Tu medicina cura a la mayoría y daña a unos pocos. Aún no sabes a quiénes. ¿Qué haces?',
     options:['Darla ya y anotar cada caso','Esperar hasta saber a quién daña'],
     after:['Se salvan muchos. El cuaderno guarda también los otros nombres, y la boticaria los lee en voz alta cada mes.','Encuentras la señal que avisaba del daño. En la espera murieron nueve personas, y ninguna sale en tu artículo.']});
  const M=Story.gyms.length-2;
  const box=(c,x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h)};

  /* Árboles, rocas, palmeras y columnas. (x,y) es el pie. */
  function pine(c,x,y){
    box(c,x-9,y-1,19,3,'#0c1c20');box(c,x-3,y-7,6,8,INK);box(c,x-2,y-7,4,7,'#784828');
    for(let s=0;s<3;s++)for(let j=0;j<13;j++){const n=2+Math.round(j*(.55+s*.18)),v=y-41+s*9+j;box(c,x-n-1,v,n*2+2,2,INK);box(c,x-n,v,n*2,1,j>10?'#104030':'#207048');box(c,x-n+1,v,Math.max(1,Math.floor(n*.7)),1,'#48a058');if(j%4===1)box(c,x-n+2,v,2,1,'#90d070')}
  }
  function oak(c,x,y,i){
    const p=i%3?['#184838','#307840','#68b048','#a8d860']:['#582018','#a04020','#d87830','#f8b850'];
    box(c,x-10,y-1,21,3,'#0c1c20');box(c,x-4,y-13,8,14,INK);box(c,x-3,y-13,6,13,'#885830');box(c,x-3,y-13,2,13,'#b88048');
    // Copa irregular: cada masa de hojas se pinta con contorno, sombra, medio y luz.
    const blobs=[[-8,-20,8],[8,-19,8],[0,-17,8],[-5,-30,8],[6,-29,8],[0,-24,10]],disc=(a,b,r,k)=>{for(let j=-r;j<=r;j++){const n=Math.round(Math.sqrt(r*r-j*j));box(c,x+a-n,y+b+j,n*2+1,1,k)}};
    blobs.forEach(([a,b,r])=>disc(a,b,r+1,INK));blobs.forEach(([a,b,r])=>disc(a,b,r,p[0]));blobs.forEach(([a,b,r])=>disc(a-1,b-2,r-2,p[1]));blobs.forEach(([a,b,r])=>disc(a-2,b-4,r-5,p[2]));
    for(let j=0;j<16;j++)box(c,x-12+(i*7+j*11)%23,y-34+(i*5+j*7)%22,2,1,p[j%3?2:3]);
  }
  function rock(c,x,y){
    for(let j=0;j<17;j++){const n=4+Math.round(Math.sqrt(j)*1.8);if(!j)box(c,x-n,y-17,n*2,1,INK);box(c,x-n-1,y-16+j,n*2+2,1,INK);box(c,x-n,y-16+j,n*2,1,'#905028');box(c,x-n,y-16+j,Math.floor(n*1.1),1,j<5?'#e8a860':'#c07840')}
  }
  function palm(c,x,y){
    box(c,x-8,y-1,17,3,'#a06028');
    for(let j=0;j<26;j++){const a=x-2+Math.round(Math.sin(j/11)*4);box(c,a-1,y-j,6,1,INK);box(c,a,y-j,4,1,j%4?'#a87038':'#704020')}
    for(const s of [-1,1])for(let k=0;k<3;k++)for(let j=0;j<15;j++){const a=x+3+s*j,b=y-28-k*3+Math.round(j*j*(.035+k*.018))-(k===2?4:0);box(c,a,b-1,2,5,INK);box(c,a,b,2,3,k%2?'#48a040':'#287838')}
  }
  function column(c,x,y,i){
    const h=i%3?34:18;box(c,x-9,y-1,19,3,'#8898d0');box(c,x-7,y-h,14,h,INK);box(c,x-6,y-h+1,12,h-2,'#e8e8f8');
    for(const a of [-3,1,4])box(c,x+a,y-h+4,1,h-8,'#a8b0e0');box(c,x+3,y-h+1,3,h-2,'#a8b0e0');
    box(c,x-9,y-h-3,18,5,INK);box(c,x-9,y-4,18,5,INK);box(c,x-8,y-h-2,16,3,'#f8d870');box(c,x-8,y-3,16,3,'#f8f8f8');
  }

  const R={
    desierto:{name:'Ruta de los Tres Reinos',grass:[[3,15,7,5],[19,14,8,5],[3,5,6,4],[20,6,6,3]],ground:['#e8c078','#f0d090','#d8a860','#c89048'],path:'#f8e0a8',
      block:(c,x,y,i)=>i%2?rock(c,x,y):palm(c,x,y),
      gyms:[{leader:'María la Judía',hall:3,story:M,host:'maria',foes:[[2,12],[0,12],[12,13]],
        again:['El baño sigue templado. Eso es todo el secreto: seguir ahí.','Si alguien dice que encontró un libro mío entero, pídele que te enseñe la primera página.'],
        lost:'María baja el fuego. «No se ha roto nada. Vuelve cuando se enfríe.»'}],
      objects:[{x:15,y:22,kind:'exit',role:'salida'},{x:15,y:6,kind:'gym',role:'puerta',gym:0},{x:11,y:11,kind:'neighbor',role:'caravanero'},{x:20,y:12,kind:'neighbor',role:'jaldun'},{x:17,y:7,kind:'neighbor',role:'copista'},{x:9,y:17,kind:'note',role:'duna'},{x:22,y:10,kind:'note',role:'cuerda'},{x:13,y:12,kind:'heal',role:'oasis'},{x:25,y:17,kind:'wild',sp:14,lv:11},{x:5,y:9,kind:'wild',sp:7,lv:10}],
      look:{caravanero:'nuño',jaldun:'ibn',copista:'llull'},
      talk:{
        caravanero:{name:'Caravanero',first:['Al oeste, los benimerines. En medio, los ziyánidas. Al este, los hafsíes. Tres reinos y el mismo polvo.','Ibn Jaldún sirvió a varios de ellos. Y conoció la cárcel de uno, casi dos años.','Yo cruzo con lana, sal y noticias. La sal es la que menos miente.'],again:['Si alguien te jura fidelidad, mira primero con quién come.']},
        jaldun:{name:'Ibn Jaldún',first:['Perdí a mis padres y a muchos de mis maestros con la peste. Tenía diecisiete años. Después de eso, uno escribe la historia de otra manera.','Empecé la «Muqaddima» en un castillo de Argelia, lejos de quienes querían contratarme. El borrador salió en cinco meses.','Los historiadores repetían que un ejército tuvo seiscientos mil hombres. Yo pregunté cuánto comen y cuánto ocupan. Se acabó el ejército.','Esa es mi regla: antes de creer quién lo dijo, mira si pudo pasar.'],again:['El poder se cansa. Mira quién trabaja, quién cobra y quién ya no sabe para qué está aquí.']},
        copista:{name:'Copista de Alejandría',first:['La palabra «alquimia» llegó por el árabe, «al-kimiya». Antes hay griego, y quizá el nombre egipcio de la tierra negra. Eso no está claro.','Hay papiros de los siglos III y IV con recetas para imitar oro, plata y púrpura. Son recetas de taller, muy secas.','El misterio se le fue echando encima después. Ella, la de dentro, está cerca del principio de esa historia.'],again:['Alambique, álcali, alcohol, elixir. Hablas árabe cada vez que limpias la cocina.']},
        duna:{name:'Piedra medio enterrada',first:['«Aquí hubo una ciudad.» La arena tapa lo demás.','Ibn Jaldún comparaba las dinastías con las personas: crecen, se acomodan y envejecen. Les daba unos ciento veinte años.'],again:['Hoy la arena tapa también la palabra «ciudad».']},
        cuerda:{name:'Cuerda larga',first:['En 1401, con Damasco sitiada por Tamerlán, a Ibn Jaldún lo bajaron de la muralla con cuerdas para que fuera a verlo.','Pasó varias semanas entre los suyos. Hablaron de historia y le describió el Magreb por escrito.','Volvió vivo. Por el camino a Egipto lo asaltaron y le quitaron lo que llevaba.'],again:['Es una cuerda muy larga. Alguien la ha revisado dos veces.']}
      }},
    bosque:{name:'Bosque del Castillo',grass:[[3,13,8,6],[18,13,9,6],[3,5,5,5],[22,5,5,4]],ground:['#509048','#60a050','#408040','#387038'],path:'#c8a868',
      block:(c,x,y,i)=>i%4===0?oak(c,x,y,i>>2):pine(c,x,y),
      gyms:[{leader:'Paracelso',hall:2,story:M+1,host:'paracelso',foes:[[5,13],[7,14],[10,14]],
        again:['Me llamaba Theophrastus Bombastus von Hohenheim. Entiende que lo acortara.','La boticaria pesa ahora todo dos veces. Aprendió ella; yo sigo echándolo a ojo.'],
        lost:'Paracelso limpia una redoma con la manga. «Demasiada dosis. Descansa y vuelve.»'}],
      objects:[{x:15,y:22,kind:'exit',role:'salida'},{x:8,y:11,kind:'gym',role:'puerta',gym:0},{x:16,y:14,kind:'neighbor',role:'nina'},{x:10,y:12,kind:'neighbor',role:'boticaria'},{x:13,y:8,kind:'note',role:'puertas'},{x:18,y:8,kind:'note',role:'pedestales'},{x:20,y:9,kind:'neighbor',role:'guarda'},{x:12,y:17,kind:'heal',role:'fuente'},{x:24,y:16,kind:'wild',sp:5,lv:9},{x:4,y:17,kind:'wild',sp:2,lv:8},...(window.BICHOS&&BICHOS[15]?[{x:15,y:9,kind:'wild',sp:15,lv:18}]:[])],
      look:{nina:'teresa',boticaria:'elvira',guarda:'nuño'},
      talk:{
        nina:{name:'Niña con capa',first:['¿Tú también te has escapado? Yo iba con mi hermano Rodrigo a tierra de moros, a que nos cortasen la cabeza. Así se llega antes al cielo.','Nos encontró nuestro tío y dijo que a casa. Rodrigo me echó la culpa a mí. Con razón.','Jugamos a repetir «para siempre, siempre, siempre». Al rato la palabra se queda rara, ¿lo has probado?','Me duele un poco la espalda. Ya se me pasará. Me llamo Teresa.'],again:['Vamos a hacer una ermita con piedras. Se nos cae siempre. Mañana la hacemos otra vez.']},
        boticaria:{name:'Boticaria',first:['Dentro está el maestro. Vende tan mal lo que sabe que da ganas de no creerle. Y hay cosas en las que acierta.','Aquí separamos en tres: lo que humea es mercurio, lo que arde es azufre y la ceniza es sal. No son los de la tienda, son maneras de portarse.','Si te ofrece láudano, dile que otro día.'],again:['El veneno y la medicina están en el mismo estante. La etiqueta es la cantidad.']},
        guarda:{name:'Guarda del bosque',first:['Un castillo sin dueño y con la chimenea templada. Yo ahí no entro.','Dicen que queda una sola criatura, y que no se parece a ninguna otra. Quien la ha visto la cuenta distinta cada vez.','De noche la hierba de alrededor se mueve sin viento. He contado ciento ocho susurros.'],again:['Sigo sin entrar.']},
        puertas:{name:'Portón del castillo',first:['El portón está atrancado desde dentro. En la piedra hay siete puertas pequeñas, una dentro de otra.','Teresa escribirá un día que el alma es como un castillo de diamante o cristal, con muchas moradas. La puerta para entrar es la oración.','También avisa de que hay gente que vive toda la vida en la ronda, fuera, sin saber qué hay dentro.'],again:['Pegas la oreja. Alguien, dentro, también estaba escuchando.']},
        pedestales:{name:'Tres pedestales',first:['Tres pedestales vacíos: uno blanco como la sal, otro amarillo de azufre y otro donde el agua no se queda quieta.','En cada uno hay marcas de garras. No son del mismo animal.'],again:['Las marcas del tercero han cambiado de sitio.']}
      }},
    cielo:{name:'Templos Celestes',grass:[[4,14,7,5],[19,14,7,5],[4,6,6,3],[20,6,6,3]],ground:['#d8e0f8','#e8f0f8','#c8d0f0','#b0b8e8'],path:'#f8e8b0',block:column,gyms:[],
      objects:[{x:15,y:22,kind:'exit',role:'salida'},{x:15,y:6,kind:'note',role:'casa'},{x:10,y:11,kind:'neighbor',role:'hipatia'},{x:20,y:11,kind:'neighbor',role:'boecio'},{x:12,y:8,kind:'note',role:'espejo'},{x:18,y:8,kind:'note',role:'escalera'},{x:15,y:13,kind:'heal',role:'fuente'},{x:24,y:9,kind:'wild',sp:6,lv:20},{x:6,y:17,kind:'wild',sp:4,lv:21}],
      look:{hipatia:'hipatia',boecio:'boecio'},
      talk:{
        hipatia:{name:'Hipatia',first:['Enseñaba matemáticas y filosofía en Alejandría. Venían paganos y cristianos, y en clase se sentaban mezclados.','Sinesio, que llegó a obispo, me escribía para pedirme un aparato con que medir líquidos. Eso también es una carta de cariño.','Me mató una turba en el año 415. Os gusta contarlo como ciencia contra fe. Había mucha política de ciudad por medio.','De mis libros no queda ninguno seguro. Queda lo que contaron mis alumnos y mis enemigos.'],again:['Si quieres saber cómo se mueve el cielo, empieza por apuntar a qué hora lo miraste.']},
        boecio:{name:'Boecio',first:['Fui de los hombres más poderosos de Italia. Luego esperé en una celda a que me ejecutaran, y ahí escribí mi mejor libro.','En él, la Filosofía viene a verme y echa a las musas. Después me explica que la Fortuna es una rueda: si te subes, aceptas que gire.','No me sacó de la cárcel. Me quitó la idea de que la suerte me debía algo.'],again:['Ahora estás arriba. Lo digo sin mala intención, por la rueda.']},
        casa:{name:'Casa de la séptima puerta',first:['Una casa blanca, sin muebles. La puerta está abierta y no hay nadie.','En el dintel pone un nombre: Teresa. La cama está hecha y no la ha usado nunca nadie.','Dionisio diría que arriba no se añade nada, se quita. Primero las imágenes, luego los nombres, y al final hasta la idea de haber llegado.','Todavía no es el momento. Cierras despacio.'],again:['Sigue vacía. Alguien ha barrido.']},
        espejo:{name:'Espejo de bronce',first:['Te ves borroso. El Sol y la Luna, detrás de ti, salen muy nítidos.','La «Tabla de Esmeralda», atribuida a Hermes, dice que lo de abajo es como lo de arriba. Las versiones más antiguas que tenemos están en árabe.','Newton la tradujo al inglés. Dejó montones de páginas de alquimia que durante mucho tiempo casi nadie quiso enseñar.'],again:['Esta vez sales tú un poco más nítido.']},
        escalera:{name:'Escalera que baja',first:['Nueve peldaños con nombres de ángeles. Pseudo-Dionisio los ordenó en tres grupos de tres, y Dante lo siguió.','La palabra «jerarquía» viene de sus libros: un orden por el que la luz pasa de unos a otros. Hoy la usamos para algo bastante más triste.'],again:['Cuentas los peldaños al bajar. Salen ocho.']}
      }}
  };

  for(const id in R){
    const Z=R[id];let seed=id.length*7919+id.charCodeAt(0);const rnd=n=>{seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)};
    const at=(x,y)=>y*W+x,wall=new Set(),clear=new Set(),road=new Set(),door=Z.objects.find(o=>o.kind==='gym'||o.role==='casa');
    // Un camino de sur a norte y otro que lo cruza; alrededor de cada objeto queda sitio.
    for(let y=door.y+(door.x===15?1:-1);y<23;y++)for(let a=14;a<17;a++)if(y>7)road.add(at(a,y));
    for(let x=5;x<26;x++)for(let b=10;b<13;b++)road.add(at(x,b));
    if(door.x===15)for(let y=door.y;y<9;y++)for(let a=14;a<17;a++)road.add(at(a,y));
    road.forEach(k=>clear.add(k));for(const o of Z.objects)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)clear.add(at(o.x+a,o.y+b));
    const inGrass=(x,y)=>Z.grass.some(([a,b,w,h])=>x>=a&&y>=b&&x<a+w&&y<b+h);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const edge=x<2||y<3||x>W-3||y>H-2,k=at(x,y);
      if(edge?!(y>20&&x>13&&x<17):!clear.has(k)&&rnd(100)<(inGrass(x,y)?6:34))wall.add(k);
    }
    const house=(x,y)=>Math.abs(x-door.x)<2&&y<door.y&&y>door.y-3,castle=(x,y)=>id==='bosque'&&x>10&&x<21&&y<8;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(house(x,y)||castle(x,y))wall.add(at(x,y));
    const solid=new Set(Z.objects.filter(o=>o.kind!=='wild').map(o=>at(o.x,o.y)));
    const map={width:W,height:H,start:[15,20],objects:Z.objects,walk:(x,y)=>x>=0&&y>=0&&x<W&&y<H&&!wall.has(at(x,y))&&!solid.has(at(x,y))};
    { // Lo que quedara aislado se cierra.
      const seen=new Set([at(...map.start)]),q=[map.start];
      while(q.length){const [x,y]=q.pop();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=at(x+a,y+b);if(!seen.has(k)&&map.walk(x+a,y+b)){seen.add(k);q.push([x+a,y+b])}}}
      for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(map.walk(x,y)&&!seen.has(at(x,y)))wall.add(at(x,y));
    }

    let base;const sprites=[];
    function building(c){
      const x=door.x*T+12,y=door.y*T+T;
      const p=id==='desierto'?['#a86030','#d89850','#f0c880','#2880a0']:id==='bosque'?['#604838','#a07850','#d0a870','#a03828']:['#a8b0e0','#e8e8f8','#ffffff','#e8b030'];
      box(c,x-37,y-46,74,48,INK);box(c,x-36,y-45,72,46,p[1]);box(c,x-36,y-45,14,46,p[2]);box(c,x+24,y-45,12,46,p[0]);
      for(let j=0;j<5;j++)for(let i=0;i<5;i++)box(c,x-34+i*15+(j%2)*6,y-41+j*9,6,1,p[0]);
      for(let j=0;j<18;j++){const n=42-j*(id==='desierto'?1:2),k=j%5?p[3]:INK;box(c,x-n-1,y-46-j,n*2+2,1,INK);box(c,x-n,y-46-j,n*2,1,k)}
      box(c,x-10,y-25,20,27,INK);box(c,x-8,y-23,16,25,id==='cielo'?'#f8f0c0':'#583020');
      if(id!=='cielo'){box(c,x-1,y-23,2,25,INK);box(c,x+4,y-12,2,3,'#f8d860')}
      for(const a of [-28,18]){box(c,x+a,y-34,11,12,INK);box(c,x+a+1,y-33,9,10,'#f8d870');box(c,x+a+5,y-33,1,10,INK)}
      if(id==='desierto'){box(c,x-3,y-79,6,16,INK);box(c,x-2,y-78,4,14,'#f0c880');for(const s of [-1,1]){box(c,x+s*9-1,y-74,3,12,INK);box(c,x+s*9,y-73,1,10,'#f0c880')}}
    }
    function ruin(c){
      const X=11*T,Y=8*T-4,k=['#40405c','#707090','#a0a0b8'];
      const tower=(x,w,h,broken)=>{
        box(c,x-1,Y-h-1,w+2,h+2,INK);box(c,x,Y-h,w,h,k[1]);box(c,x,Y-h,Math.floor(w*.3),h,k[2]);box(c,x+w-Math.floor(w*.25),Y-h,Math.floor(w*.25),h,k[0]);
        for(let j=0;j<h-8;j+=8)for(let i=0;i<w-8;i+=14)box(c,x+3+i+(j%16?6:0),Y-h+6+j,7,1,k[0]);
        for(let i=0;i<w-5;i+=10)if(!broken||i<w*.6){box(c,x+i-1,Y-h-7,8,8,INK);box(c,x+i,Y-h-6,6,7,k[2])}
        for(let j=16;j<h-20;j+=26){box(c,x+w/2-4,Y-h+j,8,13,INK);box(c,x+w/2-2,Y-h+j+2,4,9,j===16?'#f8c850':'#201830')}
      };
      tower(X+30,180,84);tower(X,44,132);tower(X+196,44,104,true);tower(X+92,56,118);
      box(c,X+101,Y-46,38,47,INK);box(c,X+104,Y-43,32,44,'#804828');for(let i=0;i<4;i++)box(c,X+111+i*8,Y-43,1,44,'#402010');box(c,X+104,Y-30,32,2,INK);box(c,X+104,Y-12,32,2,INK);
      for(let i=0;i<70;i++)box(c,X+(i*47)%236,Y-(i*29)%92,3,2+i%4,i%3?'#307840':'#68b048');
    }
    function bake(){
      base=document.createElement('canvas');base.width=PW;base.height=PH;const c=base.getContext('2d'),G=Z.ground;
      box(c,0,0,PW,PH,G[0]);for(let i=0;i<2600;i++)box(c,rnd(PW),rnd(PH),1+rnd(3),1,G[1+rnd(3)]);
      if(id==='desierto')for(let i=0;i<70;i++){const x=rnd(PW),y=rnd(PH),n=20+rnd(40);for(let j=0;j<n;j++){const v=y-Math.round(Math.sin(j/n*3.14)*5);box(c,x+j,v,1,2,G[2]);box(c,x+j,v-2,1,1,G[1])}}
      if(id==='bosque')for(let i=0;i<150;i++){const x=rnd(PW),y=rnd(PH);box(c,x,y,1,4,'#286830');box(c,x+2,y+1,1,3,'#88c060');if(i%5===0)box(c,x-1,y-2,3,3,['#f8f8f8','#f0d050','#e07080'][rnd(3)])}
      road.forEach(k=>{
        const x=k%W,y=Math.floor(k/W),px=x*T,py=y*T;if(wall.has(k)&&!house(x,y))return;box(c,px,py,T,T,Z.path);for(let i=0;i<5;i++)box(c,px+rnd(22),py+rnd(23),2,1,G[2]);
        if(id==='cielo'){box(c,px,py,T,1,'#c8a850');box(c,px,py,1,T,'#c8a850');box(c,px+1,py+1,T-2,1,'#fffbe0')}
        for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(!road.has(at(x+a,y+b)))for(let i=0;i<T;i+=3)box(c,a?a>0?px+T-2:px:px+i,b?b>0?py+T-2:py:py+i,2,2,i%2?G[3]:G[2]);
      });
      if(id==='cielo'){
        for(let y=0;y<H;y++)for(let x=0;x<W;x++)if((x<2||x>W-3||y<3||y>H-2)&&!(y>20&&x>13&&x<17)){box(c,x*T,y*T,T,T,'#5088e0');for(let i=0;i<4;i++){const a=x*T+rnd(15),b=y*T+2+rnd(18);box(c,a,b,9,4,'#a8c8f8');box(c,a+2,b-2,5,3,'#f8f8f8')}}
        for(const [x,k,l] of [[6,'#f0b030','#fff0a0'],[24,'#9098c8','#f0f0ff']]){const a=x*T+12,b=40;for(let j=-20;j<=20;j++){const n=Math.round(Math.sqrt(400-j*j));box(c,a-n-2,b+j,n*2+4,1,INK);box(c,a-n,b+j,n*2,1,k);box(c,a-n,b+j,Math.floor(n*1.2),1,l)}}
      }
      building(c);if(id==='bosque')ruin(c);
      wall.forEach(k=>{
        const x=k%W,y=Math.floor(k/W);if(house(x,y)||castle(x,y)||(id==='cielo'&&(x<2||x>W-3||y<3||y>H-2)))return;
        if(id==='desierto'&&(x*7+y*3)%3===0)return box(c,x*T+4,y*T+14,8,4,G[3]);
        const s={y:y*T+22,x:x*T+12,k:document.createElement('canvas')};s.k.width=48;s.k.height=60;Z.block(s.k.getContext('2d'),24,56,x*5+y*11);sprites.push(s);
      });
    }
    function thing(c,o,i,t,hero){
      const x=o.x*T+12,y=o.y*T+21;
      if(o.kind==='wild'){box(c,x-10,y-1,20,2,INK);const big=o.sp===15?58:36;Creatures.draw(c,o.sp,x,y-big*.42,big,t+i,x>hero.x*T)}
      else if(o.kind==='neighbor')Figures.draw(c,Z.look[o.role],x,y);
      else if(o.kind==='heal'){box(c,x-12,y-9,24,12,INK);box(c,x-11,y-8,22,10,'#a0a0b8');box(c,x-9,y-7,18,7,'#3088e0');box(c,x-7+Math.round(Math.sin(t*2)*2),y-5,7,1,'#c0f0ff')}
      else if(o.kind==='exit'){box(c,x-1,y-20,3,20,INK);box(c,x-11,y-22,22,11,INK);box(c,x-10,y-21,20,9,'#c08040');box(c,x-6,y-17,9,2,'#fff0c0');box(c,x+1,y-19,3,6,'#fff0c0')}
      else if(o.kind==='note'&&o!==door){box(c,x-8,y-17,16,18,INK);box(c,x-7,y-16,14,16,'#888898');box(c,x-7,y-16,14,3,'#d0d0d8');for(let j=0;j<3;j++)box(c,x-4,y-10+j*3,8-j*2,1,INK)}
    }
    function draw(c,t,state,hero,paint){
      if(!base)bake();c.drawImage(base,0,0);
      const gone=(state.regions&&state.regions[id]||{cleared:[]}).cleared,cast=sprites.map(s=>({y:s.y,paint(){c.drawImage(s.k,s.x-24,s.y-56)}}));
      Z.objects.forEach((o,i)=>{if(o!==door&&!(o.kind==='wild'&&gone.includes(i)))cast.push({y:o.y*T+21,paint(){thing(c,o,i,t,hero)}})});
      cast.push({y:hero.y*T+21,paint(){paint(c)}});cast.sort((a,b)=>a.y-b.y).forEach(o=>o.paint());
    }
    Regions[id]={name:Z.name,map,talk:Z.talk,gyms:Z.gyms,draw};Dex.GRASS[id]=Z.grass;
  }
})();
