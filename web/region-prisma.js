/* Distrito Prisma: tres ciudades de noche unidas por el metro. Diálogos ficticios; las fuentes están en docs/03. */
(() => {
  'use strict';
  const T=24,town=World.maps[1],W=town.width,H=town.height,PW=W*T,PH=H*T,at=(x,y)=>y*W+x;

  const objects=[
    {x:21,y:13,kind:'exit',role:'metro'},
    {x:17,y:11,kind:'gym',role:'gym0',gym:0},{x:21,y:4,kind:'gym',role:'gym1',gym:1},
    {x:32,y:18,kind:'gym',role:'gym2',gym:2},{x:30,y:4,kind:'gym',role:'gym3',gym:3},
    {x:18,y:13,kind:'neighbor',role:'vigilante'},{x:13,y:13,kind:'neighbor',role:'jung'},
    {x:22,y:8,kind:'neighbor',role:'rank'},{x:14,y:7,kind:'neighbor',role:'compositora'},
    {x:6,y:11,kind:'neighbor',role:'paraguas'},{x:6,y:16,kind:'neighbor',role:'camarero'},
    {x:30,y:16,kind:'neighbor',role:'guattari'},{x:28,y:21,kind:'neighbor',role:'conserje'},
    {x:28,y:7,kind:'neighbor',role:'repartidora'},
    {x:15,y:12,kind:'note',role:'placa'},{x:18,y:6,kind:'note',role:'libro'},{x:4,y:8,kind:'note',role:'muneca'},
    {x:28,y:14,kind:'note',role:'acceso'},{x:32,y:6,kind:'note',role:'altavoz'},{x:16,y:20,kind:'note',role:'jengibre'},
    {x:12,y:15,kind:'heal',role:'bebidas'},
    {x:5,y:4,kind:'wild',role:'salvaje',sp:6,lv:22},{x:6,y:20,kind:'wild',role:'salvaje',sp:2,lv:22},
    {x:12,y:21,kind:'wild',role:'salvaje',sp:3,lv:23},{x:16,y:4,kind:'wild',role:'salvaje',sp:4,lv:25},
    {x:22,y:19,kind:'wild',role:'salvaje',sp:5,lv:24},{x:32,y:13,kind:'wild',role:'salvaje',sp:0,lv:26},
    {x:31,y:7,kind:'wild',role:'salvaje',sp:3,lv:27}
  ];

  /* ── Terreno ── El distrito ya está trazado en World. Aquí se vacían sus personajes de muestra,
     se despejan las puertas y se ensanchan tres torres para que la entrada caiga en una casilla. */
  const vacant=new Set(town.objects.map(o=>at(o.x,o.y))),built=new Set();
  town.objects.forEach(o=>{o.kind='none'});       // World.draw solo pinta los tipos que conoce
  town.objects[3].x=30;                           // el círculo del suelo, ante la Torre de Arranque
  const TOWERS=[[15,11,5],[19,4,5],[31,18,3],[28,4,5]],CLEAR=[[30,5],[32,19],[28,5],[18,4],[16,4],[20,12]];
  TOWERS.forEach(([x,y,w])=>{
    const p=town.pieces.find(q=>q.w&&q.y===(y+1)*T&&Math.round(q.x-q.w/2)===x*T);
    p.x=x*T+w*T/2;p.w=w*T;
    for(let j=0;j<3;j++)for(let i=0;i<w;i++)built.add(at(x+i,y-j));
  });
  for(let i=town.pieces.length;i--;){
    const p=town.pieces[i];if(p.w)continue;
    const x=Math.floor(p.x/T),y=Math.floor(p.y/T);
    if(built.has(at(x,y))||CLEAR.some(q=>q[0]===x&&q[1]===y)||objects.some(o=>o.x===x&&o.y===y)){vacant.add(at(x,y));town.pieces.splice(i,1)}
  }
  // Las criaturas no entran en walk, como en Caput Fungi: el juego las trata como ocupadas mientras sigan ahí.
  const solid=new Set(objects.filter(o=>o.kind!=='wild').map(o=>at(o.x,o.y))),ground=town.walk;
  const map={width:W,height:H,start:[20,13],objects,
    walk:(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<W&&y<H&&!solid.has(at(x,y))&&!built.has(at(x,y))&&(ground(x,y)||(vacant.has(at(x,y))&&town.tile(x,y)!==' '))};

  /* ── Dibujo ── */
  const INK='#0a0a1e',NEON=['#b06cff','#ff3f9a','#5fe06a','#ff4a3a'];
  let base;const sprites={},drops=[],signs=[];
  let seed=4231;const rnd=n=>{seed=(seed*16807)%2147483647;return Math.floor(seed/2147483647*n)};
  const sheet=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
  const box=(c,x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h)};
  const frame=(c,x,y,w,h,a,b)=>{box(c,x,y,w,h,a);box(c,x+1,y+1,w-2,h-2,b)};
  const line=(c,x,y,u,v,k,d=1)=>{const n=Math.max(Math.abs(u-x),Math.abs(v-y),1);for(let i=0;i<=n;i++)box(c,x+(u-x)*i/n,y+(v-y)*i/n,d,d,k)};
  const oval=(c,x,y,w,h,k)=>{for(let i=-h;i<=h;i++){const n=Math.round(w*Math.sqrt(1-i*i/((h+.3)*(h+.3))));box(c,x-n,y+i,n*2+1,1,k)}};

  // Letreros de azotea: crisálida, diván con luna, red sin centro y flecha.
  function emblem(c,n,x,y){
    const k=NEON[n],w='#fff6e4';
    frame(c,x-20,y-15,41,30,INK,'#3b3d77');box(c,x-18,y-13,37,26,INK);box(c,x-18,y-13,37,1,k);box(c,x-18,y+12,37,1,k);
    box(c,x-13,y+15,3,7,INK);box(c,x+11,y+15,3,7,INK);
    if(n===0){
      for(const s of [-1,1]){oval(c,x+s*8,y-4,5,4,k);oval(c,x+s*8,y-4,3,2,'#4b2f86');oval(c,x+s*6,y+5,3,3,'#79ffef');line(c,x+s*2,y-7,x+s*4,y-10,w)}
      oval(c,x,y,2,8,w);for(let i=-5;i<7;i+=3)box(c,x-2,y+i,5,1,k);
    }
    if(n===1){oval(c,x+10,y-6,4,4,'#ffd9a0');oval(c,x+12,y-7,3,3,INK);box(c,x-14,y+2,28,5,k);box(c,x-14,y-4,5,7,k);box(c,x-8,y,7,2,w);box(c,x-12,y+7,2,3,w);box(c,x+10,y+7,2,3,w)}
    if(n===2){
      const p=[[-13,-7],[-3,-2],[9,-8],[14,3],[2,7],[-11,6]];
      for(const [a,b] of [[0,1],[1,2],[2,3],[3,4],[4,5],[5,1],[4,1],[2,4]])line(c,x+p[a][0],y+p[a][1],x+p[b][0],y+p[b][1],'#4e9a72');
      p.forEach(([a,b],i)=>{oval(c,x+a,y+b,2,2,k);box(c,x+a,y+b,1,1,i%2?w:INK)});
    }
    if(n===3)for(let j=0;j<3;j++)for(let i=0;i<11;i++){const v=y-9+j*6+Math.round(i*.6);box(c,x-i,v,1,3,j?k:w);box(c,x+i,v,1,3,j?k:w)}
  }

  // Los vecinos sin retrato propio en Figures visten World.villager con otra paleta y contorno oscuro.
  const LOOK={
    rank:{'#873469':'#4b5a4a','#fe84d0':'#8a9a72','#302249':'#3b2a26','#7165ba':'#6d4a3a'},
    compositora:{'#873469':'#2d6f8f','#fe84d0':'#7fe3e6','#302249':'#5b1f4d','#7165ba':'#d0468f','#ffcd91':'#c98a5e','#db835e':'#8f5238'},
    paraguas:{'#873469':'#b8443f','#fe84d0':'#ffc27a','#302249':'#1c1a2e','#7165ba':'#434a72'},
    camarero:{'#873469':'#e9e2d2','#fe84d0':'#c9b8a0','#302249':'#8b8790','#7165ba':'#d5d3d6','#ffcd91':'#e0a273','#db835e':'#a8653f'},
    conserje:{'#873469':'#4d6076','#fe84d0':'#f0b84c','#302249':'#39424f','#7165ba':'#6d7f94','#ffcd91':'#a8693f','#db835e':'#70402a'}
  };
  function dress(role){
    const k=sheet(48,60),c=k.getContext('2d');c.save();c.translate(12,29);World.villager(c,0,0,1);c.restore();
    const swap={...LOOK[role],'#28243f':INK},hair=swap['#302249'];
    if(role)Object.assign(swap,{'#59fafa':role==='compositora'?'#35dfe8':hair,'#ff7ac4':'','#654794':hair,'#8fffff':hair});
    const look=new Map(Object.entries(swap).map(([a,b])=>[parseInt(a.slice(1),16),b?parseInt(b.slice(1),16):-1]));
    let img;try{img=c.getImageData(0,0,48,60)}catch(e){}
    if(img){
      const d=img.data;
      for(let i=0;i<d.length;i+=4){
        const q=look.get(d[i]<<16|d[i+1]<<8|d[i+2]);if(d[i+3]<255||q===undefined)continue;
        if(q<0)d[i+3]=0;else{d[i]=q>>16;d[i+1]=q>>8&255;d[i+2]=q&255}
      }
      c.putImageData(img,0,0);
    }
    const x=24,y=50;
    // Solo la compositora lleva cascos; a los demás se les perfila el pelo.
    if(role&&role!=='compositora'){c.clearRect(x-10,y-25,1,8);c.clearRect(x+10,y-25,1,8);for(const s of [-1,1]){box(c,x+s*9,y-24,1,6,INK);box(c,s<0?x-8:x+6,y-24,3,5,hair)}}
    if(role==='rank'){
      for(const s of [-4,2]){box(c,x+s-1,y-22,4,1,INK);box(c,x+s-1,y-18,4,1,INK);box(c,x+s-1,y-21,1,3,INK);box(c,x+s+2,y-21,1,3,INK)}
      box(c,x-1,y-14,3,6,'#efe6d2');box(c,x,y-14,1,5,'#a83c44');
    }
    if(role==='compositora'){frame(c,x-10,y-12,21,7,INK,'#efe9ff');for(let i=0;i<9;i+=2)box(c,x-8+i*2,y-11,2,3,INK);box(c,x-9,y-6,19,1,'#ff70b0')}
    if(role==='paraguas'){
      box(c,x+9,y-34,1,24,INK);
      for(let j=0;j<9;j++){const n=Math.round(Math.sqrt(1-((9-j)/9.5)**2)*17);box(c,x+3-n-1,y-44+j,n*2+3,1,INK);box(c,x+3-n,y-44+j,n*2+1,1,j<3?'#ffe08e':'#f5a93d');for(const s of [-.4,.4])box(c,x+3+n*s,y-44+j,1,1,'#b96a2a')}
      for(let i=-15;i<16;i+=8)box(c,x+3+i,y-35,5,2,INK);box(c,x+3,y-47,1,3,INK);
    }
    if(role==='camarero'){box(c,x-4,y-14,9,10,'#2d3352');box(c,x-3,y-14,1,8,'#4a5380');oval(c,x-11,y-16,7,2,INK);oval(c,x-11,y-17,6,1,'#cfd6e8');box(c,x-14,y-21,7,4,'#d6484f');box(c,x-14,y-21,7,1,'#ffe3b0')}
    if(role==='conserje'){box(c,x-9,y-29,19,4,INK);box(c,x-8,y-29,16,2,'#f0b84c');box(c,x+11,y-27,2,22,'#c48a55');box(c,x+8,y-6,8,5,INK);box(c,x+9,y-6,6,4,'#e8d27a')}
    return k;
  }

  // Objetos quietos. El punto de apoyo queda en (24,50) de cada lámina de 48 × 60.
  const THING={
    metro(c,x,y){
      frame(c,x-17,y-19,34,21,INK,'#5a5f93');box(c,x-13,y-16,26,18,'#0a0b20');
      ['#6d77a8','#565f91','#414977','#2f355c','#20244a'].forEach((k,i)=>box(c,x-12+i,y-3-i*3,24-i*2,2,k));
      for(const s of [-17,14]){box(c,x+s,y-26,3,28,INK);box(c,x+s+1,y-25,1,26,'#7be9f2')}
      box(c,x-17,y-26,34,3,INK);box(c,x-16,y-25,32,1,'#7be9f2');
      frame(c,x-10,y-42,21,16,INK,'#2a2f5e');oval(c,x,y-34,6,6,'#ff5a72');oval(c,x,y-34,4,4,'#fff6e4');box(c,x-8,y-35,17,3,'#3b6ee0');box(c,x-8,y-35,17,1,'#8fc0ff');
    },
    bebidas(c,x,y){
      frame(c,x-11,y-36,22,36,INK,'#d23f5e');box(c,x-10,y-35,2,34,'#ff8fa0');box(c,x-7,y-33,15,19,INK);box(c,x-6,y-32,13,17,'#ddfbff');
      for(let j=0;j<3;j++)for(let i=0;i<4;i++){box(c,x-5+i*3,y-31+j*6,2,4,['#e8573f','#2f9e8f','#f0b23a','#6a5ad0'][(i+j)%4]);box(c,x-6,y-27+j*6,13,1,'#8fb4c9')}
      box(c,x-7,y-12,9,2,'#fff6e4');box(c,x+5,y-12,3,4,INK);box(c,x-7,y-7,15,5,INK);box(c,x-6,y-4,5,2,'#e8573f');
    },
    placa(c,x,y){
      box(c,x-10,y-4,21,5,INK);box(c,x-9,y-4,19,2,'#7d80a8');frame(c,x-8,y-21,17,18,INK,'#6b6e98');box(c,x-7,y-20,15,1,'#b9bcdc');
      frame(c,x-6,y-18,13,11,'#4b3527','#d9a861');for(let j=0;j<3;j++)box(c,x-4,y-16+j*3,j===2?6:9,1,'#6d4a2c');
      for(const [a,k] of [[-9,'#ffd9e4'],[-6,'#fff6e4'],[-3,'#ff9db8']]){box(c,x+a+1,y-4,1,4,'#4e9a72');box(c,x+a,y-6,3,3,k)}
    },
    libro(c,x,y){
      box(c,x-7,y-2,15,3,INK);box(c,x-1,y-13,3,12,INK);box(c,x,y-13,1,11,'#8b8fc0');frame(c,x-11,y-22,23,11,INK,'#7a4358');
      box(c,x-9,y-23,10,9,'#fff3d2');box(c,x+1,y-23,10,9,'#f1dfb8');box(c,x,y-23,1,10,'#9a7f6b');
      for(let j=0;j<3;j++){box(c,x-8,y-21+j*2,7,1,'#8d7a78');if(j<2)box(c,x+3,y-21+j*2,7,1,'#8d7a78')}
      box(c,x+3,y-16,6,1,'#e0405f');
    },
    muneca(c,x,y){
      frame(c,x-11,y-35,23,35,INK,'#565a8c');box(c,x-9,y-32,19,26,'#1b1c40');box(c,x-9,y-32,19,1,'#ffb0d0');box(c,x-9,y-6,19,4,'#8d4f63');
      box(c,x-5,y-14,11,8,'#b5506d');box(c,x-3,y-17,7,4,'#d9718a');oval(c,x,y-22,6,5,'#5a3626');oval(c,x,y-21,4,4,'#fbe3d3');
      box(c,x-3,y-22,2,2,INK);box(c,x+2,y-21,2,1,INK);box(c,x-3,y-19,1,1,'#ef9c9c');box(c,x+3,y-19,1,1,'#ef9c9c');box(c,x,y-18,1,1,'#b0304c');
      line(c,x+6,y-30,x+8,y-22,'#ffffff66');line(c,x-8,y-28,x-6,y-30,'#ffffff66');
    },
    acceso(c,x,y){
      box(c,x-12,y-2,25,3,INK);frame(c,x-11,y-16,9,16,INK,'#6b7099');box(c,x-10,y-15,7,1,'#c9cdf0');
      for(let i=0;i<2;i++){box(c,x-2,y-13+i*6,12,3,INK);box(c,x-2,y-12+i*6,11,1,'#c9cdf0')}
      frame(c,x-10,y-34,21,17,INK,'#2a2f5e');box(c,x-8,y-32,17,13,'#0d2b33');box(c,x-6,y-30,6,6,'#5fd6a0');box(c,x+2,y-30,5,1,'#5fd6a0');box(c,x+2,y-27,4,1,'#3b8f72');box(c,x-6,y-22,13,1,'#3b8f72');
    },
    altavoz(c,x,y){
      frame(c,x-12,y-28,15,28,INK,'#3a3560');box(c,x-11,y-27,13,1,'#8b80c9');oval(c,x-5,y-20,4,4,INK);oval(c,x-5,y-20,2,2,'#ff655c');
      oval(c,x-5,y-9,5,5,INK);oval(c,x-5,y-9,4,4,'#6d6599');oval(c,x-5,y-9,1,1,'#ff655c');
      box(c,x+6,y-1,8,2,INK);box(c,x+9,y-19,2,19,'#a4a9cf');line(c,x+9,y-19,x+6,y-22,'#a4a9cf',2);oval(c,x+5,y-23,2,2,INK);box(c,x+4,y-24,2,2,'#e8ebff');
    },
    jengibre(c,x,y){
      frame(c,x-11,y-15,23,15,INK,'#3f6d84');box(c,x-9,y-13,19,11,'#5c3d33');
      for(const [a,b,u,v] of [[-7,-6,6,-8],[-2,-7,-5,-11],[2,-8,5,-4],[6,-8,8,-11]])line(c,x+a,y+b,x+u,y+v,'#e8bd7e',2);
      for(const [a,b] of [[-7,-6],[0,-8],[6,-7],[3,-4]])box(c,x+a,y+b,3,2,'#ffdba0');
      box(c,x-9,y-13,1,10,'#bfeaff');box(c,x-10,y-15,21,1,'#a5e4ff');
      for(const [a,h] of [[-7,11],[-1,17],[5,13],[8,8]]){line(c,x+a,y-16,x+a,y-16-h,'#3f8a57');for(let j=3;j<h;j+=4)line(c,x+a,y-16-j,x+a+(j%8<4?-4:4),y-19-j,j%8<4?'#7fd86f':'#58b565',2)}
    }
  };

  // Colores planos de portátil: el mapa horneado se ajusta a esta paleta corta, sin medias tintas.
  const FLAT=['#0a0a1e','#14184a','#24307c','#2b2d5e','#464d94','#6b78c4','#35dfe8','#c6fff2','#fff6e4','#ff3f9a','#ff9ccb','#7a2c8c','#b06cff','#ff7a2a','#ffd95a','#d8304c','#7a3a4a','#2f6fe0','#6cc4ff','#3fbf6a']
    .map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))),known=new Map();
  function flatten(k){
    const c=k.getContext('2d');let img;try{img=c.getImageData(0,0,k.width,k.height)}catch(e){return}
    const d=img.data;
    for(let i=0;i<d.length;i+=4){
      if(!d[i+3])continue;
      const key=d[i]>>2<<12|d[i+1]>>2<<6|d[i+2]>>2;let q=known.get(key);
      if(!q){
        const m=(d[i]+d[i+1]+d[i+2])/3,p=[0,1,2].map(j=>Math.max(0,Math.min(255,m+(d[i+j]-m)*1.35)));let best=1e9;
        for(const o of FLAT){const e=2*(p[0]-o[0])**2+4*(p[1]-o[1])**2+3*(p[2]-o[2])**2;if(e<best){best=e;q=o}}
        known.set(key,q);
      }
      d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2];
    }
    c.putImageData(img,0,0);
  }
  // World rodea cada neón de bruma y degrada el agua. Aquí se hornea en plano: un degradado sin paradas
  // no pinta nada y con una sola queda liso.
  function hard(run){
    const make=document.createElement;
    document.createElement=function(tag){
      const k=make.apply(document,arguments);
      if(tag==='canvas'){
        const c=k.getContext('2d'),plain=c.createLinearGradient.bind(c);
        const one=n=>()=>{const g=plain(0,0,0,1),add=g.addColorStop.bind(g);g.addColorStop=(a,b)=>{if(n-->0)add(0,b)};return g};
        c.createRadialGradient=()=>one(0)();c.createLinearGradient=()=>one(1)();
      }
      return k;
    };
    try{run()}finally{document.createElement=make}
  }
  // Suelo mojado: cada fachada y cada farola se repite del revés, rota en franjas. Se hornea una vez.
  function soak(){
    const cache=town.cache,c=cache.canvas.getContext('2d'),wet=sheet(PW,PH),w=wet.getContext('2d'),pool=sheet(PW,PH),p=pool.getContext('2d');
    for(const q of cache.tall){
      const big=q.sprite.width>200,foot=big?180:84,deep=big?44:14;
      for(let i=0;i<deep;i++)if(i%4!==3){
        w.globalAlpha=(big?.8:.35)*(i<deep/2?1:.6);
        w.drawImage(q.sprite,0,foot-4-Math.floor(i*1.5),q.sprite.width,1,q.left+[0,1,0,-1][(i>>2)%4]*2,q.y+i,q.sprite.width,1);
      }
    }
    w.globalAlpha=1;
    for(const q of town.pieces){
      if(q.type==='lamp'){oval(w,q.x,q.y,17,7,'#1b4a6a');oval(w,q.x,q.y,10,4,'#2f8aa0');for(let i=6;i<30;i++)if(i%4!==3){const n=i<16?3:2;box(w,q.x-n+(i>>2)%2*2-1,q.y+i,n*2,1,i<18?'#35c8d8':'#1f7088')}}
      if(q.type==='market')for(let i=0;i<12;i++)if(i%4!==3)box(w,q.x-q.w/2+6+i,q.y+2+i,q.w-12-i*2,1,i<6?'#b05a20':'#6a3018');
    }
    // Charcos en calles y plazas, con un reflejo de neón partido.
    for(let i=0,n=0;i<900&&n<40;i++){
      const x=rnd(W),y=rnd(H);if(town.tile(x,y)!=='r'||!map.walk(x,y))continue;n++;
      const u=x*T+8+rnd(8),v=y*T+9+rnd(8),a=6+rnd(8),b=2+rnd(3),k=['#ff3f9a','#35dfe8','#b06cff'][n%3];
      for(const [q,z,r] of [[0,0,a],[a*.6,2,a*.6],[-a*.5,-2,a*.5]])oval(p,u+q,v+z,Math.round(r),b,'#14184a');
      box(p,u-a*.6,v-b+1,Math.round(a*.9),1,'#6cc4ff');box(p,u-a*.4,v,Math.round(a*.7),1,k);box(p,u-a*.1,v+2,Math.round(a*.6),1,k);
    }
    for(const g of [w,p]){g.globalCompositeOperation='destination-out';for(const q of cache.tall)g.drawImage(q.sprite,q.left,q.top)}
    c.drawImage(pool,0,0);c.save();c.globalCompositeOperation='screen';c.drawImage(wet,0,0);c.restore();
    flatten(cache.canvas);cache.tall.forEach(q=>flatten(q.sprite));
  }
  function bake(){
    hard(()=>World.draw(sheet(8,8).getContext('2d'),1,0,{}));    // obliga a World a hornear su mapa
    soak();
    const cache=town.cache,main=cache.canvas.getContext('2d');
    TOWERS.forEach(([x,y,w],n)=>{
      const cx=x*T+w*T/2,by=(y+1)*T,p=cache.tall.find(q=>q.y===by&&q.left===Math.round(cx)-130),ey=Math.max(16,by-98);
      // El letrero va dentro de la lámina de la torre: así también tapa a quien pase por detrás.
      if(p){const q=p.sprite.getContext('2d');q.save();q.setTransform(1,0,0,1,0,0);emblem(q,n,cx-p.left,ey-p.top);q.restore()}
      emblem(main,n,cx,ey);signs.push([cx,ey]);
      box(main,cx-14,by-1,29,8,INK);box(main,cx-13,by,27,6,NEON[n]);for(let i=-10;i<13;i+=5)box(main,cx+i,by+2,3,2,'#fff6e4');
    });
    for(const role in THING){const k=sheet(48,60);THING[role](k.getContext('2d'),24,50);sprites[role]=k}
    for(const role of [...Object.keys(LOOK),''])sprites[role]=dress(role);
    for(let i=0;i<40;i++){let x,y;do{x=rnd(W);y=rnd(H)}while(!map.walk(x,y));drops.push([x*T+rnd(22),y*T+4+rnd(18),rnd(100)/100])}
    base=true;
  }

  function paintObject(c,o,i,t,hero){
    const x=o.x*T+12,y=o.y*T+21;
    if(o.kind==='wild'){box(c,x-11,y-2,22,3,INK);Creatures.draw(c,o.sp,x,y-16,36,t+i,x>hero.x*T);return}
    if(o.kind==='neighbor'){
      if(window.Figures&&Figures.has&&Figures.has(o.role))Figures.draw(c,o.role,x,y);
      else if(sprites[o.role])c.drawImage(sprites[o.role],x-24,y-50);
      else c.drawImage(sprites[''],x-24,y-50);
      return;
    }
    if(!sprites[o.role])return;
    box(c,x-12,y-1,25,3,INK);c.drawImage(sprites[o.role],x-24,y-50);
    if(o.role==='bebidas')box(c,x+5,y-7,2,1,Math.sin(t*5)>0?'#9dff8a':'#2f6a44');
    if(o.role==='acceso')box(c,x-6,y-30,6,6,Math.floor(t/1.6)%3>0?'#5fd6a0':'#ff655c');
    if(o.role==='altavoz'){const q=Math.floor(t*6)%4;for(let j=0;j<q;j++)box(c,x+1+j*2,y-23-j,1,3+j*2,'#ffb0a8')}
    if(o.role==='muneca'&&t%7<.18)box(c,x-3,y-22,2,1,'#fbe3d3');
  }
  function draw(c,t,state,hero,paint){
    if(!base)bake();
    const own=state&&state.regions&&state.regions.prisma,gone=own&&own.cleared||[];
    World.draw(c,1,t,{});
    // Los tubos del letrero parpadean de vez en cuando, cada uno a su ritmo.
    signs.forEach(([x,y],n)=>{const on=Math.sin(t*1.7+n*2)>-.2?NEON[n]:'#fff6e4';box(c,x-18,y-13,37,1,on);box(c,x-18,y+12,37,1,on)});
    const cast=[{y:hero.y*T+21,paint(){paint(c);World.cover(c,1,hero.x*T+12,hero.y*T+21)}}];
    objects.forEach((o,i)=>{if(o.kind!=='gym'&&!(o.kind==='wild'&&gone.includes(i)))cast.push({y:o.y*T+21,paint(){paintObject(c,o,i,t,hero)}})});
    cast.sort((a,b)=>a.y-b.y).forEach(o=>o.paint());
    // Lluvia fina y sus anillos.
    for(let i=0;i<80;i++){const y=(i*97+t*(210+i%5*24))%(PH+20)-10,x=(i*151+PW*4-y*.22)%PW;box(c,x,y,1,i%3?4:6,i%4?'#6b78c4':'#6cc4ff')}
    for(const [x,y,q] of drops){const k=(t*.9+q)%1;if(k<.45){const n=1+Math.floor(k*9);box(c,x-n,y,1,1,'#6cc4ff');box(c,x+n,y,1,1,'#6cc4ff');box(c,x-n+1,y+1,n*2-1,1,'#6b78c4')}}
  }

  /* ── Voces ── */
  const talk={
    vigilante:{name:'Vigilante nocturna',first:[
      'Billete, por favor. Es broma. Hace años que nadie me enseña uno. El torniquete te abre según le caigas.',
      'El Archivo corrige las calles cada noche, pero los sueños le llegan con retraso. Por eso aquí la gente recuerda cosas que no ha vivido.',
      'La torre de la plaza es la Estación Crisálida. Freud pasa consulta en la del norte.',
      'Al otro lado del canal tienes la Torre de Arranque, arriba del todo, y la Meseta de los Cables, más al sur.',
      'Si tu equipo llega molido, hay una máquina de bebidas junto al puente del oeste. Es lo único del distrito que funciona siempre.'
    ],again:['Apunto lo que sueño antes de mirar el móvil. Si lo miro primero, ya me ha escrito él el sueño.']},
    jung:{name:'Carl Gustav Jung',first:[
      'Freud preguntaría qué esconde tu sueño. Yo pregunto además hacia dónde apunta. Por cosas así dejamos de trabajar juntos.',
      'Para él la libido era sexual. Yo la entiendo como una energía general, que también puede irse a rezar, a pintar o a levantar una ciudad.',
      'Un arquetipo no es un dibujo que heredas de tu abuela. Es una inclinación a formar ciertas figuras, y cada época las viste a su manera.',
      'Si dos pueblos sueñan la misma serpiente, averigua primero si uno se la contó al otro. A mí a veces se me olvida preguntarlo.'
    ],again:['Entre 1933 y 1934, con los nazis en el poder, contrapuse por escrito una psicología «judía» y otra «germánica». Eso no lo soñé. Lo firmé yo.']},
    rank:{name:'Otto Rank',first:[
      'Pasé casi veinte años en el círculo de Freud. Luego escribí que la primera angustia es nacer, y las cenas se enfriaron bastante.',
      'Lo publiqué en 1924. Antes que el padre y sus prohibiciones está separarse del cuerpo de la madre. De ahí saldría el molde de los demás miedos.',
      'Freud contestó en 1926 que con nacer no basta para explicar la angustia. Algo de razón lleva: nadie recuerda la escena que yo pongo de testigo.',
      'Después me interesó más la voluntad. Separarse asusta y también te deja ser alguien. Por eso llevo una hora despidiéndome de este puente.'
    ],again:['Sigo aquí, sí. Despedirse también se ensaya.']},
    compositora:{name:'Compositora',first:[
      'Tengo una sola grabación de mi hermana cantando. Quiero hacer con ella una canción nueva y llevo un mes sin tocar la pista.',
      'La doctora Spielrein sostiene que crear deshace algo de lo que había, también algo de ti. Por eso da miedo justo lo que más quieres hacer.',
      'Ojo, que eso no convierte cualquier desgracia en arte. Estoy harta de que me feliciten por sufrir.',
      'O la guardo entera o la corto. El Archivo me ofrece una tercera cosa, que es no enterarme.'
    ],again:['Hoy he cortado cuatro segundos. Luego he dado tres vueltas al edificio con los cascos puestos y sin música.']},
    paraguas:{name:'Mujer del paraguas',first:[
      'Todas las tardes un hombre me ofrece sitio bajo su paraguas. Me llama por el nombre de una novia que tuvo.',
      'Freud habla de transferencia cuando pasa en su consulta: tratas a quien tienes delante como a alguien de antes, y no te das cuenta.',
      'Bien visto. Pero quiso seguir por ahí y le dije que no. Me preguntó si ese «no» sería resistencia.',
      'Era un no. Me compré este paraguas y ahora vuelvo a casa seca y sola, que es como quería volver.'
    ],again:['Hoy el hombre me ha preguntado cómo me llamo. Se lo he dicho. Es la primera conversación que tenemos.']},
    camarero:{name:'Camarero de Nueva York',first:[
      'Mi nieto tira la cuchara al suelo, yo la recojo y él la vuelve a tirar. Llevamos así desde las seis.',
      'El doctor Freud se puso a mirar. Me contó que había visto a un niño lanzar un carrete atado a un hilo y hacerlo volver, una y otra vez.',
      'Pensó que quizá jugaba a que su madre se iba. Cuando se va de verdad, te aguantas. Con el carrete, mandas tú.',
      'Le quedó la duda de por qué repetimos también lo que duele. De esa duda él sacó un libro. Yo, una colección de cucharas.'
    ],again:['Sueño con una escalera a la que le falta un peldaño. Cada noche la subo igual, y cada noche me acuerdo tarde.']},
    guattari:{name:'Félix Guattari',first:[
      'A Gilles y a mí nos cansaba que todo deseo acabara en papá y mamá. ¡El deseo trabaja! Enchufa cosas, corta corrientes, monta cacharros.',
      'Te dirán que deseas lo que te falta. Nosotros decimos que el deseo produce y que la falta se organiza. Pregunta siempre quién la organiza.',
      'Una línea de fuga escapa de un sitio y de paso lo cambia. Salir corriendo sin mirar es solo salir corriendo.',
      'Y guarda un poco de suelo para mañana. Lo pusimos en «Mil mesetas», pero esa página se la salta casi todo el mundo.'
    ],again:['Si una red tiene millones de cables y un solo dueño, de rizoma tiene lo que yo de notario.']},
    conserje:{name:'Conserje',first:[
      'El señor Guattari conecta cosas. Yo soy quien las desenchufa a las tres de la mañana, cuando huelen a quemado.',
      'Antes aquí había una puerta y una llave. Ahora hay tarjeta. El martes abre, y el miércoles depende de lo que hicieras el martes.',
      'Deleuze lo vio venir en 1990. No hace falta encerrarte si pueden ir ajustándote el permiso sobre la marcha.',
      'Yo echo de menos la llave. Abría o no abría, pero no me ponía nota.'
    ],again:['¿Que quién mantiene la red? Yo. Ese capítulo todavía no lo he encontrado en los libros.']},
    repartidora:{name:'Repartidora de Shanghái',first:[
      'No me entretengas, que la aplicación cuenta. Si hoy llego antes, mañana me pide que llegue antes todavía.',
      'Nick Land lo llama retroalimentación. Cada vuelta empuja a la siguiente y nadie lleva el volante.',
      'Según él, el capital y las máquinas se aceleran solos, y las personas estorbamos. Yo estorbo con doce sopas a la espalda.',
      'Ayer se cayó el servidor media hora y cenamos sentados. Eso no sale en su mapa.',
      'Años después escribió contra la democracia. Unos ven un giro y otros el mismo camino. Yo pregunto en qué casilla me pone a mí.'
    ],again:['He pinchado. Tres minutos de retraso y el mundo sigue girando. Se lo voy a mandar por escrito.']},
    placa:{name:'Placa de la estación',first:[
      'Sabina Spielrein, 1885-1942. Nació en Rostov del Don. Entró como paciente en una clínica de Zúrich y después estudió medicina.',
      'Se doctoró en 1911 y ese año ingresó en la Sociedad Psicoanalítica de Viena. En 1912 publicó «La destrucción como causa del devenir».',
      'La asesinaron en Rostov en 1942, en las matanzas de judíos de Zmievskaya Balka. Al pie hay flores frescas.'
    ],again:['Las flores son de hoy. Nadie ha visto quién las cambia.']},
    libro:{name:'Libro en un atril',first:[
      '«Más allá del principio de placer», de Freud, 1920. Está abierto por una nota al pie.',
      'La nota reconoce que Sabina Spielrein se adelantó a buena parte de estas ideas. Añade que su trabajo no le resulta del todo claro.',
      'Alguien ha escrito a lápiz: «No dicen lo mismo. Para ella, destruir forma parte de crear. Para él, un impulso tira hacia lo inerte».'
    ],again:['La nota ocupa dos dedos de papel. Alguien ha subrayado el nombre de Spielrein hasta casi romperlo.']},
    muneca:{name:'Muñeca del escaparate',first:[
      'La muñeca tiene un ojo a medio cerrar. Jurarías que hace un momento lo tenía abierto.',
      'En alemán, «heimlich» significa familiar, de casa, y también oculto. Por ahí acaba rozando a su contrario, «unheimlich», lo siniestro.',
      'Freud lo explicó en 1919: es algo que fue familiar, se apartó y regresa. Un monstruo asusta. Tu cocina, movida un palmo, inquieta.'
    ],again:['Sigue en su sitio. El ojo está como antes, o eso prefieres creer.']},
    acceso:{name:'Control de acceso',first:[
      '«Hola otra vez. Hoy puede usted pasar. Ayer no habría podido. Mañana ya veremos.»',
      'Deleuze distinguió el encierro, que tiene muros, del control, que te deja circular y te va ajustando el paso.',
      'Llamó «dividual» a quien queda repartido en datos y perfiles. La pantalla ya ha decidido que te gustan los paraguas.'
    ],again:['«Su perfil ha mejorado un 2 %.» No dice en qué.']},
    altavoz:{name:'Micrófono y altavoz',first:[
      'Alguien ha dejado un micrófono delante de su propio altavoz. Un susurro entra, sale más fuerte, vuelve a entrar y termina en pitido.',
      'Eso es retroalimentación positiva. Así imaginó Nick Land el capital y la técnica, como un circuito que se amplifica a sí mismo.',
      'Apartas el micrófono un palmo y el pitido se apaga. El altavoz no parece ofendido.'
    ],again:['Vuelve a pitar. Alguien lo ha acercado otra vez.']},
    jengibre:{name:'Maceta de jengibre',first:[
      'La maceta tiene una pared de cristal. El jengibre crece de lado y echa brotes por donde puede. Es un rizoma, no tiene tronco que mande.',
      'Deleuze y Guattari usaron esa palabra para lo que se conecta por cualquier punto. Enfrente ponían el árbol, con su tronco y sus ramas.',
      'En la etiqueta: «No son el bueno y el malo. Al rizoma le salen nudos y al árbol, brotes. Regar los lunes».'
    ],again:['Ha salido un brote por el agujero del desagüe. Nadie lo había previsto, y menos la maceta.']},
    bebidas:{name:'Máquina de bebidas',first:['Cae una lata de té caliente, y otra, y otra más. Tu equipo se recupera del todo.'],again:['Té caliente otra vez. Tu equipo se recupera del todo.']},
    metro:{name:'Metro',first:['Aquí para el metro de vuelta. El panel asegura que tu tren llegó ayer.'],again:['El tren de vuelta espera con las puertas abiertas.']}
  };
  const gyms=[
    {leader:'Sabina Spielrein',hall:8,story:8,host:'spielrein',foes:[[4,24],[6,24],[11,26]],again:[
      'Algo se ha deshecho y algo empieza. No te pido que lo celebres, solo que no digas que salió gratis.',
      'Yo fui paciente antes que médica. Por eso escucho primero y subrayo después.'
    ],lost:'Spielrein te ayuda a recoger. «No todo lo que se rompe se convierte en otra cosa. Esto, por suerte, solo necesita descanso.»'},
    {leader:'Sigmund Freud',hall:9,story:9,host:'freud',foes:[[4,26],[5,27],[13,28]],again:[
      'Lo que no se recuerda se repite actuando. Usted ha atacado tres veces igual, y no digo nada, solo lo anoto.',
      'Encontrar el recuerdo no basta. Después hay que elaborarlo, que es lento, da pereza y se hace acompañado.'
    ],lost:'Freud cierra el cuaderno. «Volverá usted, y quizá haga lo mismo. Fíjese en lo que cambie.»'},
    {leader:'Gilles Deleuze',hall:10,story:10,host:'deleuze',foes:[[2,28],[14,28],[3,30]],again:[
      'Has encontrado una salida pequeña. Mira quién más puede pasar por ella antes de ponerle un cartel.',
      'Félix está conectando el ascensor a otra cosa. Yo que tú bajaría por la escalera.'
    ],lost:'Deleuze se encoge de hombros. «El mapa sigue abierto. Prueba mañana por otro lado.»'},
    {leader:'Nick Land',hall:11,story:11,host:'land',foes:[[6,30],[3,30],[5,31],[11,32]],again:[
      'Has ganado unos minutos. El proceso los descontará en algún sitio.',
      'Deliberas sobre la velocidad cada vez más tarde. Ese es mi argumento. Refútalo, si te da tiempo.'
    ],lost:'Land ya está mirando otra pantalla. «El sistema ha aprendido de tu derrota. Tú también podrías.»'}
  ];

  window.Regions=window.Regions||{};
  Regions.prisma={name:'Distrito Prisma',map,draw,talk,gyms};
})();
