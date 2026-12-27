/* Criaturas 0 a 4 en 96 × 96. Diseños propios del equipo.
   De la 0 a la 3 siguen docs/valoracion/GUIA-GOTICA.md y se dibujan a escala de la saga con zoom().
   Cada pieza es un contorno puesto a mano (curva cerrada o miembro de grosor variable),
   pintado de atrás adelante sobre una rejilla de tonos; los detalles van píxel a píxel. */
(() => {
  'use strict';
  const N=96,INK='#0e0b16';
  let R,T,tf,zm;                    // material y tono de cada píxel; giro activo; escala del dibujo entero
  const reset=()=>{R=new Array(N*N).fill(null);T=new Int8Array(N*N);tf=zm=null};
  // Reduce el dibujo entero (también grosores y mapas de píxeles) respecto a un punto del suelo.
  const zoom=(s,cx=48,cy=86,dx=0)=>{zm=[s,(x,y)=>[cx+dx+(x-cx)*s,cy-2+(y-cy)*s]]};
  // Giro y escala alrededor de un punto, para piezas ladeadas.
  const turn=(cx,cy,deg,dx=0,dy=0,s=1)=>{const a=deg*Math.PI/180,c=Math.cos(a)*s,n=Math.sin(a)*s;tf=(x,y)=>[cx+dx+(x-cx)*c-(y-cy)*n,cy+dy+(x-cx)*n+(y-cy)*c]};
  // "x,y x,y! x,y,r": la exclamación marca una esquina viva.
  const read=s=>s.trim().split(/\s+/).map(q=>{const k=q.endsWith('!'),v=(k?q.slice(0,-1):q).split(',').map(Number);if(tf){const p=tf(v[0],v[1]);v[0]=p[0];v[1]=p[1]}if(zm){const p=zm[1](v[0],v[1]);v[0]=p[0];v[1]=p[1];if(v.length>2)v[2]=Math.max(.62,v[2]*zm[0])}v.k=k;return v});
  function curve(p,closed){
    const n=p.length,out=[],at=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];
    for(let i=0;i<(closed?n:n-1);i++){
      const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2);
      for(let j=0;j<12;j++){
        const t=j/12,t2=t*t,t3=t2*t,q=[];
        for(let m=0;m<b.length;m++){
          const u=b.k?c[m]-b[m]:(c[m]-a[m])/2,v=c.k?c[m]-b[m]:(d[m]-b[m])/2;
          q.push((2*t3-3*t2+1)*b[m]+(t3-2*t2+t)*u+(3*t2-2*t3)*c[m]+(t3-t2)*v);
        }
        out.push(q);
      }
    }
    if(!closed)out.push([...p[n-1]]);
    return out;
  }
  const poly=s=>{
    const c=curve(typeof s==='string'?read(s):s,true),m=new Uint8Array(N*N);
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){
      let on=false;const X=x+.5,Y=y+.5;
      for(let i=0,j=c.length-1;i<c.length;j=i++){const a=c[i],b=c[j];if((a[1]>Y)!==(b[1]>Y)&&X<(b[0]-a[0])*(Y-a[1])/(b[1]-a[1])+a[0])on=!on}
      if(on)m[y*N+x]=1;
    }
    return m;
  };
  const tube=s=>{
    const m=new Uint8Array(N*N);
    for(const [a,b,r] of curve(read(s),false))for(let y=Math.max(0,Math.floor(b-r));y<=Math.min(N-1,b+r);y++)for(let x=Math.max(0,Math.floor(a-r));x<=Math.min(N-1,a+r);x++)if((x+.5-a)**2+(y+.5-b)**2<=r*r)m[y*N+x]=1;
    return m;
  };
  const near=[1,-1,N,-N];
  // Volumen: se hincha la silueta y se cuantiza la luz (arriba a la izquierda) en planos duros.
  function volume(m,k){
    const u=new Float32Array(N*N),cells=[];
    for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(m[y*N+x])cells.push(y*N+x);
    for(let q=0;q<70;q++)for(const i of cells)u[i]+=1.8*((u[i-1]+u[i+1]+u[i-N]+u[i+N]+1)/4-u[i]);
    const h=u.map(v=>Math.sqrt(Math.max(0,v))*k),v=new Float32Array(N*N);
    for(let i=0;i<N*N;i++)if(m[i]){
      const x=i%N,g=(a,b)=>((h[a]||0)-(h[b]||0))/2,p=-(x<N-1?g(i+1,i-1):0),q=-g(i+N,i-N),l=Math.hypot(p,q,1);
      v[i]=(-.5*p-.68*q+.54)/l;
    }
    return v;
  }
  // o: b sesgo, k relieve, f tono plano, max/min topes, c sombra que arroja, g huecos sin línea, s retoques [contorno,±tono]
  function paint(m,ramp,o={}){
    const t=new Int8Array(N*N),v=o.f?null:volume(m,o.k||1.5),b=o.b||0,hi=o.max||ramp.length-1,lo=o.min||1;
    for(let i=0;i<N*N;i++)if(m[i])t[i]=o.f||(v[i]+b<.12?1:v[i]+b<.62?2:v[i]+b<.93?3:4);
    for(const [z,d] of o.s||[]){const w=z.startsWith('~')?tube(z.slice(1)):poly(z);for(let i=0;i<N*N;i++)if(w[i]&&m[i])t[i]+=d}
    for(let i=0;i<N*N;i++)if(m[i])t[i]=Math.max(lo,Math.min(hi,t[i]));
    for(let q=0;q<2;q++)for(let i=N;i<N*N-N;i++)if(m[i]){       // fuera píxeles sueltos
      const e=near.filter(d=>m[i+d]);if(e.length>1&&!e.some(d=>t[i+d]===t[i]))t[i]=t[i+e[0]];
    }
    if(o.c){const [a,b2]=o.c;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const j=(y-b2)*N+x-a,i=y*N+x;if(y>=b2&&x>=a&&x-a<N&&m[j]&&!m[i]&&T[i]>1&&R[i].length>2)T[i]--}}
    if(o.l!==0)for(let i=0;i<N*N;i++)if(!m[i]){
      const x=i%N,y=i/N|0;
      if(!((x&&m[i-1])||(x<N-1&&m[i+1])||(y&&m[i-N])||(y<N-1&&m[i+N])))continue;
      if((o.g||[]).map(([a,b,r])=>zm?[...zm[1](a,b),r*zm[0]]:[a,b,r]).some(([a,b,r])=>(x-a)**2+(y-b)**2<r*r)&&R[i])continue;
      if(o.l===2&&R[i])continue;
      R[i]=o.lr||ramp;T[i]=0;
    }
    for(let i=0;i<N*N;i++)if(m[i]){R[i]=ramp;T[i]=t[i]}
  }
  const S=(s,ramp,o)=>paint(poly(s),ramp,o),L=(s,ramp,o)=>paint(tube(s),ramp,o);
  // Trazo de un píxel; solo sobre lo ya pintado salvo free.
  function ink(s,ramp,t=0,free){
    let px=-1,py=-1;
    for(const [a,b] of curve(read(s),false).flatMap((p,i,z)=>i?[0,.25,.5,.75].map(k=>[z[i-1][0]+(p[0]-z[i-1][0])*k,z[i-1][1]+(p[1]-z[i-1][1])*k]):[])){
      const x=Math.floor(a),y=Math.floor(b);if(x<0||y<0||x>=N||y>=N||(x===px&&y===py))continue;
      const i=y*N+x;if(free||R[i]){R[i]=ramp;T[i]=t}px=x;py=y;
    }
  }
  // Mapa de píxeles: cada letra es [material,tono]; el punto deja pasar.
  function art(x,y,rows,key){
    if(zm){const r=rows.split('/'),w=r[0].length/2,h=r.length/2,p=zm[1](x+w,y+h);x=Math.round(p[0]-w);y=Math.round(p[1]-h)}
    rows.split('/').forEach((r,j)=>[...r].forEach((c,i)=>{if(key[c]&&x+i>=0&&x+i<N&&y+j>=0&&y+j<N){R[(y+j)*N+x+i]=key[c][0];T[(y+j)*N+x+i]=key[c][1]}}))}
  function finish(){
    const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){
      const i=y*N+x;if(!R[i])continue;
      const edge=T[i]===0&&((x&&!R[i-1])||(x<N-1&&!R[i+1])||(y&&!R[i-N])||(y<N-1&&!R[i+N]));
      g.fillStyle=edge?INK:R[i][T[i]];g.fillRect(x,y,1,1);
    }
    return c;
  }
  // Chispa quebrada con su contorno.
  function bolt(s,ramp){
    const m=new Uint8Array(N*N),p=read(s);
    for(let i=1;i<p.length;i++)for(let k=0;k<=30;k++){const x=Math.floor(p[i-1][0]+(p[i][0]-p[i-1][0])*k/30),y=Math.floor(p[i-1][1]+(p[i][1]-p[i-1][1])*k/30);if(x>=0&&y>=0&&x<N-1&&y<N){m[y*N+x]=1;if(i<p.length-1)m[y*N+x+1]=1}}
    paint(m,ramp,{f:ramp.length-1,lr:[INK]});
  }
  const add=(i,front,back)=>{const go=f=>()=>{reset();f();return finish()};(window.BICHOS=window.BICHOS||{})[i]={front:go(front),back:go(back)}};
  const K=[INK,INK],W=[INK,'#fffbea'];

  /* 0 · Gavial fraile: inquisidor encorvado que voltea el péndulo atado a su cordón. */
  {
    const robe=['#542634','#84403e','#ac5e4a','#cc8866'],skin=['#54483a','#94865a','#c8ba80','#f0e8b8'],
      fire=['#a83420','#e8481c','#ff9a2c','#ffe478'],steel=['#54483a','#94a0a8','#f4f8f4'];
    const key={k:[K,1],w:[steel,2],r:[fire,1],o:[fire,2],y:[fire,3],s:[skin,2],d:[skin,1],l:[skin,0],h:[skin,3]};
    // cordón trenzado: hebras claras y oscuras alternas
    const soga=s=>{L(s.replace(/(\S+)/g,'$1,.9'),skin,{f:2});let i=0;for(const [x,y] of curve(read(s),false))if(i++%9<3&&R[Math.floor(y)*N+Math.floor(x)])T[Math.floor(y)*N+Math.floor(x)]=1};
    add(0,()=>{
      zoom(.88);
      // cola
      L('56,79,5 65,82,4.8 73,79,3.6 77,71,2.2 74,64,.8',skin,{b:-.1});
      S('71,82 76,82! 76,78 80,76! 78,72 80,68! 76,69 74,76',skin,{f:1});
      // pie adelantado
      S('44,79 39,81 34,83! 38,84 34,87! 41,86 42,88! 47,86 50,83',skin,{});
      // hábito: joroba y bajo en jirones
      S('44,45 40,53 40,62 38,72 36,82! 40,80 43,86! 45,82 49,87! 53,83 58,87! 61,83 69,85! 65,76 64,68 67,58 65,48 58,42 50,40',robe,{s:[
        ['60,40 68,48 68,60 66,70 70,86 62,86 58,72 60,60',-1],['48,66 50,78 47,88 43,86 45,74',-1],['50,42 59,43 62,50 55,52 48,48',1]]});
      ink('55,66 57,74 55,82',robe,0);
      // garganta encendida
      S('46,45 38,49 32,51 33,55! 39,57 46,54',fire,{f:1,s:[['44,46 38,50 36,53 40,54 45,51',1],['43,48 39,51 42,52',1]]});
      // mandíbula inferior
      S('43,49 34,52 26,57 19,62 16,61! 23,55 32,49 40,45',skin,{b:-.35});
      S('39,45 31,48 23,54 18,58 18,55 27,48 36,43',fire,{f:2,l:0});
      // capucha, punta vencida
      S('43,46 38,40 38,33 43,28 51,26 58,29 65,29 72,34 74,41! 69,38 64,39 63,46 57,51 48,51',robe,{c:[0,2],s:[['62,30 74,34 74,42 64,40 62,47 54,52 58,42 57,34',-1],['44,29 51,27 55,29 49,32 45,34',1]]});
      S('44,47 38,41 38,33 44,29 50,33 51,45',robe,{f:1,l:0});
      // cráneo y hocico larguísimo, con la nariz en porra
      S('48,41 43,43 36,43 28,47 21,52 17,55 13,54 12,50 15,47 19,48 26,43 33,39 37,34 42,32 47,35',skin,{b:.02,s:[['48,42 38,43 28,47 20,53 21,50 30,43 38,40',-1]]});
      L('38,34,1.5 41,30.5,2 46,30,2.2 50,35,2.2 51,42,2.2 48,50,1.6',robe,{b:.25});
      // ojo hundido, ascua
      art(37,35,'lllll/lyykl/.oyrl/..ll.',key);
      art(14,48,'l',key);
      for(const [x,y] of [[20,53],[24,51],[28,48],[32,46],[36,44]])art(x,y,'w/w',key);
      for(const [x,y] of [[22,57],[27,54],[32,51]])art(x,y,'w',key);
      // cordón: cintura, mano y péndulo al vuelo
      L('64,62,.9 56,66,1 47,66,1 41,64,.9',skin,{min:2});
      S('56,65 59,66 60,72 57,75 56,70',skin,{min:2});
      soga('34,66 32,71 28,73 25,76');
      S('14,70! 13,77 17,83 24,86 32,84! 28,81 24,80 20,77 17,72',steel,{f:1,s:[['14,69 11,78 16,85 24,88 33,84 25,83 18,79',1]]});
      S('23,75 26,76 26,79 23,80 21,78',skin,{f:2});
      // manga cercana y garra que aprieta la soga
      S('56,48 48,50 43,56 37,59 36,65 40,70! 47,69 55,63 60,56 60,50',robe,{c:[1,2],g:[[60,50,5]],s:[['38,66 48,66 58,56 60,62 48,72 38,71',-1]]});
      S('39,61 34,61 30,64 30,68! 33,67 34,70! 36,67 39,69',skin,{});
      // pavesas
      art(24,37,'.r/ro/oy/.r',key);art(17,40,'r/o',key);art(30,33,'o',key);
    },()=>{
      zoom(.845,48,86,1);
      // hocico y garganta, hacia el fondo
      S('56,46 64,46 72,42 79,38 81,36! 74,38 66,40',skin,{b:-.35});
      S('58,43 66,42 74,38 79,35 78,33 68,36 58,38',fire,{f:2,l:0,s:[['58,45 66,43 66,40 58,41',-1]]});
      S('54,32 60,31 65,34 72,31 77,28 81,28 83,32 80,35 73,37 66,40 57,42',skin,{s:[['56,42 66,38 74,34 84,32 80,37 66,42',-1]]});
      for(const [x,y] of [[66,40],[70,38],[74,36],[78,34]])art(x,y,'w',key);
      art(62,34,'yl/kl',key);ink('60,32 65,33',skin,0);
      // péndulo que oscila al otro lado
      soga('62,63 65,68 68,72 70,75');
      S('82,69! 82,77 78,83 71,85 63,82! 68,80 73,78 78,74',steel,{f:1,s:[['82,68 85,78 78,85 70,87 62,82 71,82 79,77',1]]});
      S('69,74 72,74 74,77 72,80 69,78',skin,{f:2});
      S('56,56 62,58 67,61 66,65! 63,65 61,68! 57,65',skin,{});
      S('48,46 56,49 62,56 61,64! 54,65 46,60',robe,{b:-.25});
      // hábito
      S('36,42 29,50 27,60 28,70 24,80 20,86! 27,84 31,88! 36,84 41,88! 46,84 51,88! 55,83 62,85! 58,76 57,66 57,54 52,46 45,41',robe,{s:[
        ['50,42 58,52 57,66 64,88 52,88 50,74 51,60',-1],['36,70 40,80 37,90 32,88 34,80',-1],['36,43 44,43 40,50 34,56 30,56 32,48',1]]});
      ink('45,68 46,76 44,84',robe,1);ink('42,52 40,58 41,63',robe,1);
      // cordón con nudo a la espalda
      L('28,65,.9 36,69,1 47,69,1 57,64,.9',skin,{min:2});
      L('37,70,.9 34,75,.9 36,80,1.3',skin,{min:2});L('40,70,.8 42,75,.9 41,78,1',skin,{min:2});
      // cola en primer término
      S('22,86 15,86! 16,81 11,79! 14,75 12,69! 17,72 19,80',skin,{f:1});
      L('38,81,4.6 29,84,4.2 21,82,3.4 17,75,2.3 20,68,1.4 25,68,.7',skin,{});
      // capucha por detrás
      S('34,45 35,37 31,33 24,34 19,41! 20,32 26,27 34,26 42,23 51,25 57,31 58,39 58,45 61,50! 52,51 42,52 33,50 27,51!',robe,{c:[0,2],s:[
        ['50,24 60,32 62,52 48,54 53,44 53,34',-1],['36,28 43,25 48,26 43,31 38,36 37,32',1],['19,42 22,35 30,31 33,34 26,36',-1]]});
      ink('36,35 39,33 42,29',robe,0);ink('48,30 49,38 45,44 45,50',robe,1);ink('37,40 41,44 40,48',robe,1);
      ink('54,29 57,35 56,42 57,47',robe,3);
      art(75,21,'.r/ro/oy',key);art(68,24,'o/r',key);
    });
  }

  /* 1 · Pez casero: algo de Innsmouth que lleva su casa hundida a cuestas; alguien dejó la luz encendida. */
  {
    const fish=['#2c4858','#4e8088','#7eb2a8','#b8dcc4'],pale=['#40384c','#b0a888','#dcd4ac','#f8f4d8'],
      wood=['#40384c','#74687c','#a4949c','#d0c0b8'],lamp=['#a86420','#ffc838','#fff4a8'];
    const key={k:[K,1],w:[pale,3],y:[lamp,1],Y:[lamp,2],b:[wood,0],W:[wood,1],n:[fish,0],d:[fish,1],c:[fish,3],p:[pale,1],P:[pale,2]};
    const perc=l=>{for(const [x,y] of l)art(x,y,'.nn./nPwn/nkPn/.nn.',key)};
    const house=back=>{
      S('45,46! 45,30! 52,24! 55,30! 55,46!',wood,{f:3});S('55,46! 54,30! 67,29! 68,46!',wood,{f:2});
      if(back){ink('48,34 53,34',wood,1);ink('46,38 51,38',wood,1);}
      else{S('47,34! 53,34! 53,41! 47,41!',lamp,{f:1,s:[['47,34! 50,34! 50,37! 47,37!',1]]});ink('50,34 50,41',lamp,0);ink('47,37 53,37',lamp,0);ink('58,35 63,35',wood,1);ink('61,39 66,39',wood,1);ink('57,42 60,42',wood,1)}
      // tejado hundido, tablas rotas
      S('41,34! 51,20! 57,23 62,20! 70,31! 66,30 65,33! 61,30 58,32! 54,30! 52,25! 44,35!',wood,{f:1,s:[['50,20! 57,23 62,20! 63,24 57,26 53,25',1]]});
      ink('57,23 58,31',wood,0);ink('62,22 65,30',wood,0);
    };
    add(1,()=>{
      zoom(.865);
      // cola en abanico, alzada
      S('60,64 67,63 71,57 72,48! 76,52 77,57! 82,57 80,63! 84,68 78,69! 77,75 70,75 60,76',fish,{s:[['84,60 84,74 70,78 60,78 66,71 76,66',-1]]});
      ink('68,66 73,60 74,54',fish,0);ink('69,69 75,65 80,61',fish,0);ink('69,72 75,71 80,69',fish,0);
      // aleta del lomo, espinas
      S('36,40 38,33! 42,37 45,31! 48,37 53,33! 54,46 44,46',fish,{b:-.1});ink('45,34 45,40',fish,0);
      // aleta lejana, apoyada
      S('33,74 29,79 23,82! 27,84 24,87! 31,86 34,88! 39,82 40,76',fish,{b:-.35});
      // casa
      turn(56,44,16,1,2,.98);house();tf=null;
      // cuerpo
      S('17,60 19,50 25,42 34,38 44,40 53,46 61,53 67,62 66,71 58,78 46,81 33,80 23,75 18,68',fish,{b:.02,s:[['68,60 68,72 58,80 46,80 58,72 60,62 54,50',-1]]});
      S('18,66 26,69 36,70 46,73 52,79 44,81 33,80 23,75',pale,{l:0,b:-.05});
      ink('38,76 44,77',pale,1);ink('30,73 36,74',pale,1);
      // ventana encendida; la carne se traga los cimientos
      art(49,34,'bbbbbbb/bYYbyyb/bYYbyyb/bbbbbbb/byybyyb/byybyyb/bbbbbbb',key);
      art(46,44,'c..c/.c',key);ink('48,47 54,51 60,51',fish,3);
      // agallas
      ink('41,50 44,56 43,63 40,67',fish,0);ink('45,51 48,57 47,64',fish,0);ink('49,54 51,59 50,64',fish,1);
      // morro: labio caído
      S('14,60 18,56 26,57 33,62 36,69! 29,66 23,64 16,65',pale,{f:2,s:[['16,60 20,57 26,58 24,60 18,61',1]]});
      S('17,65 24,65 31,68 29,71 22,71 18,68',pale,{f:1});
      // ojos saltones: el lejano asoma
      S('20,50 19,44 23,40 28,42 27,51',pale,{f:3});art(20,44,'yk/yk',key);
      S('25,51 25,44 29,39 35,39 40,43 40,50 36,55 29,55',fish,{});
      S('26,51 26,45 30,41 35,42 38,46 37,51 33,54 28,54',pale,{f:3,l:0,s:[['38,44 38,52 32,55 27,53 34,51 36,46',-1]]});
      S('27,50 27,46 30,44 33,46 33,50 30,52',lamp,{f:1,l:0});art(28,46,'kkk/kkk/kkk/.k.',key);art(28,46,'w',key);
      ink('25,45 29,41 35,41 39,45',fish,0);
      // aleta cercana, casi mano
      S('47,65 54,66 59,72 61,79 67,85! 60,84 58,88! 53,84 49,88! 47,83 40,86! 43,78 43,71',fish,{c:[1,1],g:[[51,66,5]]});
      ink('49,72 48,78 46,83',fish,0);ink('52,72 52,79 51,85',fish,0);ink('55,72 57,79 58,85',fish,0);
      perc([[57,58],[62,65]]);
      for(const [x,y] of [[53,59],[60,71],[36,58],[35,64]])art(x,y,'d..d/.dd.',key);
      art(23,54,'c.c',key);
      // algas del alero y gota
      ink('69,40 70,44 69,48',fish,1);ink('66,38 66,43',fish,2);
    },()=>{
      zoom(.815,48,86,1);
      // aleta lejana
      S('66,72 72,75 78,79! 74,81 77,85! 70,84 67,87! 61,83 60,76',fish,{b:-.35});
      turn(50,44,-13,-6,2,.98);house(1);tf=null;
      art(50,33,'bbbbbbb/bYYbyyb/bYYbyyb/bbbbbbb/byybyyb/byybyyb/bbbbbbb',key);
      // aleta del lomo
      S('54,46 57,35! 60,39 64,33! 67,44',fish,{b:-.1});
      // cuerpo desde atrás
      S('28,66 32,56 39,49 49,45 60,41 70,42 77,48 80,57 78,68 71,77 59,82 45,83 33,79',fish,{b:-.02,s:[['80,54 80,70 70,80 46,84 60,76 70,66 72,54',-1]]});
      
      ink('40,52 48,50 54,46',fish,3);
      // ojo y labio
      S('66,49 66,42 71,37 77,38 81,43 80,49 75,52 70,52',fish,{});
      S('74,48 74,42 77,40 80,43 80,48 77,50',pale,{f:3,l:0});art(77,43,'kk/kk/kk',key);ink('72,40 77,38 81,42',fish,0);
      S('73,63! 74,58 78,55 82,55 84,58 82,61 77,61',pale,{f:2});S('74,64 78,62 82,62 82,65 77,67',pale,{f:1});
      ink('66,54 64,60 66,66',fish,0);ink('62,54 60,60 62,67',fish,0);
      // aleta cercana
      S('54,62 62,65 63,73 60,80 63,86! 57,84 53,88! 50,84 44,85! 48,78 49,70',fish,{c:[0,1],g:[[58,63,4]]});
      ink('56,72 55,78 53,84',fish,0);ink('59,72 58,79 59,83',fish,0);
      // cola en primer término, en abanico
      S('41,73 34,74 28,68 25,57! 21,62 19,68! 13,67 16,74! 11,79 17,81! 16,88 24,86 32,87 42,83',fish,{c:[1,0],s:[['14,78 26,80 42,80 34,90 14,90',-1],['24,60 28,70 24,74 20,70',1]]});
      ink('33,78 27,72 24,65',fish,0);ink('32,80 24,77 18,72',fish,0);ink('32,82 24,82 18,84',fish,0);
      for(const [x,y] of [[44,58],[39,66],[47,67],[52,58],[43,75]])art(x,y,'d..d/.dd.',key);
      perc([[33,60],[56,49],[40,73]]);
    });
  }

  /* 2 · Rana torre: ídolo dormido; lo que vela es el ojo del ventanuco. */
  {
    const moss=['#34503a','#5c8050','#8cae62','#c4d88c'],rock=['#484658','#7e7c90','#b0aeb4','#dcd8d0'],
      ivy=['#34503a','#4a7c3c'],eye=['#8c2420','#f05028','#ffd44c'];
    const key={k:[K,1],r:[eye,1],y:[eye,2],R:[eye,0],n:[moss,0],d:[moss,1],m:[moss,2],g:[moss,3],i:[ivy,1],w:[rock,3],q:[rock,1]};
    const leaf=l=>{for(const [x,y] of l)art(x-1,y-1,'.g./gii/.in',key)};
    add(2,()=>{
      zoom(.9,48,86,2);
      // torre rota, clavada en el lomo
      turn(60,58,13,0,0,1.16);
      S('51,62! 52,41 49,38! 49,29! 53,29! 53,33! 57,33! 57,29! 61,29! 61,33! 65,34! 66,31! 70,33! 70,41! 68,44 70,62!',rock,{b:.02,k:1.1,s:[['64,34! 72,38! 72,64! 64,64!',-1]]});
      ink('51,38 56,39 62,39 68,41',rock,0);
      for(const q of ['53,44 55,44','64,46 67,46','53,55 57,55','65,54 65,57','59,42 61,42','56,35 58,35'])ink(q,rock,1);
      // ventanuco y ojo
      S('55,52! 55,46 59,43 63,46 63,52! 59,53',K,{f:1,lr:rock});
      tf=null;
      art(60,43,'.yyy./yyrky/yyrky/yyrky/.yyy.',key);
      // brazo lejano
      S('30,62 27,70 26,78 20,82! 24,83 21,86! 28,85 31,87! 33,80 36,70',moss,{b:-.4});
      // cuerpo de ídolo
      S('32,60 38,52 48,50 60,53 70,60 76,70 75,79 68,85 50,86 38,84 33,76 31,68',moss,{b:-.02});
      S('33,64 38,64 42,70 43,80 38,84 34,77 32,70',rock,{f:3,l:0});ink('33,70 41,71',rock,2);ink('34,75 42,76',rock,2);ink('35,79 42,80',rock,2);
      // muslo con la espiral tallada
      S('50,80 52,70 59,63 68,63 75,69 76,77 71,83 60,85 53,85',moss,{c:[-1,1]});
      ink('70,78 64,80 59,76 60,70 65,68 69,71 68,75 64,75 64,72',moss,0);
      S('72,81 66,84 56,83 47,83 41,85! 46,86 43,88! 51,87 53,89! 58,87 69,87 76,84',moss,{});
      // brazo cercano, recto como columna
      S('41,62 48,62 49,70 46,78 45,83 47,87! 42,86 39,88! 37,86 31,86! 36,82 38,74',moss,{c:[1,1],g:[[45,62,5]]});
      // cabeza
      S('16,56 18,50 25,46 35,45 45,47 51,52 52,59 47,65 37,68 26,67 19,63',moss,{c:[1,2],s:[['19,52 26,47 34,47 30,51 24,54',1]]});
      S('17,60 26,61 37,61 47,61 46,65 37,68 26,67 20,64',rock,{l:0,f:3,s:[['19,64 30,65 42,64 50,60 46,68 26,69',-1]]});
      ink('16,61 19,59 28,60 38,60 45,59 49,61 50,64',moss,0);
      // párpados pesados
      S('19,51 19,44 23,40 28,42 30,47 27,52',moss,{g:[[24,52,5]]});
      S('32,52 32,43 37,38 43,39 47,44 46,51 40,54',moss,{g:[[39,54,7]]});
      art(19,46,'nnnnnnn/.yykyyn/..yky..',key);
      art(33,45,'nnnnnnnnnnn/.yyykkyyyn./..yykkyy...',key);
      ink('34,42 38,40 42,41',moss,3);
      art(20,56,'n',key);art(24,56,'n',key);
      // hiedra que baja hasta la frente
      L('67,27,.7 63,31,.8 64,35,.7 59,38,.8 56,42,.7 57,47,.7 53,52,.7',ivy,{f:1});
      leaf([[66,28],[63,33],[59,37],[56,43],[54,50],[74,36],[74,43],[71,50],[70,56]]);
      for(const [x,y] of [[60,57],[27,49],[47,55],[70,66]])art(x,y,'gd/d.',key);
    },()=>{
      zoom(.845);
      // cabeza al fondo
      S('80,57 77,49 69,45 58,46 48,51 48,62 58,68 70,68 78,64',moss,{s:[['80,56 78,66 62,70 72,62 74,52',-1]]});
      S('53,50 53,43 58,38 64,40 67,45 65,51 58,53',moss,{g:[[60,53,6]]});
      S('69,48 70,42 75,40 80,43 81,48 77,52',moss,{g:[[74,53,5]]});
      art(77,44,'nnnn/yykn/.yy.',key);art(62,43,'nnn/ykn',key);ink('81,58 76,61 72,61',moss,0);
      // brazo del fondo
      S('66,66 73,68 74,77 80,81! 76,82 78,86! 71,85 66,84',moss,{b:-.35});
      // cuerpo
      S('22,70 27,60 37,54 50,53 61,57 68,65 70,76 65,84 50,87 32,87 23,81',moss,{b:-.05});
      // torre
      turn(42,60,-9);
      S('32,64! 34,42 31,38! 31,29! 35,29! 35,33! 39,33! 39,30! 44,31! 45,36 49,39! 49,34! 53,34! 53,41! 51,44 53,63! 42,67',rock,{b:.02,k:1.1,c:[1,1],s:[['47,34! 56,34! 56,68! 47,66!',-1]]});
      ink('33,40 39,41 46,42 52,42',rock,0);
      for(const q of ['36,46 39,46','47,47 50,47','37,60 41,60','48,57 48,60','43,63 46,63','40,36 42,36','35,52 37,52'])ink(q,rock,1);
      S('39,56! 39,50 43,47 47,50 47,56! 43,57',K,{f:1,lr:rock});
      tf=null;
      art(40,50,'.yyy./yykry/yykry/.yyy.',key);
      L('35,67,.9 37,60,.9 34,52,.9 36,44,.8 32,36,.7',ivy,{f:1});
      leaf([[35,65],[38,59],[34,54],[36,48],[35,42],[32,36],[50,62],[47,60],[49,42]]);
      // muslos
      S('52,82 54,73 60,66 68,65 73,70 73,78 68,84 58,87',moss,{b:-.15});
      S('56,85 66,83 74,83 79,86! 73,87 74,90! 66,88 58,89',moss,{b:-.2});
      S('36,84 34,74 28,67 20,66 14,71 14,79 19,85 28,88',moss,{c:[1,0]});
      ink('20,81 26,83 30,78 28,72 22,71 19,75 21,78 25,77 24,75',moss,0);
      S('34,83 24,84 16,83 10,86! 15,87 13,90! 21,88 24,90! 32,88 38,87',moss,{});
      ink('44,72 45,78 44,85',moss,1);
      for(const [x,y] of [[50,72],[40,76],[57,60],[62,72]])art(x,y,'gd/d.',key);
    });
  }

  /* 3 · Lagarto palacio: el palacio encantado crece del espinazo y ninguna torre cae a plomo. */
  {
    const skin=['#644428','#a87434','#d8a64c','#f6e08c'],stone=['#483c5c','#8a7aa4','#cabdd4'],dome=['#483c5c','#6e529e','#9a7cc6','#ccb6e8'],
      spark=['#2c6838','#5cc850','#d8ff70'];
    const key={k:[K,1],y:[spark,2],g:[spark,1],G:[spark,0],l:[skin,0],d:[skin,1],h:[skin,3],q:[stone,0]};
    // torre: base (x,y), ancho, alto del fuste, alto de cúpula, giro y desvío de la punta
    const spire=(x,y,w,h,d,deg,b)=>{
      turn(x,y,deg);const t=y-h,r=w/2;
      S(`${x-r*1.15},${y+3}! ${x-r*.85},${t}! ${x+r*.85},${t}! ${x+r*1.15},${y+3}!`,stone,{f:2,s:[[`${x+r*.25},${y+4}! ${x+r*.25},${t-1}! ${x+w},${t-1}! ${x+w},${y+4}!`,-1]]});
      L(`${x+b*.5},${t-d*.72},1 ${x+b*1.3},${t-d*1.05},.6`,dome,{f:1});
      S(`${x-r*.8},${t}! ${x-r*1.5},${t-d*.2} ${x-r*1.35},${t-d*.42} ${x-r*.35+b*.2},${t-d*.62} ${x+b*.6},${t-d*.82} ${x+b*.7+1},${t-d*.72} ${x+r*.6},${t-d*.58} ${x+r*1.45},${t-d*.4} ${x+r*1.45},${t-d*.18} ${x+r*.8},${t}!`,dome,{f:2,s:[[`${x+r*.2},${t+1} ${x+r*.7},${t-d*.3} ${x+b},${t-d} ${x+r*2},${t-d*.7} ${x+r*2},${t+1}`,-1],[`${x-r*1.1},${t-d*.2} ${x-r*1.05},${t-d*.38} ${x-r*.4},${t-d*.5} ${x-r*.5},${t-d*.2}`,1]]});
      tf=null;
    };
    const win=l=>{for(const [x,y,z] of l)art(x,y,z?'yy/yy':'qqq/qyy/qyy/qgg',key)};
    const zap=(s)=>ink(s,spark,2,1);
    add(3,()=>{
      zoom(.86,48,86,2);
      // patas lejanas
      L('37,68,4 28,72,3 23,75,2.2',skin,{b:-.45});S('25,73 18,73 13,70! 15,75 11,77! 16,78 16,82! 21,79 26,78',skin,{b:-.45});
      L('58,74,4.5 52,79,3 55,83,2.4',skin,{b:-.45});S('56,82 50,83 45,82! 48,85 45,88! 52,87 57,86',skin,{b:-.45});
      // cola en rizo
      L('64,69,6.5 71,74,5 78,70,4 80,61,3.2 77,54,2.5 72,54,1.7 71,58,.9',skin,{});
      for(const q of ['73,69 75,77','75,66 82,69','77,59 83,58'])ink(q,skin,1);
      // palacio en abanico
      spire(68,66,7,10,12,24,3);
      spire(61,62,10,14,15,10,-4);
      spire(50,61,12,17,20,-6,5);
      // tronco bajo, tendido
      S('33,61 40,58 52,58 62,61 70,66 72,73 64,78 51,77 40,78 33,74',skin,{s:[['32,74 42,72 54,71 64,74 74,70 66,80 40,80',-1]]});
      ink('42,59 52,59 61,62',skin,3);
      for(const q of ['48,60 50,65 48,69','55,60 57,66 55,71'])ink(q,skin,1);
      // pata trasera cercana, muslo abierto
      L('66,69,6 59,76,4.6 66,82,3',skin,{c:[-1,1],g:[[69,66,7]]});
      S('69,80 62,82 55,82! 58,84 53,87! 60,87 63,89! 71,86',skin,{g:[[67,81,3]]});
      // pata delantera cercana, codo atrás
      L('39,67,4.6 45,75,3.6 39,82,2.7',skin,{c:[1,1],g:[[37,65,6]]});
      S('41,81 34,82 27,81! 30,84 25,87! 33,87 35,89! 43,85',skin,{g:[[40,81,3]]});
      // gola erizada
      S('32,50 38,44! 39,50 45,49! 43,55 48,58! 43,61 45,67! 39,66 36,71! 31,66 27,60',dome,{f:2,s:[['36,63 48,60 48,70 34,72',-1],['37,44 41,45 40,51 36,52',1]]});
      ink('33,56 38,50',dome,1);ink('34,59 43,57',dome,1);ink('34,62 41,64',dome,1);
      turn(36,60,0,2,0,.86);
      // cabeza: quijada, garganta encendida y cráneo chato
      S('36,62 31,67 24,69 17,69 13,66 14,64! 22,64 30,61',skin,{b:-.3});
      S('36,59 27,60 13,60 15,65 25,65 33,62',[skin[0],skin[0]],{f:1,l:0});S('33,60 26,61 20,62 22,65 28,64 33,62',spark,{f:1,l:0});
      S('37,58 32,62 25,60 17,61 10,59 9,55 13,53 19,51 23,47 29,45 35,48 38,53',skin,{s:[['10,59 18,57 27,57 33,56 38,54 36,64 24,63',-1]]});
      tf=null;art(15,55,'l',key);
      art(26,49,'ll.../lyll./lyykl/lgykl/.lll.',key);
      // ventanas: siempre hay una de más
      win([[46,46],[51,49],[47,53,1],[61,49],[59,55,1],[65,55,1],[70,57,1]]);
      // chispas
      zap('37,29 34,32 37,35 33,39');zap('66,30 70,32 67,36 71,38');art(31,34,'g',key);art(73,34,'g',key);
    },()=>{
      zoom(.82,48,86,2);
      // patas al fondo
      S('60,60 68,62 75,60 79,56! 80,61 84,62! 79,65 79,69! 73,67 64,69',skin,{b:-.35});
      L('56,71,5 63,75,3.6 66,81,2.6',skin,{b:-.35});S('63,80 69,81 75,81! 72,84 74,88! 68,86 63,88! 62,84',skin,{b:-.35,g:[[65,81,3]]});
      // cuello y cabeza
      S('52,58 58,52 62,45 68,40 74,40 79,44 84,48 84,52 79,54 72,55 68,60 60,66',skin,{s:[['84,51 74,52 68,58 60,68 56,62 66,54 74,48',-1]]});
      ink('84,51 78,51 74,49',skin,0);art(73,43,'lll/yyl/kgl',key);art(82,48,'l',key);
      // gola erizada, por detrás
      S('70,42 65,35! 63,41 57,40! 58,48 53,52! 58,56 58,63! 64,60 69,65! 71,58 77,57! 73,51 72,46',dome,{f:2,s:[['73,48 66,56 56,58 58,68 80,66 78,50',-1],['64,36 67,42 62,46 57,46 56,38',1]]});
      ink('69,46 66,50 60,53',dome,1);ink('70,52 66,55 62,59',dome,0);
            // palacio
      spire(33,62,8,10,14,-22,-3);
      spire(53,59,10,17,15,10,-4);
      // lomo
      S('24,70 29,62 38,57 48,55 57,54 63,58 63,65 57,71 50,78 40,82 29,81',skin,{s:[['64,58 62,68 50,80 34,84 46,74 54,66',-1]]});
      spire(43,63,13,18,20,-6,5);
      ink('29,64 36,61',skin,3);ink('50,61 57,58',skin,3);
      // cadera cercana y pata
      S('25,72 30,66 38,66 44,71 45,78 41,83 45,87! 39,87 36,90! 33,87 27,88! 30,83 25,79',skin,{g:[[38,72,2]],s:[['28,70 32,67 37,68 33,72 29,75',1]]});
      // cola en primer término
      L('31,77,5 23,81,4.4 16,76,3.6 14,66,2.8 18,59,2 23,61,1.4 22,65,.8',skin,{g:[[33,76,7]]});
      for(const q of ['20,78 21,84','12,75 16,73','10,65 13,66','48,68 52,72 52,76','56,62 60,66'])ink(q,skin,1);
      win([[38,47],[43,49],[40,55],[44,58,1],[52,45],[50,51,1],[56,51,1],[29,55,1]]);
      zap('32,31 28,34 31,37 27,40');zap('63,25 67,28 64,31 68,34');art(25,35,'g',key);art(70,30,'g',key);
    });
  }

  /* 4 · Caballo triple */
  {
    const coat=['#3c2a58','#7c6a9c','#b8a8cc','#e8dcec','#fffaf6'],fog=['#2c1058','#5a24a0','#9048d8','#cc88f8'],
      hoof=['#1c1434','#3c2a58','#7c6a9c'],mouth=['#5a1038','#c83868','#f07890'];
    const key={k:[K,1],w:[W,1],v:[fog,2],p:[fog,3],l:[coat,0],m:[coat,1],r:[mouth,1],t:[mouth,2],d:[mouth,0]};
    const puffs=l=>{for(const q of l)S(q,fog,{})};
    const HOOF='0,0! 7,-1! 8,3 11,7! 5,8 -1,7!';
    const hf=(x,y,a,s=1)=>{turn(0,0,a,x,y,s);S(HOOF,hoof,{f:1,s:[['0,0! 3,-1! 2,7! -2,8!',1]]});tf=null};
    add(4,()=>{
      // cola de humo
      S('74,57 82,51 89,54 91,61 87,67 91,70 95,67! 95,75 88,79 86,83 90,88! 82,87 79,80 81,72 77,66',fog,{});
      puffs(['88,46 92,43 93,47! 90,49','90,86 94,84 94,88 91,89']);
      // pata trasera lejana
      L('62,66,8 56,76,5 61,84,3 59,89,2.8',coat,{b:-.4});hf(55,88,-4,.9);
      // cabeza dormida, vencida sobre el lomo
      S('50,40 54,28 62,20 72,16 80,20 82,28 86,36 85,41 80,43 76,40 73,34 69,29 65,33 62,42 58,50',coat,{b:-.1});
      S('56,38 54,26 58,17 66,12 70,5! 74,10 81,8! 79,14 82,20 74,19 67,23 68,30 62,31 64,40! 59,38',fog,{});
      S('76,18 79,11! 82,15 81,21',coat,{});
      ink('74,26 76,28 79,28 81,26',coat,0);ink('80,39 85,38',coat,0);art(81,35,'l',key);
      puffs(['78,2 81,1 82,4 79,5']);
      // brazo lejano
      L('42,52,6 31,53,4.2 25,58,3 20,64,2.4',coat,{b:-.4});hf(17,62,28,.85);
      // tronco encabritado
      S('36,40 44,34 54,36 62,44 72,50 80,58 80,70 72,76 62,74 54,66 44,62 36,54',coat,{s:[['40,58 50,60 62,70 74,74 62,78 44,66',-1]]});
      // cuello central y su crin
      S('41,46 43,34 44,22 46,12 52,10 58,16 59,28 58,42 50,50',coat,{g:[[50,46,8]]});
      S('50,9 52,3 58,1! 58,6 65,6 68,11! 62,13 65,20 71,23! 64,26 63,32 68,39! 60,37 58,42 61,48! 53,43 52,34 56,26 55,17',fog,{c:[1,1]});
      // cabeza que grita, cuello tendido
      S('48,50 44,42 37,35 29,30 23,32 24,41 30,50 38,58 48,58',coat,{g:[[46,52,10]],s:[['26,42 32,46 44,56 38,60 28,52',-1]]});
      S('27,28 25,20! 31,22 38,24 43,31 49,33! 47,38 52,44! 45,44 46,51! 38,45 34,38 30,33',fog,{});
      S('27,41 22,47 16,51 11,50 10,46 14,43 19,38 24,35',coat,{b:-.15});
      S('25,39 19,42 13,47 9,45 9,38 13,34 21,33',mouth,{f:1});S('22,41 17,41 12,43 13,46 18,43',mouth,{f:2,l:0});
      S('31,28 25,26 18,26 11,26 4,28 2,32 5,36 12,36 20,37 27,39 33,36',coat,{g:[[31,33,4]]});
      S('28,27 29,19! 33,23 33,29',coat,{});
      ink('17,30 20,27 23,28',coat,0);art(18,29,'.ll/lwk/.ww',key);art(4,31,'ll',key);
      for(const [x,y] of [[8,37],[11,37],[14,37]])art(x,y,'w/w',key);for(const [x,y] of [[12,46],[15,44]])art(x,y,'w/w',key);
      // cabeza central: mira
      S('56,9 49,6 42,8 36,15 31,22 29,28 32,32 38,32 45,27 53,23',coat,{c:[1,2],s:[['31,31 38,30 45,25 53,20 49,28 38,34',-1]]});
      S('47,9 46,1! 52,4 54,11',coat,{});S('50,8 48,3! 51,5 52,10',mouth,{f:1,l:0});
      S('52,8 44,5! 45,9 39,9! 42,13 47,12 53,13',fog,{});
      ink('36,14 40,13 44,16',coat,0);art(37,15,'llllll/lwppkl/.wpkkl/..lll.',key);art(31,26,'l',key);ink('31,31 35,29 39,28',coat,1);
      // muslo y pata de apoyo
      S('58,58 66,52 76,53 83,61 82,71 76,78 80,85 79,91 74,91 72,84 66,77 59,69',coat,{g:[[62,58,7]],c:[-1,0]});
      hf(72,88,0,1.05);
      // brazo cercano
      S('40,54 48,56 48,64 40,69 34,70 30,77 26,76 28,68 34,62',coat,{g:[[44,56,6]],c:[1,1]});
      hf(24,75,14,.95);
    },()=>{
      // brazos al fondo
      L('70,52,6 80,54,4 87,61,2.8 88,66,2.4',coat,{b:-.35});hf(85,66,-8,.85);
      // cabeza dormida, vencida hacia atrás
      S('58,44 52,32 44,23 34,19 25,22 21,30 14,38 14,44 20,47 26,43 31,36 38,35 44,42 48,54',coat,{});
      S('58,40 56,28 49,17 41,14 38,7! 33,11 25,8! 28,16 24,21 34,22 41,26 42,34 47,36 44,44! 52,45',fog,{});
      S('30,21 26,12! 22,17 23,24',coat,{});
      ink('24,29 26,32 30,31',coat,0);ink('15,41 20,42',coat,0);art(17,39,'l',key);
      // cuello central y cabeza que mira atrás
      S('50,50 52,36 53,22 55,12 63,9 69,14 70,28 72,44 62,52',coat,{});
      // cabeza que grita
      S('60,50 66,40 73,33 81,29 86,33 84,42 78,50 70,58 60,58',coat,{b:-.1,g:[[62,52,9]]});
      S('80,38 85,41 91,43 95,40 93,36 87,34',coat,{b:-.3});
      S('80,36 86,40 92,39 94,33 88,29 82,30',mouth,{f:1});
      S('77,29 81,24 87,23 93,21 96,25 95,30 88,32 82,35 77,35',coat,{g:[[78,33,3]]});
      art(87,32,'w..w..w',key);art(83,26,'.ll/wkl',key);
      S('82,24 80,16! 76,20 77,28',coat,{});
      S('80,25 74,19! 74,26 67,26! 69,32 61,33! 66,39 60,43! 67,45 64,51! 73,44 79,34',fog,{});
      S('53,14 57,7 66,6 74,12 79,18 83,22 82,27 76,28 69,25 62,24',coat,{c:[0,2],s:[['82,25 74,26 60,22 62,28 78,30',-1]]});
      S('64,8 66,0! 60,3 58,10',coat,{});art(69,12,'lllll/lkppl/lkkw./.ll..',key);art(80,22,'l',key);
      S('62,8 57,1! 55,7 48,4! 50,12 43,14! 49,20 43,26! 51,28 47,36! 54,36 52,46! 60,40 63,28 60,18',fog,{});
      // tronco y grupa, en primer término
      S('48,42 58,40 70,46 74,56 71,66 64,73 50,80 30,82 14,76 16,62 28,53 40,48',coat,{b:-.12,s:[
        ['75,54 68,70 54,82 36,80 52,68 62,56',-1]]});
      ink('58,42 56,48 59,54',coat,1);ink('64,50 68,56 67,63',coat,1);
      S('42,72 50,62 60,61 67,68 67,79 62,87 64,99 49,99 47,90 42,84',coat,{b:-.3,g:[[56,62,6]]});
      S('8,72 14,61 25,55 37,59 45,70 45,81 38,88 35,99 14,99 15,90 8,82',coat,{g:[[28,55,8]],c:[1,0]});
      ink('38,78 34,84 33,92',coat,1);
      // cola de humo
      S('27,62 20,58 12,61 7,68 1,67! 3,74 8,77 4,83 0,83! 2,91 9,92 8,98! 20,97 19,90 26,88 31,92! 32,84 27,80 31,73',fog,{c:[2,1],s:[['26,64 30,74 26,82 30,92 20,97 18,86 22,74',-1]]});
      ink('22,66 17,74 18,82 13,90',fog,0);ink('17,64 11,71 13,78 8,86',fog,3);
      puffs(['6,55 10,52 11,56 8,58','2,46 5,45 5,49 3,50']);
      ink('54,10 57,17 55,26 51,33',fog,0);ink('58,11 60,20 57,31',fog,3);ink('33,15 40,20 46,27',fog,0);
    });
  }
})();
