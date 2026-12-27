/* Dos salas de la región alquímica: el convento de Teresa y el taller de Spinoza.
   Misma rejilla que halls.js (23x13 casillas de 24 px); el fondo se hornea una vez por sala.
   Diálogos ficticios: ninguna línea es una cita literal. Las fuentes están en docs/04. */
(() => {
  "use strict";
  const S=24, W=23, H=13, BW=W*S, BH=H*S, TAU=Math.PI*2;
  const ink='#0a0814', cream='#fff1bc', gold='#ffd772', brass='#e4973d', shade='#14132e55';
  let c, seed=1, motion=[], room;

  // ---------------------------------------------------------------- primitives
  const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296*n)|0;
  const choose=a=>a[rnd(a.length)];
  const live=f=>motion.push(f);
  const sin=Math.sin, cos=Math.cos, abs=Math.abs, round=Math.round, floor=Math.floor;
  function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(floor(x),floor(y),floor(w),floor(h));}
  function frame(x,y,w,h,a,b,r=1){box(x,y,w,h,a);box(x+r,y+r,w-r*2,h-r*2,b);}
  function oval(x,y,w,h,color){
    x=round(x);y=round(y);w=round(w);h=round(h);
    for(let i=-h;i<=h;i++){
      const n=round(w*Math.sqrt(1-i*i/((h+.25)*(h+.25))));
      box(x-n,y+i,n*2+1,1,color);
    }
  }
  function ring(x,y,w,h,color,d=1){
    const n=Math.max(16,round((w+h)*3.4));
    for(let i=0;i<n;i++)box(round(x+cos(i*TAU/n)*w),round(y+sin(i*TAU/n)*h),d,d,color);
  }
  function line(x1,y1,x2,y2,color,d=1){
    const n=Math.max(abs(x2-x1),abs(y2-y1),1);
    for(let i=0;i<=n;i++)box(round(x1+(x2-x1)*i/n),round(y1+(y2-y1)*i/n),d,d,color);
  }
  function diamond(x,y,w,h,color){
    for(let i=-h;i<=h;i++){const n=round(w*(1-abs(i/h)));box(x-n,y+i,2*n+1,1,color);}
  }
  // A cubic bend as a list of whole pixels: cables, vines and silk all use it.
  function bend(x1,y1,x2,y2,sag=20,wave=0){
    const pts=[],n=Math.max(8,round(abs(x2-x1)+abs(y2-y1)));
    for(let i=0;i<=n;i++){
      const k=i/n,m=1-k;
      const x=m*m*m*x1+3*m*m*k*(x1+wave)+3*m*k*k*(x2-wave)+k*k*k*x2;
      const y=m*m*m*y1+3*m*m*k*(y1+sag)+3*m*k*k*(y2+sag)+k*k*k*y2;
      pts.push([round(x),round(y)]);
    }
    return pts;
  }
  const trace=(pts,color,d=1,dy=0)=>pts.forEach(([x,y])=>box(x-(d>>1),y-(d>>1)+dy,d,d,color));
  // Light sprites are stepped rather than smooth, so they sit with the pixel art.

  // ------------------------------------------------------------ floor patterns
  const F={
    slabs([a,b,d,e]){
      box(0,0,BW,BH,a);
      for(let y=0;y<BH;y+=12){
        let x=-rnd(16);
        while(x<BW){
          const w=14+rnd(4)*4,col=choose([b,b,b,d]);
          box(x,y,w-1,11,col);box(x,y,w-1,1,e);box(x,y+10,w-1,1,a+'66');
          if(!rnd(3))box(x+3+rnd(6),y+3+rnd(4),2+rnd(4),1,e);
          if(!rnd(5)){const u=x+4+rnd(6);line(u,y+3,u+3,y+8,a);}
          x+=w;
        }
      }
    },
    checker([a,b,d,e],s=S){
      for(let y=0;y<BH;y+=s)for(let x=0;x<BW;x+=s){
        const k=(x+y)/s%2,p=k?b:a,q=k?e:d;
        box(x,y,s,s,p);box(x,y,s-1,1,q);box(x,y,1,s-1,q);
        const u=x+3+rnd(s/2),v=y+3+rnd(s/3);
        line(u,v,u+rnd(s/2-3),v+rnd(s/2-3),q);
        if(!rnd(3))box(x+rnd(s-3),y+rnd(s-3),2,1,q);
      }
    },
  };

  // ------------------------------------------------------------- room envelope
  const open=(r,x,y)=>x>=0&&x<W&&y>=r.top[x]&&y<=r.bot[x];
  const face=(r,x,y)=>x>=0&&x<W&&y<r.top[x]&&y>=r.top[x]-3&&r.top[x]<=r.bot[x];
  // skin: [void, void light, trim dark, trim, trim light]
  function envelope(r,wall){
    const [v0,v1,t0,t1,t2]=r.skin;
    for(let x=0;x<W;x++){
      if(r.top[x]>r.bot[x])continue;
      const px=x*S,py=(r.top[x]-3)*S;
      c.save();c.beginPath();c.rect(px,py,S,72);c.clip();
      wall(px,py,x);
      box(px,py,S,3,t0);box(px,py+3,S,3,t1);box(px,py+3,S,1,t2);box(px,py+6,S,3,shade);
      box(px,py+65,S,7,t0);box(px,py+65,S,5,t1);box(px,py+65,S,1,t2);
      c.restore();
      box(px,py+72,S,5,'#0c0a2455');box(px,py+77,S,4,'#0c0a2430');
    }
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      if(open(r,x,y)||face(r,x,y))continue;
      const px=x*S,py=y*S,lit=(i,j)=>open(r,i,j)||face(r,i,j);
      box(px,py,S,S,v0);
      for(let j=0;j<3;j++)for(let i=0;i<2;i++)if(!rnd(3))box(px+i*12+(j%2)*4,py+j*8,9,1,v1);
      const e=lit(x+1,y),w=lit(x-1,y),n=lit(x,y-1),s=lit(x,y+1);
      if(e){box(px+17,py,7,S,t0);box(px+18,py,4,S,t1);box(px+18,py,1,S,t2);box(px+S,py,4,S,open(r,x+1,y)?'#0c0a2444':'#0c0a2422');}
      if(w){box(px,py,7,S,t0);box(px+2,py,4,S,t1);box(px+2,py,1,S,t2);}
      if(n){box(px,py,S,8,t0);box(px,py+1,S,5,t1);box(px,py+1,S,1,t2);}
      if(s){box(px,py+16,S,8,t0);box(px,py+17,S,5,t1);box(px,py+17,S,1,t2);}
      for(const [dx,dy] of [[1,1],[-1,1],[1,-1],[-1,-1]])if(lit(x+dx,y+dy)&&!lit(x+dx,y)&&!lit(x,y+dy)){
        const u=px+(dx>0?17:0),v=py+(dy>0?17:0);
        frame(u,v,7,7,t0,t1);box(u+2,v+2,2,2,t2);
      }
    }
  }
  function doorway(r){
    const [,,t0,t1,t2]=r.skin,x=11*S,y=11*S;
    box(x-4,y,S+8,48,t0);
    for(let i=0;i<5;i++){box(x,y+i*7,S,7,t1);box(x,y+i*7,S,2,t2);box(x,y+i*7+6,S,1,t0);}
    for(let i=0;i<48;i+=2)box(x,y+i,S,2,i<18?'#ffffff00':'#0c0a24'+['22','33','44','55','66','77','88','99','aa','bb','cc','dd','ee','ff','ff'][(i-18)/2|0]);
    for(const u of [x-10,x+S]){
      frame(u,y-7,10,21,ink,t1);box(u+1,y-6,8,3,t2);box(u+2,y,2,12,t2);box(u+7,y-3,2,16,t0);
      frame(u-1,y-9,12,4,ink,t2);
    }
    // Mat inside the door frame, one tile in the wall.
    frame(x+3,y+2,18,12,ink,r.mat[0]);box(x+5,y+4,14,1,r.mat[1]);box(x+5,y+11,14,1,r.mat[1]);
    live(t=>{
      const k=floor(t*3)%4;
      for(let i=0;i<3;i++)for(let j=0;j<4;j++){
        box(x+8+j,y+13+i*5+j,1,2,k===i?'#fffbe0':r.mat[1]);box(x+15-j,y+13+i*5+j,1,2,k===i?'#fffbe0':r.mat[1]);
      }
    });
  }

  // ------------------------------------------------------------ shared objects
  const woods={
    oak:['#0a0814','#7b4638','#a8643f','#cf8b4e','#f2bd72'],
    dark:['#0a0814','#4d3042','#71434a','#97604f','#c98d62'],
    steel:['#20263c','#3a455f','#586a84','#8197a8','#c3dcd8'],
    brass:['#51303b','#8b4b39','#c37b3b','#efb04d','#ffe48f'],
  };
  function shadow(x,y,w){box(x-1,y-2,w+4,4,shade);box(x+2,y+2,w,1,shade);}
  // Table: x,y is the left foot line, h is the depth of the top surface.
  function table(x,y,w,h,m=woods.oak,solid=0){
    const [a,b,d,e,f]=m,top=y-13-h;
    shadow(x,y,w);
    if(solid){
      frame(x+1,top+h,w-2,13,a,b);
      for(let u=x+4;u<x+w-10;u+=14){const q=Math.min(12,x+w-4-u);frame(u,top+h+4,q,7,a,d);box(u+1,top+h+5,q-2,1,e);}
    }else{
      box(x+3,top+h,w-6,5,a);
      for(const u of [x+2,x+w-7]){frame(u,top+h,5,13,a,b);box(u+1,top+h,1,12,e);}
    }
    box(x,top,w,h+3,a);box(x+1,top+1,w-2,h-1,d);box(x+1,top+1,w-2,1,f);box(x+1,top+h,w-2,2,e);
    for(let i=0;i<w/9;i++)box(x+3+rnd(w-14),top+3+rnd(Math.max(1,h-4)),4+rnd(7),1,b);
    return top;
  }
  function books(x,y,w,pal=['#bd3f4a','#3e7f8e','#e2a14a','#6b5b9c','#ead9a8','#4c9061']){
    for(let u=x;u<x+w-2;){
      const q=2+rnd(3),h=8+rnd(4),col=choose(pal);
      if(!rnd(9)){u+=4;continue;}
      box(u,y-h,q,h,ink);box(u,y-h+1,q-(q>2?1:0),h-1,col);box(u,y-h+2,1,h-3,'#ffffff44');
      if(q>2)box(u,y-h+3,q-1,1,gold);
      u+=q;
    }
  }
  function jar(x,y,col){
    frame(x-3,y-8,7,8,ink,col);box(x-2,y-8,5,2,'#d8f3e8');box(x-1,y-5,1,3,'#ffffffaa');box(x-2,y-10,5,2,'#8a5641');
  }
  function candle(x,y,h=6){box(x-1,y-h,3,h,'#d8b98a');box(x-1,y-h,1,h,'#fff3cf');flame(x,y-h);}
  function flame(x,y,col='#ff7a35'){
    const p=rnd(60);
    live(t=>{
      const k=sin(t*7+p)*.5+sin(t*11.3+p)*.5,u=x+round(k*.8);
      box(x-2,y-5,5,5,ink);box(u-1,y-8,3,4,ink);box(x-1,y-4,3,4,col);box(u,y-7,1,3,col);box(x,y-3,1,3,'#fff');
    });
  }
  function openBook(x,y,m=1){
    box(x-9,y-5,19,8,ink);box(x-8,y-6,8,8,'#f6e2ad');box(x+1,y-6,8,8,cream);
    box(x-8,y-6,8,1,'#fffbe0');box(x+1,y-6,8,1,'#fffbe0');box(x,y-5,1,7,'#a87a5c');
    if(m)for(let i=0;i<3;i++){box(x-7,y-4+i*2,5+(i%2),1,'#9d6b6b');box(x+2,y-4+i*2,6-(i%2),1,'#9d6b6b');}
  }
  // Arched opening; `tip` 0 is round, 1 is pointed, 2 is a horseshoe.
  function archRows(x,y,w,h,tip,draw){
    const r=w/2,cap=tip===1?round(w*.8):round(r);
    for(let j=0;j<h;j++){
      let n=r;
      if(j<cap)n=tip===1?r*Math.sqrt(1-Math.pow(1-(j+1)/cap,1.7)):Math.sqrt(Math.max(0,r*r-(r-j-1)*(r-j-1)));
      if(tip===2&&j>=cap)n=r-Math.min(3,(j-cap)/2);
      n=round(n);draw(x-n,y+j,2*n,j);
    }
  }
  function arch(x,y,w,h,tip,edge,edgeLight,draw){
    archRows(x,y-3,w+6,h+4,tip,(u,v,q)=>{box(u,v,q,1,ink);box(u+1,v,q-2,1,edge);box(u+1,v,1,1,edgeLight);});
    archRows(x,y,w,h,tip,(u,v,q,j)=>{box(u,v,q,1,ink);draw(u+1,v,q-2,j);});
    box(x-w/2-4,y+h,w+8,4,ink);box(x-w/2-3,y+h,w+6,2,edgeLight);
  }
  // Every readable object breathes the same light, with a folded page above it.
  function readable(x,y,lift=16){
    const p=x*.03+y*.05;
    live(t=>{
      const bob=round(sin(t*2.6+p)*1.5),v=y-lift+bob;
      box(x-7,v-5,15,11,ink);box(x-6,v-4,6,9,'#fffbe0');box(x+1,v-4,6,9,'#ffe7a0');box(x,v-3,1,8,'#c98658');
      for(let i=0;i<3;i++){box(x-5,v-2+i*2,4-(i&1),1,'#b9685a');box(x+2,v-2+i*2,3+(i&1),1,'#b9685a');}
      box(x-1,v+6,3,1,ink);box(x,v+7,1,1,ink);
      for(let i=0;i<3;i++){
        const f=(t*.7+i/3+p)%1,u=x+round(cos(i*2.4+p)*11),n=y+8-round(f*20);
        const s=f<.25||f>.8?0:f>.4&&f<.6?2:1;
        box(u-s,n,2*s+1,1,'#fff8cf');box(u,n-s,1,2*s+1,'#fff8cf');
      }
    });
  }
  function dust(n,col,x0=30,y0=76,x1=522,y1=262,up=5){
    const pts=Array.from({length:n},()=>[x0+rnd(x1-x0),rnd(y1-y0),rnd(60),2+rnd(up)]);
    live(t=>{for(const [x,y,p,v] of pts){
      const n=y1-((y+t*v)%(y1-y0)),k=sin(t+p);
      if(k>-.5)box(x+k*5,n,1,1,col);
    }});
  }

  // Penumbra de borde duro: el mismo suelo pintado dos veces, en sombra y a la luz.
  function rows(list){c.beginPath();for(const [x,y,w,h] of list)c.rect(floor(x),floor(y),floor(w),floor(h));c.clip();}
  function pools(paint,dark,lit,list){
    const s=seed;paint(dark);
    for(const [x,y,w,h] of list){seed=s;c.save();const r=[];for(let j=-h;j<h;j+=2){const n=round(w*Math.sqrt(1-j*j/(h*h))/2)*2;r.push([x-n,y+j,2*n,2]);}rows(r);paint(lit);c.restore();}
  }
  function steam(x,y,n=4){
    const p=rnd(9);
    live(t=>{for(let i=0;i<n;i++){const f=(t*.35+i/n+p*.1)%1;if(f<.85)oval(x+sin(f*5+i)*4,y-f*24,f<.5?1:2,1,f<.5?'#dfdfdf':'#ae8dae');}});
  }
  function presence(x,y,col){
    live(t=>{for(let i=0;i<4;i++){const a=t*.8+i*TAU/4,u=x+round(cos(a)*21),v=y+round(sin(a)*8);box(u,v,2,2,sin(a)>0?'#dfdfdf':col);}});
  }
  // Farolillo de papel, colgado de (x,y).
  function farolillo(x,y,col='#d8433f',hi='#ff9a62'){
    const p=rnd(30);
    line(x,y,x,y+5,ink);frame(x-4,y+5,9,3,ink,brass);
    oval(x,y+14,8,7,ink);oval(x,y+14,7,6,col);
    for(const u of [-4,0,4])box(x+u,y+9,1,11,hi);box(x-3,y+11,2,4,'#ffe0a0');
    frame(x-4,y+20,9,3,ink,brass);for(const u of [-2,0,2])box(x+u,y+23,1,4,hi);
    live(t=>{const k=sin(t*2.1+p)>0;box(x-2,y+11,5,k?6:4,'#e7ff6c');box(x-1,y+12,3,k?3:2,'#fff');});
  }
  // Silla baja de enea, la del cante.
  function silla(x,y){
    const [a,b,d,e,f]=woods.oak;shadow(x-9,y,18);
    for(const u of [-9,6]){frame(x+u,y-33,4,32,a,d);box(x+u+1,y-32,1,30,f);}
    for(const v of [31,25,19])frame(x-6,y-v,13,3,a,e);
    frame(x-9,y-14,19,8,a,'#d9ad58');for(let i=0;i<8;i++)box(x-7+i*2,y-13+(i%2)*2,1,4,'#f6d788');box(x-8,y-13,17,1,'#ffe9a8');
    for(const u of [-9,6])frame(x+u,y-7,4,8,a,b);
  }
  function lily(x,y,h){
    line(x,y,x+1,y-h,'#2a746c');box(x-2,y-h/2,2,3,'#3bae7c');box(x+2,y-h/3,2,3,'#3bae7c');
    box(x-2,y-h-3,7,2,'#e9ded2');box(x-3,y-h-5,3,2,'#fffaf0');box(x+3,y-h-5,3,2,'#fffaf0');box(x,y-h-5,3,4,'#fffaf0');box(x+1,y-h-4,1,2,'#f0b33f');
  }
  // Hueso con luz arriba y sombra abajo, a lo largo de una curva.
  function bone(pts,d=4){trace(pts,'#0a0814',d+2);trace(pts,'#8d6c53',d);trace(pts,'#a68d74',d-1,-1);trace(pts,'#dfdfdf',1,-1);}

  // Las cuatro vidrieras: la figura pierde la cara, el cuerpo y al final el vidrio.
  function via(x,y,w,h,k){
    const glass=['#9d3253','#cf5343','#2a749d','#c78d3b','#85328d'],dull=['#5c3232','#534b64','#322a4b','#534b64','#5c3232'];
    arch(x,y,w,h,1,'#8d6c53','#dfdfdf',(u,v,q,j)=>{
      for(let i=0;i<q;i++){
        const a=u+i-x,m=floor((a+j+80)/7)+floor((a-j+200)/7)*2,lead=(a+j+80)%7===0||(a-j+200)%7===0;
        const gone=k===3||k===2&&(m*7)%10<5||k===1&&(m*7)%10<2;
        box(u+i,v,1,1,lead?(gone&&k>1?'#322a4b':'#0a0814'):gone?'#010101':(k>1?dull:glass)[m%5]);
      }
    });
    const y0=y+19;
    if(k<3){
      if(k===2)ring(x,y0,8,8,'#c78d3b');
      else{oval(x,y0,9,9,'#0a0814');oval(x,y0,8,8,k?'#c7743b':'#ffd05e');oval(x,y0,6,6,k?'#8d4b32':'#ffeaa0');}
      const veil=k?'#322a4b':'#5c3232',robe=k?'#5c3232':'#8d4b32';
      for(let j=0;j<26;j++){
        const n=round(5+j*.27+(j>18?1:0)),v=y0+5+j;if(v>y+h-2)break;
        if(k===2){box(x-n,v,1,1,'#c78d3b');box(x+n,v,1,1,'#c78d3b');}
        else{box(x-n,v,2*n+1,1,'#0a0814');box(x-n+1,v,2*n-1,1,robe);box(x-n+1,v,2,1,'#c7743b');if(j>3)box(x-2,v,5,1,'#efe2c6');}
      }
      if(k===2)for(let a=0;a<14;a++)box(x+cos(Math.PI+a*Math.PI/13)*5,y0+1+sin(Math.PI+a*Math.PI/13)*6,1,1,'#c78d3b');
      else{
        oval(x,y0,5,6,'#0a0814');oval(x,y0,4,5,veil);
        oval(x,y0+1,3,4,k?'#010101':'#d7a674');
        if(!k){box(x-2,y0+1,2,1,'#6d3b33');box(x+1,y0+1,2,1,'#6d3b33');box(x,y0+4,1,1,'#b0453d');}
        box(x-3,y0+13,7,3,k?'#9a7f6a':'#d7a674');box(x,y0+10,1,4,k?'#9a7f6a':'#d7a674');
      }
    }
  }

  // -------------------------------------------------------------------- rooms
  const full={top:'93333333333333333333339',bot:'0aaaaaaaaaaaaaaaaaaaaa0'};
  const plans=[

  { // Convento de cera: muros de carne bajo la cal, costillas por nervios, un sol negro por rosetón.
    ...full, skin:['#010101','#1a093b','#0a0814','#5c3232','#a68d74'],mat:['#9d3253','#e7be8d'],
    leader:[11,4],
    notes:[[4,3,'Cuatro vidrieras. La figura pierde la cara, luego el cuerpo, luego el vidrio. Es la vía negativa: acercarse a Dios quitando lo que creías saber.'],
      [6,7,'Una sábana atada por las puntas. Así movían a Teresa cuando no soportaba que la tocaran. Ahora sostiene a Lucía, que respira.'],
      [16,7,'Sepultura abierta. Teresa cuenta que la suya esperó día y medio. En la tierra han salido azucenas y alguien ha dejado una cuchara.']],
    block:[[1,3,4,1],[7,3,9,1],[18,3,4,1],[3,6,4,2],[16,6,5,2],[2,10,2,1],[19,10,2,1],[8,4],[14,4]],
    paint(){
      pools(F.slabs,['#1a093b','#322a4b','#322a4b','#534b64'],['#322a4b','#5c3232','#5c3232','#8d6c53'],[[276,112,150,54],[122,170,84,48],[428,170,86,46],[70,244,52,36],[492,238,52,42]]);
      // Losas levantadas: debajo no hay tierra, hay tejido.
      for(const [x,y,w,h] of [[186,150,30,19],[204,214,38,20],[336,226,40,19],[34,206,26,17],[352,132,22,12],[496,206,26,18],[132,222,24,13]]){
        frame(x,y,w,h,'#0a0814','#9d3253');
        for(let j=2;j<h-1;j++)for(let i=1;i<w-1;i++){const n=sin((j+3*sin(i*.2+x))*1.5);if(n>.3)box(x+i,y+j,1,1,'#cf5343');else if(n<-.75)box(x+i,y+j,1,1,'#5c3232');}
        box(x+1,y+1,w-2,2,'#0a0814');box(x,y+h,w,1,'#ae8dae');
        for(let i=0;i<4;i++)box(x-4+rnd(w+6),y+h+1+rnd(4),3+rnd(3),2,'#746c85');
      }
      // Alfombra: entera en la puerta, hilos sueltos al llegar al altar.
      for(let y=263;y>120;y--)for(let k=0;k<52;k++){
        const x=250+k,f=(264-y)/144,edge=k<3||k>48,trim=k===5||k===46;
        if(f>.35&&((k*37)%17)/17<=(f-.35)*1.35)continue;
        const m=abs((y%28)-14)+abs(k-26);
        box(x,y,1,1,edge?'#1a093b':trim?'#c78d3b':m===11||m===10?'#c78d3b':m<4?'#e7be8d':'#9d3253');
      }
      // Los hilos se van por el suelo como venas, hacia la cama y hacia la fosa.
      for(const [a,b,d,e,s,q] of [[252,190,172,184,18,-8],[250,176,176,158,-14,-20],[300,190,388,178,20,10],[301,170,392,158,-12,22],[254,150,200,122,-14,-6],[298,150,352,122,-14,6],[251,214,88,238,24,-40],[301,214,462,232,22,40]]){
        const p=bend(a,b,d,e,s,q);trace(p,'#1a093b',2,1);trace(p,'#9d3253');
        p.forEach(([x,y],i)=>{if(i%23===12)trace(bend(x,y,x+(d<a?-13:13),y+(i%2?11:-9),4,0),'#9d3253');});
      }
      // Grada.
      box(188,117,176,8,'#120a1a66');frame(190,72,172,48,ink,'#746c85');box(191,112,170,3,'#ae8dae');box(191,115,170,4,'#322a4b');
      for(let x=192;x<360;x+=24){box(x,73,1,39,'#534b64');box(x,115,1,4,ink);}
      box(191,96,170,1,'#534b64');
      envelope(room,(px,py)=>{
        for(let j=0;j<72;j++)for(let i=0;i<S;i++){
          const x=px+i,y=py+j,d=sin(x*.083+1.4*sin(y*.11))+sin(y*.15+x*.047+2)+.5*sin(x*.31+y*.2)-.35;
          if(d>.1)box(x,y,1,1,d<.28?'#dfdfdf':(y+floor(x/40)*7)%18===0?'#746c85':'#ae8dae');
          else if(d>-.08)box(x,y,1,1,'#0a0814');
          else{const m=sin((y+7*sin(x*.028)+2*sin(x*.11))*.85);box(x,y,1,1,m>.93?'#cf5343':m>-.55?'#9d3253':'#5c3232');}
        }
      });
      for(const [a,b,d,e] of [[28,58,130,10],[430,64,522,16],[200,6,250,66],[352,8,304,66],[150,66,196,30],[356,60,410,22]]){const p=bend(a,b,d,e,10,18);trace(p,'#0a0814',2);trace(p,'#85328d');}
      [72,144,408,480].forEach((x,i)=>via(x,13,32,46,i));
      // Costillas abrazando el rosetón.
      for(const s of [-1,1])for(const [r,h,y] of [[41,41,40],[53,50,46],[65,59,53]]){
        const p=[];for(let i=0;i<=60;i++){const a=-Math.PI/2+i/60*2.2;p.push([round(276+s*cos(a)*r+s*4),round(y+sin(a)*h)]);}
        bone(p.filter(q=>q[1]<69&&q[1]>1),4);
      }
      // Columnas de vértebras.
      for(const x of [36,108,188,364,444,516]){
        box(x-5,4,11,66,'#0a081488');
        for(let y=7;y<64;y+=8){
          frame(x-8,y+1,17,4,'#0a0814','#8d6c53');box(x-7,y+1,15,1,'#bebeb6');
          frame(x-4,y,9,8,'#0a0814','#a68d74');box(x-3,y+1,2,6,'#dfdfdf');box(x+2,y+1,1,6,'#8d4b32');
        }
        frame(x-9,3,19,6,'#0a0814','#a68d74');box(x-8,4,17,1,'#dfdfdf');frame(x-9,62,19,8,'#0a0814','#8d6c53');box(x-8,63,17,1,'#bebeb6');
      }
      // El rosetón: un sol negro con el vidrio a medio caer.
      oval(276,35,31,30,'#0a0814');oval(276,35,30,29,'#a68d74');oval(276,35,27,26,'#0a0814');
      const glass=['#cf5343','#c78d3b','#85328d','#e7ff6c','#2a749d'];
      for(let r=26;r>13;r--)for(let i=0;i<190;i++){
        const a=i*TAU/190,q=floor(i/190*16),j=r>19?1:0;
        box(276+cos(a)*r,35+sin(a)*r*.97,1,1,r===19||r===20?'#0a0814':(q*5+j*3)%11<3?'#010101':glass[(q+j*2)%5]);
      }
      for(let i=0;i<16;i++)line(276+cos(i*TAU/16)*13,35+sin(i*TAU/16)*13,276+cos(i*TAU/16)*26,35+sin(i*TAU/16)*25,'#0a0814');
      oval(276,35,15,15,'#ffd97b');oval(276,35,14,14,'#fff4cc');oval(276,35,12,12,'#010101');
      live(t=>{
        const k=Math.pow(abs(sin(t*1.25)),6)+.6*Math.pow(abs(sin(t*1.25+.5)),10);
        
        for(let i=0;i<24;i++){const a=i*TAU/24+.05*sin(t+i),r=14+(i%3)+2*k+sin(t*2+i*2);box(276+cos(a)*r,35+sin(a)*r,2,2,i%2?'#fff4cc':'#ffc45e');}
        // La luz cae a trocitos, como el vidrio.
        for(let i=0;i<6;i++){const f=(t*.16+i/6)%1;box(262+i*6+sin(t+i)*2,50+f*62,1+i%2,2,f<.8?'#ffd97b':'#a4683d');}
      });
      // Altar de cera: ya no se sabe dónde acaba la vela y empieza la mesa.
      shadow(214,99,124);frame(216,80,120,19,ink,'#cbb19a');box(217,81,118,4,'#fff0d2');
      for(let i=0;i<30;i++){const x=217+i*4,h=4+rnd(10);box(x,84,3,h,'#f3dfbd');box(x,84,1,h,'#fffbe8');box(x+1,84+h,2,2,'#dcbd95');}
      for(const [x,y,w,h] of [[221,104,14,5],[331,104,16,5],[212,110,8,3],[343,111,7,3],[236,101,12,3],[316,101,13,3]]){oval(x,y+1,w,h,'#0a0814');oval(x,y,w,h,'#dcbd95');oval(x-2,y-1,w-3,h-2,'#fff0d2');}
      [[222,17],[230,10],[237,22],[245,8],[252,13],[260,6],[292,6],[300,13],[307,8],[314,21],[322,11],[330,16]].forEach(([x,h],i)=>{
        const y=82-(i%2)*2;frame(x-3,y-h,7,h+1,'#0a0814','#efd9b4');box(x-2,y-h,2,h,'#fffbe8');box(x-3,y-h+3+rnd(3),2,4,'#fffbe8');box(x+2,y-3,3,3,'#dcbd95');flame(x,y-h);
      });

      // Botica: tarros e informes que no se ponen de acuerdo.
      const y=table(28,95,60,9,woods.dark,1);
      jar(35,y+6,'#8f6a3c');jar(44,y+5,'#6f8f78');jar(53,y+7,'#9b3e4a');
      for(const [u,v] of [[60,2],[66,4],[72,1]]){frame(u,y+v,11,8,'#0a0814','#f0dfba');box(u+2,y+v+2,7,1,'#9c5a58');box(u+2,y+v+4,5,1,'#9c5a58');}
      // Reclinatorio.
      shadow(97,95,22);frame(98,74,20,20,ink,woods.oak[1]);box(99,75,18,3,woods.oak[4]);frame(96,88,24,7,ink,'#9d3253');box(97,89,22,2,'#d2595a');openBook(108,74);
      // Exvotos: manos, corazones, ojos y piernas de cera colgados de una barra.
      frame(434,66,92,4,ink,brass);box(435,67,90,1,'#ffe092');for(const x of [433,524]){frame(x,64,5,31,ink,woods.oak[1]);box(x+1,65,1,28,woods.oak[3]);}
      const wax='#f3dfbd',waxL='#fffbe8',waxD='#c9a27e';
      [446,459,472,485,498,511].forEach((x,i)=>{
        const o=[2,6,1,5,3,6][i],v=70+o;box(x,69,1,o+1,'#8b6a58');
        if(i%3===0){box(x-3,v,7,8,'#0a0814');box(x-2,v,5,7,wax);for(let k=0;k<4;k++)box(x-3+k*2,v+7,1,5+(k===1||k===2?2:0),k%2?wax:waxL);box(x-5,v+3,2,4,wax);box(x-2,v,1,6,waxL);}
        else if(i%3===1){oval(x-2,v+4,3,3,'#0a0814');oval(x+2,v+4,3,3,'#0a0814');for(let k=0;k<8;k++)box(x-4+k*.6,v+4+k,9-k*1.2,1,'#d2595a');oval(x-2,v+4,2,2,'#e98478');oval(x+2,v+4,2,2,'#d2595a');box(x-3,v+3,1,2,'#ffd0b8');line(x-5,v+9,x+5,v+2,'#ffe092');}
        else if(i===2){oval(x,v+6,6,4,'#0a0814');oval(x,v+6,5,3,waxL);oval(x,v+6,2,2,'#5a3c70');box(x,v+5,1,1,'#fff');for(let k=-2;k<3;k++)box(x+k*2,v+1,1,2,waxD);}
        else{box(x-2,v,5,15,'#0a0814');box(x-1,v,3,14,wax);box(x-1,v,1,14,waxL);box(x-1,v+12,7,4,'#0a0814');box(x-1,v+12,6,3,wax);}
      });

      // La cama. La sábana cuelga de las cuatro puntas y Lucía pesa en medio.
      const post=(x,yb,h)=>{shadow(x-3,yb,7);frame(x-3,yb-h,7,h,ink,woods.oak[2]);box(x-2,yb-h+1,2,h-2,woods.oak[4]);oval(x,yb-h-1,4,4,ink);oval(x,yb-h-1,3,3,woods.oak[3]);box(x-1,yb-h-3,1,1,'#ffe9b0');};
      box(72,190,102,5,shade);post(74,162,44);post(170,162,44);
      frame(76,166,92,24,ink,woods.oak[1]);box(77,167,90,3,woods.oak[3]);for(let i=0;i<8;i++)box(80+i*11,172,8,14,i%2?'#5b3038':'#6a3a3c');
      for(let i=0;i<=94;i++){
        const s=sin(Math.PI*i/94),a=round(143+s*9),b=round(177+s*6),x=75+i,f=sin(i*.5)*.5+s;
        box(x,a-1,1,b-a+6,'#0a0814');
        box(x,a,1,b-a,f>1.05?'#ae8dae':f>.55?'#bebeb6':'#dfdfdf');box(x,a,1,1,'#fffbe8');
        if((i*5)%9<3&&s<.8)box(x,a+3+rnd(8),1,8+rnd(9),'#ae8dae');
        box(x,b,1,4,i%7<2?'#746c85':'#ae8dae');
      }
      for(const [x1,y1,x2,y2] of [[74,121,76,145],[170,121,168,145],[72,151,77,178],[172,151,167,178]]){line(x1,y1,x2,y2,'#0a0814',3);line(x1,y1,x2,y2,'#d9b070');oval(x2,y2,3,2,'#0a0814');oval(x2,y2,2,1,'#fffbe8');}
      for(const x of [72,172])post(x,197,46);
      // Lucía, dormida.
      oval(95,161,12,8,'#746c85');oval(95,160,11,7,'#fff6e4');
      oval(97,160,7,6,'#0a0814');oval(97,160,6,5,'#fffbe8');oval(98,160,4,4,'#a68d74');box(96,160,2,1,'#0a0814');box(100,160,2,1,'#0a0814');box(98,163,2,1,'#c07066');
      for(let i=0;i<54;i++){const n=round((6+2*sin(i*.12+1.2)+(i>46?3:0))*Math.min(1,(54-i)/5));box(106+i,164-n,1,2*n-1,i>46?'#dfdfdf':'#bebeb6');box(106+i,164-n,1,2,'#fffbe8');if((i+3)%13<2)box(106+i,165-n,1,2*n-3,'#ae8dae');box(106+i,163+n,1,1,'#746c85');}
      box(116,161,9,4,'#0a0814');box(116,160,8,4,'#a68d74');box(118,161,6,1,'#c79c7c');
      live(t=>{const k=sin(t*1.1);if(k>.2){box(108,155,16,1,'#fffbe8');box(108,156,16,1,'#bebeb6');}});

      // La fosa: dentro no hay tierra, hay cielo.
      frame(386,142,86,52,'#0a0814','#746c85');box(387,143,84,2,'#ae8dae');box(387,190,84,3,'#322a4b');for(let i=0;i<5;i++)box(389+i*17,143,1,6,'#322a4b');
      frame(393,149,72,40,'#0a0814','#5c3232');
      for(let i=0;i<120;i++)box(394+rnd(68),150+rnd(12),2+rnd(2),1,choose(['#8d4b32','#1a093b','#8d6c53']));
      for(let i=0;i<7;i++)trace(bend(398+i*10,150,401+i*9,163+rnd(4),4,3),'#a68d74');
      box(394,163,70,25,'#010101');box(394,163,70,3,'#1a093b');c.save();c.beginPath();c.rect(394,166,70,22);c.clip();oval(429,184,33,15,'#1a093b');oval(429,186,26,11,'#114b74');oval(429,188,17,7,'#2a749d');c.restore();
      const stars=Array.from({length:26},()=>[397+rnd(64),167+rnd(19),rnd(40)]);
      live(t=>{for(const [x,v,p] of stars){const k=sin(t*1.6+p);if(k>-.4)box(x,v,1,1,k>.5?'#fffbe0':'#53cfe7');if(k>.93){box(x-1,v,3,1,'#fff');box(x,v-1,1,3,'#fff');}}});
      // Losa apartada, montón de tierra, azucenas y la cuchara.
      box(474,192,34,5,shade);for(let j=0;j<44;j++){const o=round(j*.12);box(474+o,148+j,28,1,j<2?'#dfdfdf':'#746c85');box(474+o,148+j,1,1,'#dfdfdf');box(501+o,148+j,2,1,'#322a4b');}
      box(479,192,30,4,'#322a4b');
      box(490,156,3,20,'#534b64');box(484,161,15,3,'#534b64');box(490,156,1,20,'#ae8dae');for(let i=0;i<3;i++)box(485+i,180+i*3,15-i*3,1,'#534b64');
      for(let i=0;i<70;i++){const u=rnd(26),h=round(9*sin(u/26*Math.PI));box(376+u,143-rnd(h+1),4,2,choose(['#5c3232','#8d4b32','#8d6c53','#1a093b']));}
      lily(381,142,16);lily(388,139,21);lily(396,142,13);lily(466,194,14);lily(472,196,19);
      box(442,190,9,1,'#fff6df');oval(453,190,2,1,'#fff6df');
      candle(390,196,9);candle(462,146,8);

      // Caldo al fuego.
      shadow(50,261,40);frame(56,251,28,9,ink,'#5c3232');for(let i=0;i<5;i++)box(58+i*5,256-(i%2)*3,5,3,i%2?'#a65b3b':'#6f3d37');
      flame(64,254);flame(75,254);
      oval(70,239,14,10,ink);oval(70,239,13,9,'#534b64');box(59,235,3,8,'#ae8dae');oval(70,232,13,4,ink);oval(70,232,11,3,'#e0a84e');box(64,231,5,1,'#fff0b8');line(80,232,87,219,'#d9ad58',2);steam(70,228,5);
      // El rincón del cante.
      silla(490,261);
      frame(466,248,14,12,ink,'#b5683c');oval(473,246,9,8,ink);oval(473,246,8,7,'#d58a4a');oval(473,235,7,6,ink);oval(473,235,6,5,'#d58a4a');oval(473,240,2,2,ink);oval(471,233,2,1,'#ffcf86');line(474,232,482,206,ink,4);line(475,231,482,207,'#7b4638',2);frame(479,199,7,9,ink,'#5b3038');box(470,249,7,2,ink);line(472,248,480,212,'#ffe9b0');
      line(507,214,515,206,ink,2);line(515,206,515,262,ink,3);box(515,207,1,54,brass);farolillo(507,214);
      for(const [x,u] of [[108,119],[444,433]]){line(x,16,u,13,ink,2);farolillo(u,13,'#b8433f');}
      for(const x of [204,348]){
        for(const [u,h] of [[-6,14],[0,22],[6,9]]){frame(x+u-2,117-h,5,h,'#0a0814','#efd9b4');box(x+u-1,117-h,1,h,'#fffbe8');flame(x+u,117-h);}
        oval(x,117,12,3,'#dcbd95');oval(x-2,116,9,2,'#fff0d2');
      }
      // Hilos del hongo y vidrios caídos bajo las últimas ventanas.
      for(const [a,b,d,e] of [[24,140,66,120],[528,130,506,150],[24,250,48,226],[340,262,398,240]])trace(bend(a,b,d,e,9,9),'#3bae7c');
      for(let i=0;i<17;i++){const x=392+rnd(96),v=100+rnd(26);diamond(x,v,2,2,choose(['#9d3253','#c78d3b','#2a749d','#cf5343']));box(x,v-1,1,1,'#fff');}
      room.at=[[108,62],[158,146],[402,158]];presence(276,108,'#c7743b');dust(22,'#ffdcae',30,70,522,256,4);
    }},

  { // Taller de penumbra: una lente enorme mete la calle dentro, cabeza abajo.
    ...full, skin:['#010101','#1a093b','#0a0814','#8d4b32','#c78d3b'],mat:['#2f5a5c','#f0d58a'],
    leader:[11,4],
    notes:[[8,3,'En la lente grande la calle sale cabeza abajo. Al fondo de tu ojo llega igual. Ver bien empieza por saber qué hace el vidrio.'],
      [6,7,'Dibuja un círculo y cruza dentro dos cuerdas. Multiplica los dos trozos de cada una: sale lo mismo en ambas. No lo ha decidido nadie.'],
      [19,10,'Una piedra. En una carta, Spinoza imagina que piensa mientras vuela: creería que vuela porque quiere. ¿Y tú, por qué has venido?']],
    block:[[1,3,5,1],[8,3,1,1],[14,3,1,1],[16,3,6,1],[3,6,4,2],[16,6,4,2],[2,10,2,1],[19,10,2,1]],
    paint(){
      const cone=v=>v<140?28-(v-60)*.33:2+(v-140)*.52,slit=v=>98+(v-26)*.27,band=(a,b,f)=>{const r=[];for(let v=a;v<b;v++)r.push(f(v));return r;};
      const X=276,Y=192,R=78,Q=60,at=a=>[X+cos(a)*R,Y+sin(a)*Q],half=v=>R*Math.sqrt(Math.max(0,1-(v-Y)*(v-Y)/(Q*Q)));
      pools(F.checker,['#1a093b','#322a4b','#322a4b','#534b64'],['#322a4b','#746c85','#534b64','#ae8dae'],[[110,164,78,52],[434,164,76,52],[78,240,54,36],[482,240,54,38],[276,132,120,56]]);
      const s=seed;c.save();rows(band(72,140,v=>[276-cone(v),v,2*cone(v),1]));F.checker(['#c7743b','#e7be8d','#c78d3b','#dfdfdf']);c.restore();seed=s;
      for(let y=96;y<264;y+=24)for(let x=48;x<528;x+=24)frame(x-3,y-3,6,6,'#0a0814','#534b64');
      // Un círculo y dos cuerdas cualesquiera: los rectángulos de sus trozos son iguales.
      oval(X,Y,R+4,Q+4,'#0a0814');oval(X,Y,R+2,Q+2,'#c78d3b');oval(X,Y,R,Q,'#0a0814');oval(X,Y,R-1,Q-1,'#114b74');
      for(let v=140;v<Y+Q-1;v++){const n=Math.min(cone(v),half(v)-2);box(X-n,v,2*n,1,'#2a749d');}
      // Rendija de la ventana: entra blanca, sale del prisma en colores y se para en la cuerda.
      const spectrum=()=>['#cf5343','#c7743b','#e7ff6c','#3bae7c','#53cfe7','#85328d'].forEach((col,k)=>{for(let i=0;i<113;i++)box(134+i,150+i*(.3+k*.1),1,2+floor(i*.1),col);});
      c.save();c.beginPath();for(let i=0;i<113;i++)c.rect(134+i,150+floor(i*.3)-2,1,floor(i*.6)+6);c.clip();box(130,140,130,130,'#0a0814');c.restore();spectrum();
      const chord=(a,b)=>{
        const p=at(a),q=at(b);line(p[0]-1,p[1],q[0]-1,q[1],'#0a0814',4);line(p[0],p[1],q[0],q[1],'#c78d3b',2);line(p[0],p[1],q[0],q[1],'#e7ff6c');
        for(const [u,v] of [p,q]){oval(u,v,4,4,'#0a0814');oval(u,v,3,3,'#e7ff6c');}
      };
      for(let i=0;i<170;i++){const a=i*TAU/170;box(X+cos(a)*(R+1),Y+sin(a)*(Q+1),2,2,'#c78d3b');}
      for(let i=0;i<60;i++){const a=i*TAU/60,k=i%5?3:6;line(X+cos(a)*(R-k),Y+sin(a)*(Q-k),X+cos(a)*R,Y+sin(a)*Q,'#c78d3b');}
      chord(3.55,.32);chord(4.35,TAU-4.35);
      envelope(room,(x,y)=>{
        box(x,y,S,72,'#094b43');for(let i=0;i<4;i++)box(x+rnd(18),y+10+rnd(32),3+rnd(4),1,'#2a746c');
        box(x,y+44,S,28,'#1a093b');box(x,y+42,S,3,'#0a0814');box(x,y+43,S,1,'#c78d3b');
        for(let i=0;i<2;i++){
          const u=x+i*12,k=rnd(4),b='#2a749d';frame(u,y+47,12,12,'#0a0814','#dfdfdf');
          if(k===0)diamond(u+6,y+53,3,3,b);if(k===1){box(u+3,y+54,6,1,b);line(u+4,y+53,u+7,y+49,b);}if(k===2)ring(u+6,y+53,3,3,b);if(k===3)oval(u+6,y+53,2,2,b);
        }
      });
      for(const x of [36,150,204,348,390,516]){frame(x-5,3,10,63,ink,woods.dark[2]);box(x-4,4,2,61,woods.dark[4]);box(x+2,4,2,61,woods.dark[1]);}
      box(24,3,504,7,ink);box(24,4,504,4,woods.dark[2]);box(24,4,504,1,woods.dark[4]);
      // La lente mayor, engastada en el muro.
      oval(276,37,35,34,ink);oval(276,37,34,33,'#8b4b39');oval(276,37,33,32,brass);oval(276,36,31,30,'#ffe092');oval(276,37,30,29,'#0a0814');oval(276,37,28,27,ink);
      for(let i=0;i<12;i++){const a=i*TAU/12;oval(276+cos(a)*31,37+sin(a)*30,2,2,ink);box(275+cos(a)*31,36+sin(a)*30,2,2,'#e7ff6c');}
      c.save();c.beginPath();for(let j=-26;j<=26;j++){const n=round(27*Math.sqrt(1-j*j/700));c.rect(276-n,37+j,2*n+1,1);}c.clip();
      // Del revés: canal arriba, tejados hacia abajo y el cielo en el suelo.
      box(248,10,57,12,'#114b74');for(let i=0;i<18;i++)box(249+rnd(50),11+rnd(10),3+rnd(7),1,choose(['#53cfe7','#2a749d','#f4d28a']));
      box(248,21,57,3,'#7b5a4a');box(248,24,57,41,'#a6d7f0');box(248,42,57,8,'#d7f0a6');box(248,50,57,15,'#e7ff6c');
      [[248,9,17,'#cf5343'],[257,8,23,'#534b64'],[265,10,15,'#c7743b'],[275,8,20,'#9d3253'],[283,9,14,'#c78d3b'],[292,7,21,'#2a746c'],[299,9,16,'#cf5343']].forEach(([x,w,h,col])=>{
        box(x,24,w,h,ink);box(x+1,24,w-2,h-1,col);for(let j=0;j<4;j++)box(x+1+j,23+h+j,w-2-2*j,1,col);
        for(let j=0;j<h-5;j+=5)for(let i=2;i<w-2;i+=3)box(x+i,26+j,2,3,'#ffe9a8');
      });
      box(277,24,5,28,ink);box(278,24,3,27,'#746c85');for(let j=0;j<7;j++)box(278+j*.3,50+j,3-j*.4,1,'#3bae7c');
      c.restore();
      for(let i=0;i<22;i++){const a=3.5+i*.05;box(276+cos(a)*24,37+sin(a)*23,2,1,'#ffffffcc');}
      live(t=>{
        const x=258+(t*2.2)%36;box(x-4,18,9,2,'#4a2f3d');box(x,20,1,6,'#4a2f3d');box(x+1,20,4,4,'#fff1cf');
        for(let i=0;i<4;i++)box(258+i*10+sin(t*1.3+i*2)*3,14+i%3*2,5,1,'#d8fff0');
      });
      // Ventana de la calle, con las contraventanas casi cerradas.
      frame(62,9,68,40,ink,woods.dark[2]);frame(66,12,60,34,ink,'#d7f0a6');
      for(let x=68;x<126;x+=7)line(x,13,x,44,'#8d6c53');for(let v=19;v<44;v+=7)box(67,v,58,1,'#8d6c53');box(95,12,3,34,woods.dark[1]);
      for(const x of [66,104]){frame(x,12,23,34,ink,'#9d3253');for(let v=15;v<43;v+=5){box(x+3,v,17,3,'#5c3232');box(x+3,v,17,1,'#cf5343');}}
      frame(58,47,76,5,ink,woods.dark[3]);box(59,48,74,1,woods.dark[4]);
      // Formas de pulir, escuadra y compás.
      for(const [x,v,r] of [[163,20,6],[179,18,8],[192,33,5],[165,35,5]]){box(x,v-r-3,1,3,ink);oval(x,v,r,r,ink);oval(x,v,r-1,r-1,'#c7743b');oval(x,v,r-3,r-3,'#5c3232');box(x-r+2,v-2,2,2,'#ffe092');}
      line(359,16,369,38,ink,3);line(369,16,359,38,ink,3);line(360,16,369,37,'#c3dcd8');line(369,16,360,37,'#8197a8');oval(364,14,3,3,ink);oval(364,14,2,2,brass);
      // Cama con cortinas rojas: lo que conservó de la casa de sus padres.
      shadow(398,95,78);frame(398,15,78,79,ink,'#5c3232');frame(396,10,82,9,ink,woods.dark[2]);box(397,11,80,2,woods.dark[4]);
      box(420,24,35,50,'#010101');frame(420,64,35,28,ink,'#bebeb6');oval(430,64,8,4,'#dfdfdf');box(421,72,33,17,'#9d3253');box(421,72,33,2,'#cf5343');
      for(const [x,w] of [[400,24],[450,24]])for(let i=0;i<w;i++){const k=(i+(x>420?2:0))%8;box(x+i,20,1,72-(i%8===3?2:0),k<2?'#cf5343':k<5?'#9d3253':'#5c3232');}
      for(let i=0;i<19;i++){box(398+i*4,18,3,6,i%2?'#cf5343':'#9d3253');box(398+i*4,23,3,1,gold);}
      for(const x of [421,449])frame(x,57,5,4,ink,gold);
      // Estante de libros.
      shadow(486,95,42);frame(486,28,42,66,ink,woods.dark[1]);box(485,25,44,5,ink);box(486,26,42,2,woods.dark[4]);
      for(let j=0;j<4;j++){box(489,32+j*15,36,13,'#010101');books(490,45+j*15,34,['#8c4a42','#3f6b70','#b98a48','#5d5474','#d8c79a']);box(489,45+j*15,36,2,woods.dark[3]);}

      // Mostrador bajo la ventana: lentes en sus monturas.
      let y=table(27,95,115,10,woods.dark,1);
      [[36,5,'#53cfe7'],[50,7,'#a6d7f0'],[67,6,'#2a749d'],[83,8,'#a6d7f0'],[101,5,'#e7ff6c']].forEach(([x,r,col],i)=>{
        const v=y-3;oval(x,y+5,r+1,3,ink);oval(x,v,r,r,ink);oval(x,v,r-1,r-1,brass);oval(x,v,r-2,r-2,col);box(x-r/2,v-3,2,2,'#fff');
        live(t=>{if(sin(t*1.3+i*1.7)>.75){box(x-3,v,7,1,'#fff');box(x,v-3,1,7,'#fff');}});
      });
      frame(112,y+1,24,8,ink,'#d8cfbd');box(113,y+2,22,2,'#f7f0de');box(118,y+5,15,1,'#a99c8c');
      // Lente de mano sobre trípode, bajo la grande.
      shadow(197,95,14);line(204,70,197,94,ink,3);line(204,70,211,94,ink,3);line(204,70,204,92,ink,3);line(204,71,198,93,brass);line(205,71,211,93,brass);oval(204,63,10,10,ink);oval(204,63,9,9,brass);oval(204,63,7,7,'#53cfe7');box(200,58,3,3,'#fff');
      // Globo.
      shadow(341,95,16);frame(343,87,12,7,ink,woods.oak[2]);oval(348,74,12,12,ink);oval(348,74,11,11,'#2a749d');oval(345,71,5,4,'#3bae7c');oval(352,79,4,3,'#3bae7c');box(341,68,3,3,'#a6d7f0');ring(348,74,13,13,brass);

      // Mesa del prisma.
      y=table(73,190,94,23,woods.oak);
      frame(78,y+5,27,15,ink,'#f0e4c0');ring(91,y+12,7,5,'#cf5343');line(85,y+9,98,y+14,'#407b83');line(93,y+7,89,y+17,'#407b83');box(100,y+3,8,1,'#fff6df');
      frame(144,y+5,20,14,ink,'#f0e4c0');for(let i=0;i<4;i++)box(147,y+8+i*3,9+(i%2)*4,1,'#9d6b6b');
      frame(118,y+7,18,7,ink,woods.brass[2]);
      for(let j=0;j<18;j++){const n=round(j*.55);box(127-n-1,y-9+j,2*n+3,1,ink);box(127-n,y-9+j,2*n+1,1,'#53cfe7');box(127-n,y-9+j,n,1,'#dfdfdf');}
      c.save();c.beginPath();c.rect(134,140,33,46);c.clip();spectrum();c.restore();
      // Torno de pedal: rueda, correa, husillo y polvo.
      table(387,190,92,23,woods.dark);
      for(let i=0;i<46;i++)box(390+rnd(82),156+rnd(18),2+rnd(4),1,choose(['#dfe9e2','#a9bdb9']));
      frame(436,139,8,27,ink,woods.steel[2]);frame(462,139,8,27,ink,woods.steel[2]);for(const x of [437,463])box(x,140,2,25,woods.steel[4]);frame(434,146,40,6,ink,woods.steel[3]);box(435,147,38,1,'#f0fff6');
      oval(453,141,9,4,ink);oval(453,140,8,3,'#53cfe7');box(448,139,5,1,'#fff');
      oval(394,176,6,4,ink);oval(394,175,5,3,'#2a749d');box(391,174,4,1,'#d8fff0');
      live(t=>{
        const x=413,v=146,a=t*2.6;
        line(x,v-20,438,146,'#0a0814');line(x,v+20,438,152,'#0a0814');
        ring(x,v,20,20,ink,4);ring(x+1,v+1,19,19,brass,2);ring(x,v,19,19,'#ffe092');
        for(let i=0;i<6;i++)line(x+1,v+1,x+1+cos(a+i*TAU/6)*17,v+1+sin(a+i*TAU/6)*17,i?'#b0703c':'#ffe092',2);
        oval(x+1,v+1,4,4,ink);oval(x+1,v+1,3,3,brass);
        for(let i=0;i<14;i++){const f=(t*.8+i*.37)%1;box(453+cos(i*2.1)*f*26,138-sin(f*3)*13*(1+i%3*.4)+f*9,i%4?1:2,1,f<.6?'#f6fff2':'#9cc4bc');}
        
      });

      // El rincón que se ha traído Teresa: silla, farolillo, caldo y una ermita de piedras.
      silla(60,261);line(82,262,82,211,ink,3);box(82,212,1,49,brass);line(82,211,90,215,ink,2);farolillo(90,215);
      oval(60,245,6,3,ink);oval(60,244,5,2,'#e0a84e');box(55,246,11,3,'#b56a48');steam(60,242,4);
      for(const [x,v,w,h] of [[34,259,8,4],[36,253,6,3],[37,248,4,3]]){oval(x,v,w,h,ink);oval(x,v,w-1,h-1,'#746c85');oval(x-1,v-1,w-3,h-2,'#ae8dae');}
      // Balanza con la piedra, y vidrio en bruto.
      y=table(456,261,48,10,woods.oak,1);box(479,y-25,3,30,ink);box(480,y-25,1,29,gold);frame(474,y+3,13,4,ink,brass);
      live(t=>{
        const d=round(sin(t*.8)*1.4),p=[[464,y-20+d],[497,y-26-d]];
        line(...p[0],...p[1],ink,3);line(464,y-19+d,497,y-25-d,gold);
        for(const [u,v] of p){line(u,v,u-5,v+13,'#d9b070');line(u,v,u+5,v+13,'#d9b070');box(u-7,v+13,15,3,ink);box(u-6,v+13,13,1,'#ffe092');}
        oval(464,y-10+d,5,4,ink);oval(464,y-10+d,4,3,'#746c85');box(461,y-12+d,3,1,'#dce0d8');
      });
      for(let i=0;i<3;i++){frame(508+i*5,238+i*3,8,22-i*3,ink,'#2a749d');box(509+i*5,239+i*3,2,19-i*3,'#a6d7f0');}

      for(let v=26;v<141;v++){box(slit(v)-3,v,7,1,'#c78d3b');box(slit(v)-2,v,5,1,'#e7ff6c');box(slit(v)-1,v,3,1,'#fff');}
      // El polvo solo se ve donde pasa la luz.
      const motes=Array.from({length:90},(_,i)=>[i<62?226+rnd(100):88+rnd(50),rnd(190),rnd(60),2+rnd(4)]);
      live(t=>{
        for(const [x,v0,p,s] of motes){const v=62+(v0+t*s)%186,u=x+sin(t*.5+p)*5;if(abs(u-276)<cone(v)||v<136&&abs(u-slit(v))<5)box(u,v,1,1,sin(t*2+p)>.3?'#fffbe0':'#e2c98e');}
        const k=sin(t*1.1)>0?5:3;box(276-k,140,2*k+1,1,'#fff');box(276,140-k,1,2*k+1,'#fff');
      });
      room.at=[[204,62],[158,162],[464,218]];presence(276,108,'#c7743b');
    }}
  ];

  // ----------------------------------------------------------------- game data
  const digit=v=>parseInt(v,16);
  plans.forEach(r=>{
    // 9 above 0 marks a column that is solid from top to bottom.
    r.top=[...r.top].map(digit);r.bot=[...r.bot].map(digit);
  });
  const maps=plans.map(r=>{
    const blocked=new Set(),key=(x,y)=>y*W+x;
    for(const [x,y,w=1,h=1] of r.block)for(let j=0;j<h;j++)for(let i=0;i<w;i++)blocked.add(key(x+i,y+j));
    const objects=[{x:11,y:11,kind:'exit'},{x:r.leader[0],y:r.leader[1],kind:'leader'},
      ...r.notes.map(([x,y,text])=>({x,y,kind:'note',text}))];
    objects.forEach(o=>blocked.add(key(o.x,o.y)));
    return {width:W,height:H,start:[11,10],objects,
      walk:(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&open(r,x,y)&&!blocked.has(key(x,y))};
  });

  const cache=[];
  function bake(id){
    const canvas=document.createElement('canvas');canvas.width=BW;canvas.height=BH;
    const old=c;c=canvas.getContext('2d');c.imageSmoothingEnabled=false;
    room=plans[id];motion=[];seed=20261+id*3571;
    room.paint();doorway(room);
    room.at.forEach(([x,y,lift])=>readable(x,y,lift));
    c=old;
    return cache[id]={canvas,motion};
  }
  function draw(ctx,id,t=0){
    if(!plans[id])return;
    const r=cache[id]||bake(id);
    c=ctx;c.save();c.imageSmoothingEnabled=false;
    c.drawImage(r.canvas,0,0);
    for(const f of r.motion)f(t);
    c.restore();
  }

  // -------------------------------------------------------------------- guion
  const T='Teresa de Jesús',B='Baruch Spinoza';
  const gyms=[
    {
      name:'Convento de Cera',leader:T,host:'monja',
      before:[
        [T,'Pasa, y no pises la cera, que está blanda. Me viste niña y me viste con veinticuatro. Aquí tengo todas las edades y me duelen todas.'],
        [T,'Una fosa así me abrieron a mí. Llevaba casi cuatro días sin volver y la gente es previsora. Volví, claro. A ver quién les pagaba el hoyo.'],
        [T,'No aguantaba ni una mano encima. Cogían la sábana por las puntas y así me mudaban de sitio, como la colada.'],
        ['Médico de otro siglo','Hemos escrito mucho sobre usted, madre. Unos proponen epilepsia y otros, fiebres por la leche. Son conjeturas: nadie pudo examinarla.'],
        [T,'Pues siga buscando, hijo, que a otra le servirá. Pero saber de qué me dolía no le dirá qué hice yo con aquello.'],
        ['Voz del patio','¡Ay! Apágame el farolillo, que en lo oscuro te conozco, y con luz yo me equivoco.'],
        [T,'Eso es. Me decían «Dios es luz», y yo con cera en los ojos. Luz no había. Quité esa palabra, quité otras, y no me quedé sola.'],
        [T,'El cielo no vino a arreglarme el cuerpo. Entró rompiendo, y en lo roto cupo más. No se lo deseo a nadie. Tampoco lo devuelvo.'],
        [T,'Ahora, Dionisio lo quita todo y se queda tan fresco. A mí, el cuerpo de Cristo que no me lo quite, que tiene heridas y por ahí entro yo.'],
        [T,'Y sin tonterías. A la que ve ángeles en ayunas le mando caldo. Si después del caldo sigue el ángel, me siento a escucharla.'],
        [T,'Lucía ya se tomó el caldo. Antes de perder el sentido dijo «que pare». Y luego dijo «que no me lo quiten».'],
        [T,'A medianoche el Archivo la dejará como estaba ayer, sana y sin recuerdo. Si alguien la vela con una luz encendida, no podrá tocarla.']
      ],
      question:'Lucía pidió que parase el dolor y que no le quitaran lo que vio. ¿Qué haces a medianoche?',
      options:['Dejar que el Archivo la cure','Velarla para que recuerde'],
      after:[
        'Lucía amanece sana y pide pan. Canta mientras friega. Al pasar junto a la cama baja la voz, y nadie se atreve a contarle por qué.',
        'Lucía despierta con dolor y consigue decir una frase. Teresa la apunta. Tardará un año en andar, y algunas noches te maldice.'
      ],
      foes:[[6,15],[4,16],[13,17]],
      again:['Hoy me duele menos. Lo digo bajito, no vaya a enterarse la espalda.','Spinoza ha puesto taller aquí cerca. Dice que no hay nadie al otro lado cuando rezo. Voy a ir a que me lo diga a la cara.'],
      lost:'Teresa te arropa hasta la barbilla. «Caldo y a dormir. Mañana te vuelvo a tumbar.»'
    },
    {
      name:'Taller de la Penumbra',leader:B,host:'spinoza',
      before:[
        [B,'Cuidado al respirar, que ese polvo es vidrio. Pulir es sencillo: si aprietas por impaciencia, la lente engaña, y luego culpamos a la estrella.'],
        [T,'¿Y esa tos, maestro?'],
        [B,'Los pulmones. Puede que el polvo la empeore. No lo sé, y prefiero no decir que lo sé.'],
        [T,'Caldo. Eso sí lo sé yo.'],
        [B,'Teresa y yo discutimos desde ayer. Ella habla con Dios. Para mí, Dios es la Naturaleza entera: no escucha ruegos ni hace favores.'],
        [T,'Favores pedí pocos. Pedí compañía. ¿A ti la Naturaleza te ha cogido la mano alguna vez?'],
        [B,'No me la ha soltado nunca: soy un trozo de ella. Lo que no hace es preferirme a mí.'],
        [T,'Qué frío hace en tu Dios.'],
        [B,'Al principio. Luego dejas de tenerle miedo, y eso calienta. A ti te enseñaron a dar gracias por el dolor. El dolor solo quita fuerzas.'],
        [T,'A mí no me cuentes lo que quita. Pasé meses moviendo un dedo. No digo que fuera bueno. Digo que allí dentro había alguien.'],
        [B,'Que lo viviste, te lo creo. Que fuera Dios, no. Y aprendiste por las fuerzas que te quedaban: a eso lo llamo alegría, a poder más.'],
        [T,'Pues en mi casa se canta con fiebre. Llámalo fuerza, si quieres. Yo sé a quién le canto, y a ti te falta ese nombre.'],
        [B,'A mí me echaron de mi comunidad a los veintitrés, entre maldiciones. Cuando alguien dice qué voz viene de Dios, miro quién manda.'],
        [T,'Mi abuelo pasó por la Inquisición y a mí me revisaban los papeles. También miro quién manda. Y escribo igual.'],
        [B,'El pueblo abre un registro sin consejo que lo corrija. Elvira trae un sueño con campanas. Otro vecino jura que vio a Nuño con el diablo.'],
        [T,'Si solo entra lo demostrado, callarán los de siempre.'],
        [B,'Y si entra lo que nadie puede revisar, mandará quien lo interprete. Que decida quien acaba de llegar.']
      ],
      question:'El pueblo estrena un registro libre. ¿Qué se puede escribir en él?',
      options:['Todo testimonio, aun sin prueba','Solo lo que otros puedan revisar'],
      after:[
        'Elvira cuenta su sueño y media plaza se sienta con ella. Detrás pasa el del diablo, también con su derecho. Nuño echa la llave esa noche.',
        'El registro aguanta la primera denuncia del consejo. Elvira se lleva a casa su sueño, doblado, y esa tarde pone la mesa sin hablar.'
      ],
      foes:[[14,18],[1,19],[9,20]],
      again:['Sigo con la misma lente. Perfecta no será. Me basta con que mañana deje ver un poco más.','Teresa ha dejado aquí su farolillo. Dice que es por mi tos. No veo la relación, pero lo enciendo.'],
      lost:'Spinoza sopla el polvo de la mesa. «No ha sido mala suerte. Busca la causa y vuelve.»'
    }
  ];

  window.Salas={maps,draw,gyms};
})();
