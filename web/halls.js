/* Twelve hand-composed interiors, one per seal, on the same 24 px grid as world.js.
   Rooms are 23x13 tiles. The back wall takes three rows, the south door is at 11,11.
   Everything still is baked once per room; only lights and mechanisms are drawn live. */
(() => {
  "use strict";
  const S=24, W=23, H=13, BW=W*S, BH=H*S, CX=276, TAU=Math.PI*2;
  const ink='#28243f', cream='#fff1bc', gold='#ffd772', brass='#e4973d', shade='#14132e55';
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
  const glows={};
  function glow(x,y,w,h,color,alpha=1){
    w=round(w);h=round(h);
    const id=color+w+'x'+h;
    let g=glows[id];
    if(!g){
      g=glows[id]=document.createElement('canvas');g.width=2*w+1;g.height=2*h+1;
      const old=c;c=g.getContext('2d');
      c.globalAlpha=.13;
      for(let i=6;i>0;i--)oval(w,h,(w-1)*i/6,(h-1)*i/6,color);
      c=old;
    }
    const a=c.globalAlpha,m=c.globalCompositeOperation;
    c.globalAlpha=Math.max(0,Math.min(1,a*alpha));c.globalCompositeOperation='lighter';
    c.drawImage(g,round(x)-w,round(y)-h);
    c.globalAlpha=a;c.globalCompositeOperation=m;
  }
  function shaft(x,y,w,len,lean,color){
    for(let i=0;i<len;i++){
      const u=x+round(lean*i/len);
      if(i<len*.8||i%2)box(u,y+i,w,1,color);
      if(i<len*.55)box(u+3,y+i,w-6,1,color);
    }
  }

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
    planks([a,b,d,e]){
      box(0,0,BW,BH,a);
      for(let y=0,j=0;y<BH;y+=8,j++){
        let x=-(j%3)*17-rnd(8);
        while(x<BW){
          const w=44+rnd(3)*8;
          box(x,y,w-1,7,choose([b,b,d]));box(x,y,w-1,1,e);
          for(let i=0;i<3;i++)box(x+4+rnd(w-20),y+2+rnd(4),4+rnd(11),1,choose([a+'77',e+'77']));
          box(x+2,y+3,1,1,a);box(x+w-4,y+3,1,1,a);
          x+=w;
        }
      }
    },
    herring([a,b,d,e]){
      box(0,0,BW,BH,a);
      for(let y=-24;y<BH+24;y+=8)for(let x=-24;x<BW+24;x+=24){
        const col=choose([b,b,d]);
        for(let i=0;i<12;i++){
          box(x+i,y+i,1,7,col);box(x+i,y+i,1,1,e);
          box(x+23-i,y+i,1,7,(x+y)%5?d:b);box(x+23-i,y+i,1,1,a);
        }
      }
    },
    hexes([a,b,d,e]){
      box(0,0,BW,BH,a);
      for(let y=0,j=0;y<BH+9;y+=9,j++)for(let x=(j%2)*8-8;x<BW;x+=16){
        const col=choose([b,b,d,d,b]);
        for(let v=1;v<12;v++){const n=v<3?[7,4,1][v]:v>8?[1,4,7][v-9]:0;box(x+n+1,y+v,15-2*n,1,v<3?e:col);}
        if(!rnd(3))box(x+4+rnd(6),y+4+rnd(4),2+rnd(3),1,choose([e,a+'66']));
      }
    },
    plates([a,b,d,e]){
      for(let y=0;y<BH;y+=S)for(let x=0;x<BW;x+=S){
        box(x,y,S,S,a);box(x,y,23,23,choose([b,b,d]));box(x,y,23,1,e);box(x,y,1,23,e);
        for(const u of [3,19])for(const v of [3,19]){box(x+u,y+v,1,1,a);box(x+u,y+v-1,1,1,e);}
        if(!rnd(3))for(let j=0;j<4;j++)for(let i=0;i<4;i++)box(x+6+i*3+(j%2),y+7+j*3,2,1,e);
        else if(!rnd(4))line(x+6+rnd(6),y+6+rnd(4),x+12+rnd(6),y+12+rnd(5),a+'88');
      }
    },
    metro([a,b,d,e]){
      box(0,0,BW,BH,a);
      for(let y=0,j=0;y<BH;y+=8,j++)for(let x=(j%2)*-6;x<BW;x+=12){
        box(x,y,11,7,choose([b,b,b,d]));box(x,y,11,1,e);
        if(!rnd(9))box(x+2,y+3,5,1,e);
      }
    },
    soil([a,b,d,e]){
      box(0,0,BW,BH,b);
      for(let i=0;i<4200;i++)box(rnd(BW),rnd(BH),1+rnd(5),1+rnd(2),choose([a,d,d,b,a+'88']));
      for(let i=0;i<460;i++){
        const x=rnd(BW),y=rnd(BH);
        box(x,y,1,3,e);box(x+2,y+1,1,2,e);box(x-1,y+2,1,1,d);
      }
    }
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
      glow(x+12,y+4,24,13,r.light,.5+.15*sin(t*2));
      const k=floor(t*3)%4;
      for(let i=0;i<3;i++)for(let j=0;j<4;j++){
        box(x+8+j,y+13+i*5+j,1,2,k===i?'#fffbe0':r.mat[1]);box(x+15-j,y+13+i*5+j,1,2,k===i?'#fffbe0':r.mat[1]);
      }
    });
  }
  function finish(r){
    // Corner falloff in stepped bands, then the painted light pools.
    for(let i=0;i<5;i++){
      const a='#0b092609';
      box(0,0,34-i*6,BH,a);box(BW-34+i*6,0,34-i*6,BH,a);box(0,BH-54+i*6,BW,54,a);
    }
    if(r.dusk)box(0,0,BW,BH,r.dusk);
  }

  // ------------------------------------------------------------ shared objects
  const woods={
    oak:['#4a2b34','#7b4638','#a8643f','#cf8b4e','#f2bd72'],
    dark:['#2b2036','#4d3042','#71434a','#97604f','#c98d62'],
    pale:['#594444','#8f6a53','#bd8f62','#e0b87b','#ffe2a4'],
    steel:['#20263c','#3a455f','#586a84','#8197a8','#c3dcd8'],
    brass:['#51303b','#8b4b39','#c37b3b','#efb04d','#ffe48f'],
    neon:['#10112b','#24264b','#3c3e6e','#5e659a','#9fb4dc'],
    white:['#5d5a7c','#9793ad','#c8c1c8','#ece4da','#fffbe9'],
    red:['#401a33','#7a2740','#b73a49','#e4634f','#ffaa70']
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
  function shelf(x,y,w,h,m=woods.oak,kind='books'){
    const [a,b,d,e,f]=m,top=y-h;
    shadow(x,y,w);
    frame(x,top,w,h,a,b);box(x-1,top-3,w+2,5,a);box(x,top-2,w,3,e);box(x,top-2,w,1,f);
    const rows=floor((h-6)/15);
    for(let j=0;j<rows;j++){
      const v=top+4+j*15;
      box(x+3,v,w-6,13,'#1a1730');box(x+3,v+12,w-6,2,e);
      const k=kind==='mixed'?choose(['books','jars','scrolls']):kind;
      if(k==='books')books(x+4,v+12,w-8);
      if(k==='scrolls')for(let i=0;i<w/7-2;i++)for(let n=0;n<2;n++)if(rnd(4)){
        frame(x+5+i*7,v+7-n*5,6,5,ink,choose(['#f6dfaa','#e8c98e']));box(x+7+i*7,v+9-n*5,2,1,'#9d6b53');}
      if(k==='jars')for(let i=0;i<w/10-1;i++)jar(x+8+i*10,v+12,choose(['#5fc2b0','#e98352','#b777b8','#e6c654']));
      if(k==='idols')for(let i=0;i<w/9-1;i++)idol(x+8+i*9,v+12,rnd(5));
    }
    box(x+1,top+2,1,h-4,e);box(x+w-3,top+2,1,h-4,a);
  }
  function jar(x,y,col){
    frame(x-3,y-8,7,8,ink,col);box(x-2,y-8,5,2,'#d8f3e8');box(x-1,y-5,1,3,'#ffffffaa');box(x-2,y-10,5,2,'#8a5641');
  }
  function idol(x,y,k){
    const [a,b]=[['#c9824d','#f1bd78'],['#4b9c93','#9be0c5'],['#d9c9a9','#fff3d2'],['#645a8f','#a99bd6'],['#bd8a35','#ffdd72']][k];
    box(x-3,y-2,7,2,ink);
    if(k===0){oval(x,y-5,2,3,ink);oval(x,y-5,1,2,a);box(x-1,y-10,3,3,b);}
    else if(k===1){box(x-2,y-8,5,6,a);box(x-2,y-8,1,6,b);box(x-2,y-11,1,3,b);box(x+2,y-11,1,3,a);}
    else if(k===2){box(x-1,y-10,3,8,a);box(x-1,y-10,1,8,b);box(x-3,y-7,7,1,b);}
    else if(k===3){diamond(x,y-6,3,4,a);box(x-1,y-8,1,3,b);}
    else{oval(x,y-5,3,3,a);box(x-1,y-7,2,1,b);box(x-1,y-11,3,2,a);}
  }
  function candle(x,y,h=6){box(x-1,y-h,3,h,'#d8b98a');box(x-1,y-h,1,h,'#fff3cf');flame(x,y-h);}
  function flame(x,y,col='#ffb348',r=17){
    const p=rnd(60);
    live(t=>{
      const k=sin(t*7+p)*.5+sin(t*11.3+p)*.5,u=x+round(k*.8);
      glow(x,y-2,r,r*.8,col,.55+.12*k);
      box(x-1,y-3,3,3,'#ff7a35');box(u,y-6,1,3,'#ff9a42');box(x,y-4,1,3,'#fff6c4');
    });
  }
  function candelabra(x,y){
    shadow(x-6,y,12);box(x-5,y-3,11,3,ink);box(x-4,y-3,9,1,gold);
    box(x-1,y-25,3,23,ink);box(x,y-25,1,22,brass);box(x-2,y-14,5,2,gold);
    box(x-9,y-24,19,3,ink);box(x-8,y-24,17,1,gold);
    for(const u of [-8,0,8])candle(x+u,y-24+(u?0:-2),5);
  }
  function rug(x,y,w,h,[a,b,d,e]){
    box(x+2,y+2,w,h,shade);box(x,y,w,h,a);box(x+2,y+2,w-4,h-4,e);box(x+3,y+3,w-6,h-6,b);
    frame(x+7,y+7,w-14,h-14,d,b);
    for(let u=x+5;u<x+w-6;u+=6){box(u,y+5,2,1,e);box(u,y+h-6,2,1,e);}
    for(let v=y+6;v<y+h-6;v+=6){box(x+5,v,1,2,e);box(x+w-6,v,1,2,e);}
    if(h>w)for(const v of [y-2,y+h])for(let u=x+1;u<x+w;u+=3)box(u,v,1,2,e);
    else for(const u of [x-2,x+w])for(let v=y+1;v<y+h;v+=3)box(u,v,2,1,e);
  }
  function openBook(x,y,m=1){
    box(x-9,y-5,19,8,ink);box(x-8,y-6,8,8,'#f6e2ad');box(x+1,y-6,8,8,cream);
    box(x-8,y-6,8,1,'#fffbe0');box(x+1,y-6,8,1,'#fffbe0');box(x,y-5,1,7,'#a87a5c');
    if(m)for(let i=0;i<3;i++){box(x-7,y-4+i*2,5+(i%2),1,'#9d6b6b');box(x+2,y-4+i*2,6-(i%2),1,'#9d6b6b');}
  }
  // The leaders' pulpit. Every room tops it with its own emblem.
  function lectern(x,y,m=woods.oak,w=28){
    const [a,b,d,e,f]=m,l=x-w/2;
    shadow(l-3,y,w+6);
    frame(l-3,y-6,w+6,6,a,b);box(l-2,y-6,w+4,1,e);
    frame(l+2,y-21,w-4,16,a,b);frame(l+6,y-18,w-12,11,a,d);box(l+7,y-17,w-14,1,f);
    diamond(x,y-12,3,3,gold);box(x,y-13,1,1,'#fff9d4');
    box(l-1,y-27,w+2,8,a);box(l,y-27,w,5,d);box(l,y-27,w,1,f);box(l,y-22,w,2,e);
    return y-25;
  }
  function plant(x,y,k=0,pot=1){
    if(pot){
      shadow(x-7,y,14);
      frame(x-7,y-11,15,11,ink,'#a9543f');box(x-6,y-10,3,9,'#df835a');box(x-8,y-13,17,4,ink);box(x-7,y-12,15,2,'#ef9e69');
    }
    const g=[['#25584b','#37855a','#6bb962','#b6e177'],['#1d4d5c','#2c8074','#4fbd91','#a8efb0'],['#4c3a72','#7452a0','#b279c5','#f2b1df']][k],v=y-(pot?12:2);
    for(const [i,len] of [[-3,10],[3,10],[-2,14],[2,14],[-1,17],[1,17],[0,18]])for(let j=0;j<len;j++){
      const u=x+round(i*(j/3.4)),n=v-j+round(j*j*abs(i)/90),s=j>len-4?1:3;
      box(u-1,n,s+1,2,g[0]);box(u-(i<0?0:1),n,s,1,g[i<0?2:1]);
      if(j%4===1)box(u,n-1,1,1,g[3]);
    }
  }
  function barrel(x,y){
    shadow(x-8,y,16);frame(x-8,y-19,17,19,ink,'#8a4d3c');box(x-9,y-14,19,9,ink);box(x-8,y-14,17,9,'#a5633f');
    for(let i=0;i<4;i++)box(x-6+i*4,y-18,2,17,i<2?'#cd8850':'#7b4437');
    for(const v of [15,6]){box(x-9,y-v,19,3,ink);box(x-8,y-v,17,1,'#aeb9ae');}
    oval(x,y-19,7,3,ink);oval(x,y-19,6,2,'#d2925a');
  }
  function crate(x,y,w=20){
    shadow(x,y,w);frame(x,y-18,w,18,ink,'#a5633f');box(x+1,y-17,w-2,6,'#dc9b5e');box(x+1,y-17,w-2,1,'#ffd18a');
    box(x+1,y-11,w-2,1,ink);line(x+3,y-9,x+w-5,y-3,'#6f3f39',2);box(x+2,y-10,2,9,'#cf8b52');box(x+w-4,y-10,2,9,'#cf8b52');
  }
  function pipe(pts,m=woods.brass,d=5){
    for(const [i,col] of [[0,ink],[1,m[1]],[2,m[3]]])for(let k=1;k<pts.length;k++){
      const [x,y]=pts[k-1],[u,v]=pts[k],w=d-i*2+(i===2?1:0);
      box(Math.min(x,u)-(d>>1)+i,Math.min(y,v)-(d>>1)+i,abs(u-x)+Math.max(1,w),abs(v-y)+Math.max(1,w),col);
    }
    for(const [x,y] of pts){frame(x-d/2-1,y-d/2-1,d+3,d+3,ink,m[2]);box(x-d/2,y-d/2,d+1,1,m[4]);}
  }
  function cog(x,y,r,a,m=woods.brass,n=8){
    for(let i=0;i<n;i++){
      const u=x+cos(a+i*TAU/n)*r,v=y+sin(a+i*TAU/n)*r;
      box(u-2,v-2,5,5,ink);box(u-1,v-1,3,3,m[3]);
    }
    oval(x,y,r-1,r-1,ink);oval(x,y,r-2,r-2,m[2]);oval(x-1,y-1,r-4,r-4,m[3]);oval(x,y,r-5,r-5,m[1]);
    for(let i=0;i<4;i++)line(x,y,x+cos(a+i*TAU/4)*(r-4),y+sin(a+i*TAU/4)*(r-4),m[3],2);
    oval(x,y,2,2,ink);box(x-1,y-1,2,2,m[4]);
  }
  function dial(x,y,r,speed=1){
    oval(x,y,r+1,r+1,ink);oval(x,y,r,r,brass);oval(x,y,r-2,r-2,ink);oval(x,y,r-3,r-3,'#fff0c9');
    for(let i=0;i<8;i++)box(x+round(cos(i*TAU/8)*(r-4)),y+round(sin(i*TAU/8)*(r-4)),1,1,'#8f4f4b');
    live(t=>{
      line(x,y,x+cos(t*speed)*(r-5),y+sin(t*speed)*(r-5),'#b23645');
      line(x,y,x+cos(t*speed/9-1)*(r-6),y+sin(t*speed/9-1)*(r-6),ink);
    });
  }
  function screen(x,y,w,h,col,kind=0){
    frame(x,y,w,h,'#0c0d24','#444a78');box(x+1,y+1,w-2,1,'#9ba9dc');box(x+2,y+2,w-4,h-4,'#11153a');
    const p=rnd(40);
    live(t=>{
      glow(x+w/2,y+h/2,w*.9,h,col,.3);
      const ww=w-6,hh=h-6;
      if(kind===0)for(let i=0;i<ww;i++)box(x+3+i,y+3+hh/2+sin(i*.5+t*4+p)*sin(i*.13+t+p)*hh*.45,1,1,col);
      else if(kind===1)for(let i=0;i<ww/3-.5;i++){const q=1+abs(sin(i*1.9+t*1.4+p))*(hh-1);box(x+3+i*3,y+3+hh-q,2,q,col);}
      else for(let j=0;j<hh/3;j++){const q=2+((j*7+floor(t*5)+p)*13%(ww-2));box(x+3,y+3+j*3,q,1,j%3?col:'#ffffff');}
    });
  }
  function rack(x,y,w=22,h=52,col='#5ff2df'){
    const [a,b,d,e,f]=woods.neon;
    shadow(x,y,w);frame(x,y-h,w,h,a,b);box(x+1,y-h+1,w-2,4,d);box(x+1,y-h+1,w-2,1,f);
    const lamps=[];
    for(let v=y-h+7;v<y-6;v+=6){
      box(x+3,v,w-6,5,a);box(x+3,v,w-6,1,d);box(x+w-9,v+2,4,1,e);
      for(let i=0;i<(w-14)/3;i++)lamps.push([x+5+i*3,v+2,rnd(30)]);
    }
    live(t=>{
      for(const [u,v,p] of lamps)box(u,v,1,1,sin(t*(2+p%5)+p)>.1?(p%4?col:'#ff6fa9'):'#2c3c68');
      glow(x+w/2,y-h/2,w,h*.6,col,.16);
    });
  }
  function neon(x1,y1,x2,y2,col,p=0){
    line(x1,y1,x2,y2,'#0c0d24',4);line(x1+1,y1+1,x2+1,y2+1,col,2);
    line(x1+1,y1+1,x2+1,y2+1,'#ffffffaa');
    if(p)live(t=>{if(sin(t*9+p)*sin(t*2.3+p)>.72)line(x1+1,y1+1,x2+1,y2+1,'#0c0d2499',2);});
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
  function stained(x,y,w,h,pal,tip=1){
    arch(x,y,w,h,tip,'#877f96','#d9cbbb',(u,v,q,j)=>{
      for(let i=0;i<q;i++){
        const k=u+i-x,m=floor((k+j+80)/6)+floor((k-j+200)/6)*2;
        const edge=(k+j+80)%6===0||(k-j+200)%6===0;
        box(u+i,v,1,1,edge?'#39304f':pal[m%pal.length]);
      }
      if(j%14===13)box(u,v,q,1,'#39304f');
    });
    box(x,y+2,1,h-2,'#39304f');
    archRows(x,y,w,h,tip,(u,v,q,j)=>{if(j%3===0)box(u+2,v,2,1,'#ffffff99');});
  }
  function starsky(x,y,w,h,a='#182650',b='#2b4680'){
    box(x,y,w,h,a);for(let i=0;i<h;i+=6)if(i>h/2)box(x,y+i,w,6,b);
    for(let i=0;i<w*h/90;i++)box(x+rnd(w),y+rnd(h),1,1,choose(['#fff9d2','#8fc8ef','#dcb6ec']));
  }
  // Every readable object breathes the same light, with a folded page above it.
  function readable(x,y,lift=16,col='#ffd77a'){
    const p=x*.03+y*.05;
    live(t=>{
      const k=.5+.5*sin(t*2.6+p),bob=round(sin(t*2.6+p)*1.5),v=y-lift+bob;
      glow(x,y+5,22,18,col,.25+.3*k);glow(x,v,13,11,col,.5+.4*k);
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
  // Leaders: a quieter, wider halo and three circling motes.
  function presence(x,y,col){
    live(t=>{
      glow(x,y,34,27,col,.45+.14*sin(t*1.7));
      for(let i=0;i<4;i++){
        const a=t*.8+i*TAU/4,u=x+round(cos(a)*21),v=y+round(sin(a)*8);
        box(u,v,2,2,sin(a)>0?'#fff8d6':col);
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
  function steam(x,y,n=5,col='#fff3df'){
    const p=rnd(9);
    live(t=>{for(let i=0;i<n;i++){
      const f=(t*.35+i/n+p*.1)%1,r=2+f*6;
      c.save();c.globalAlpha=.32*(1-f);oval(x+sin(f*5+i)*4,y-f*26,r,r*.7,col);c.restore();
    }});
  }
  const bricks=(px,py,[a,b,d,e],h=8)=>{
    box(px,py,S,72,a);
    for(let y=0,j=0;y<72;y+=h,j++)for(let x=(j%2)*-8;x<S;x+=16){
      box(px+x,py+y,15,h-1,choose([b,b,d]));box(px+x,py+y,15,1,e);
    }
  };
  function raven(x,y,s=1){
    const a='#201d38',b='#4b5484',d='#8b9ed0';
    oval(x,y-6,5*s,7,a);oval(x-1,y-7,3*s,4,b);
    oval(x+3,y-14,4,4,a);box(x+1,y-16,3,2,b);box(x+7,y-14,5,2,'#efb14d');box(x+7,y-12,2,1,'#a65d3c');box(x+4,y-15,1,1,'#fff4a0');
    for(let i=0;i<8;i++)box(x-5-i,y-8+i,6,2,i%3?a:b);
    line(x-4,y-9,x-10,y-1,d);box(x-1,y,1,3,brass);box(x+2,y,1,3,brass);
  }

  // -------------------------------------------------------------------- rooms
  const full={top:'93333333333333333333339',bot:'0aaaaaaaaaaaaaaaaaaaaa0'};
  // block entries: [x,y,w,h] in tiles.
  const plans=[

  { // I · The chapter house where the raven's council sits.
    ...full, skin:['#191a30','#252640','#312d47','#6e6a80','#b9adab'],mat:['#8f2f46','#ffc76e'],light:'#ffc873',
    leader:[11,4],
    notes:[[4,3,'La pala de Nuño, prueba del juicio. El barro sigue húmedo; el acta asegura que esa noche no llovió.'],
      [18,3,'Tres testigos firman la misma versión. En la tercera firma, la pluma atravesó el pergamino.']],
    block:[[9,3,5,1],[1,3,2,1],[20,3,2,1],[7,4],[15,4],[3,6,5,1],[3,8,5,1],[15,6,5,1],[15,8,5,1],[1,10],[21,10]],
    paint(){
      F.slabs(['#4b4860','#77728a','#888097','#a096a4']);
      rug(243,122,66,142,['#4b1b38','#97304a','#c94a51','#efa85e']);
      for(let y=140;y<250;y+=27){diamond(276,y,11,9,'#efa85e');diamond(276,y,8,6,'#6b2443');diamond(276,y,3,3,gold);}
      // Raised dais: two worn steps.
      box(188,117,176,8,'#1e1c3355');frame(190,72,172,48,ink,'#a69aa7');box(191,112,170,3,'#d8c9b6');box(191,115,170,4,'#5e576e');
      for(let x=192;x<360;x+=24){box(x,73,1,39,'#807889');box(x,115,1,4,ink);}
      box(191,91,170,1,'#807889');
      rug(247,74,58,44,['#4b1b38','#97304a','#c94a51','#efa85e']);
      envelope(room,(x,y)=>bricks(x,y,['#40405a','#66657d','#716f86','#8c8696']));
      for(const x of [36,132,204,348,420,516]){
        frame(x-6,6,12,62,ink,'#8f8795');box(x-4,8,3,58,'#cfc0b2');box(x+3,8,2,58,'#5e586f');
        frame(x-9,6,18,8,ink,'#b7aba9');box(x-8,7,16,1,'#fff0cf');frame(x-8,61,16,9,ink,'#a79ca3');
      }
      const glass=['#ca3d50','#f4a14a','#4a62b1','#ffd97b','#833c79'];
      for(const x of [84,168,384,468])stained(x,16,30,42,glass);
      // Rose window with the council's bird.
      oval(276,35,29,28,ink);oval(276,35,28,27,'#b8abad');oval(276,35,25,24,ink);
      for(let r=23;r>9;r--)for(let i=0;i<150;i++){
        const a=i*TAU/150,k=floor(i/12.5);
        box(276+cos(a)*r,35+sin(a)*r,1,1,r===16?'#39304f':glass[(k+(r>16?0:2))%5]);
      }
      for(let i=0;i<12;i++)line(276,35,276+cos(i*TAU/12)*24,35+sin(i*TAU/12)*24,'#39304f');
      oval(276,35,10,10,'#39304f');oval(276,35,9,9,'#ffdf85');raven(275,41);
      for(const x of [84,168,384,468])shaft(x-14,78,28,84,x<276?30:-30,x%168?'#ffcf7a0e':'#ff92800e');
      shaft(254,120,44,110,0,'#ffe2a010');
      // High bench of the tribunal, five seats with an empty one.
      table(216,96,120,7,woods.dark,1);
      for(let i=0;i<5;i++){
        const x=228+i*24;
        frame(x-8,54,17,24,ink,woods.dark[2]);box(x-6,57,13,18,i===3?'#2b2036':'#a7374b');if(i!==3)box(x-6,57,13,2,'#e76b5a');
        diamond(x,53,5,5,ink);diamond(x,53,3,3,gold);
      }
      box(230,76,11,6,cream);box(286,76,14,5,cream);box(288,78,9,1,'#aa7a72');frame(318,74,8,6,ink,'#a7374b');
      shelf(26,94,44,56,woods.dark);shelf(482,94,44,56,woods.dark,'scrolls');
      for(const [x,y] of [[72,164],[72,212],[360,164],[360,212]]){
        const m=woods.oak;
        shadow(x,y,120);frame(x,y-24,120,22,ink,m[1]);box(x+1,y-23,118,3,m[4]);
        for(let i=0;i<6;i++){frame(x+4+i*19,y-18,17,9,m[0],m[2]);box(x+5+i*19,y-17,15,1,m[3]);}
        box(x+1,y-9,118,5,m[3]);box(x+1,y-9,118,1,m[4]);
        for(const u of [x-3,x+116]){frame(u,y-29,8,29,ink,m[2]);box(u+1,y-28,2,26,m[4]);oval(u+4,y-30,4,3,ink);oval(u+4,y-30,3,2,m[3]);}
      }
      box(100,154,12,4,'#f0d59b');box(436,202,9,5,'#833c49');box(436,202,9,1,'#ef9874');
      candelabra(180,117);candelabra(372,117);
      for(const x of [36,516]){shadow(x-9,261,18);frame(x-3,246,7,14,ink,'#6c6276');box(x-8,257,17,4,ink);oval(x,245,10,5,ink);oval(x,244,9,3,'#9c4a3c');oval(x,244,6,2,'#ffcf62');flame(x-3,243,'#ff8e42',24);flame(x+4,243,'#ff8e42',24);}
      // Evidence plinth with the spade, court roll on the other side.
      table(96,94,24,8,woods.white,1);line(116,28,107,72,ink,5);line(117,29,108,71,'#c58a52',3);box(110,26,13,4,'#8d533e');
      frame(100,63,13,14,ink,'#8895a5');box(102,64,3,9,'#dce8e0');box(101,71,11,6,'#6a3f38');box(98,79,7,2,'#6a3f38');
      table(432,94,24,8,woods.dark,1);openBook(444,73);line(452,61,449,69,'#fff6df',2);
      const y=lectern(276,117,woods.oak,30);raven(268,y-2);openBook(279,y+1);
      room.at=[[108,58],[444,58]];presence(276,96,'#ffc05c');
      dust(26,'#ffe9ae');
    }},

  { // II · Mediterranean study around the combinatory wheel.
    ...full, skin:['#2a2338','#392d45','#6d3f41','#c98658','#ffd99a'],mat:['#1f7f8c','#ffe08a'],light:'#ffe19a',
    leader:[11,3],
    notes:[[4,7,'El cubo sube con agua de tres comunidades. En la cuerda hay nudos de luto hechos por manos distintas.'],
      [18,6,'Entre los círculos de letras alguien dejó un hueco. Cabe justo una flor seca, y ninguna palabra.']],
    block:[[3,6,2,1],[3,7,1,1],[17,6,1,1],[19,6,1,1],[1,3,3,1],[19,3,3,1],[6,3],[16,3],[1,10,3,1],[19,10,3,1],[1,5],[21,5]],
    paint(){
      F.hexes(['#8c4b43','#ca7751','#d98a5c','#eea873']);
      // Inlaid runner and the great floor wheel.
      const blue='#1d6e8c',sky='#46b5bd',white='#fff1cf';
      for(let x=24;x<528;x+=12)for(const y of [76,252]){box(x,y,12,10,white);diamond(x+6,y+5,5,4,(x/12)%2?blue:'#e19b3f');box(x+5,y+4,3,3,white);}
      for(let y=86;y<252;y+=12)for(const x of [24,518]){box(x,y,10,12,white);diamond(x+5,y+6,4,5,(y%24)>12?blue:'#e19b3f');box(x+4,y+5,3,3,white);}
      box(258,86,36,178,'#f1d3a0');for(let y=88;y<262;y+=9)for(let x=260;x<292;x+=11)box(x,y,10,8,(x+y)%2?'#e8c18b':'#fae2b2');
      oval(276,174,82,70,'#6e3a40');oval(276,174,80,68,white);oval(276,174,76,64,blue);oval(276,174,74,62,'#155872');
      oval(276,174,59,49,white);oval(276,174,57,47,'#c84f43');oval(276,174,40,33,white);oval(276,174,38,31,'#e8a743');oval(276,174,20,16,white);oval(276,174,18,14,'#2c8b83');
      for(let i=0;i<9;i++){const a=i*TAU/9;line(276+cos(a)*20,174+sin(a)*16,276+cos(a)*75,174+sin(a)*63,'#fff1cf66');}
      for(let i=0;i<8;i++){const a=i*TAU/8;line(276,174,276+cos(a)*(i%2?9:16),174+sin(a)*(i%2?7:12),white,i%2?1:2);}
      envelope(room,(x,y)=>{
        box(x,y,S,72,'#f1c78e');for(let i=0;i<12;i++)box(x+rnd(20),y+rnd(40),2+rnd(6),1,choose(['#f9dba8','#dea873']));
        for(let j=0;j<2;j++)for(let i=0;i<2;i++){const u=x+i*12,v=y+42+j*12;box(u,v,12,12,white);diamond(u+6,v+6,5,5,(i+j)%2?blue:sky);diamond(u+6,v+6,2,2,(i+j)%2?'#f0b44d':white);box(u,v,12,1,'#cfae92');}
        box(x,y+39,S,3,blue);box(x,y+39,S,1,sky);
      });
      for(const x of [120,204,348,432])arch(x,14,44,51,2,'#b8543f','#ffcf83',(u,v,q,j)=>{
        box(u,v,q,1,j<14?'#6fc9da':j<25?'#a5e0d3':j<31?'#ffe2a0':'#4f9d82');
        if(j===29||j===30)for(let i=0;i<q;i+=5)box(u+i,v,3,1,'#6b96a2');
      });
      for(const x of [120,204,348,432]){
        for(let i=0;i<4;i++){const u=x-15+i*10,v=53-(i%2)*4;box(u,v,2,10,'#6d5146');oval(u,v-3,6,5,'#2c7367');oval(u-1,v-4,4,3,'#58a86c');box(u-3,v-6,3,1,'#a5d77b');box(u+2,v-2,2,2,'#f7a13f');box(u-3,v-1,2,2,'#f7a13f');}
        box(x-19,59,38,6,'#2c7367');for(let i=0;i<9;i++)box(x-18+i*4,58+(i%2),3,2,'#6fbd6c');
        box(x-1,45,3,14,'#f7e5bd');box(x-19,57,38,2,'#f7e5bd');
      }
      for(const x of [120,204,348,432])for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6;box(x+cos(a)*24,37+sin(a)*24,4,3,i%2?'#fff0c9':'#c74f42');}
      // Hanging lamps.
      for(const x of [162,390]){box(x,3,1,18,ink);diamond(x,27,7,8,ink);diamond(x,27,5,6,'#e88742');diamond(x,27,2,4,'#fff0a0');live(t=>glow(x,27,24,22,'#ffad4c',.5+.1*sin(t*3+x)));}
      for(const x of [120,204,348,432])shaft(x-20,80,40,82,x<276?16:-16,'#fff2ad0e');
      shelf(26,94,68,50,woods.pale,'scrolls');shelf(458,94,68,50,woods.pale);
      for(const x of [156,396]){plant(x,93,0);oval(x-4,63,3,3,'#f08a35');oval(x+5,69,3,3,'#f7a83f');box(x-5,61,1,1,cream);box(x+4,67,1,1,cream);}
      // Shared well, one tile wide mouth and a tiled curb.
      shadow(71,188,50);oval(96,181,25,10,ink);frame(71,163,50,19,ink,white);
      for(let i=0;i<5;i++){diamond(76+i*10,173,4,6,i%2?blue:'#d95b45');box(75+i*10,172,2,3,white);}
      oval(96,163,25,12,ink);oval(96,162,24,11,'#d3ae86');oval(96,162,24,9,white);oval(96,163,19,7,'#1d3f5e');oval(96,165,15,4,'#2f98a8');
      for(const x of [73,115]){frame(x,125,5,42,ink,'#a5633f');box(x+1,126,1,40,'#efb873');}
      frame(69,122,55,7,ink,'#c27a48');box(70,123,53,1,'#ffd38b');box(95,129,2,18,'#ffe3aa');
      frame(89,146,15,13,ink,'#a65e40');box(90,147,4,11,'#dd955b');box(89,150,15,2,'#8aa3a8');box(107,164,7,2,'#8a5641');
      live(t=>{box(84+sin(t*2)*4,164,9,1,'#a2f5e5');box(97-sin(t*1.7)*4,167,8,1,'#a2f5e5');});
      // Workshop table with paper volvelles.
      const y=table(410,165,68,17,woods.oak);
      box(414,y+3,17,11,cream);for(const [x,r,col] of [[443,9,'#c84f43'],[466,6,blue]]){oval(x,y+8,r,r-2,ink);oval(x,y+8,r-1,r-3,cream);ring(x,y+8,r-3,r-5,col);diamond(x,y+8,2,2,col);}
      box(456,y+13,3,2,'#e07892');line(417,y+2,427,y+12,'#c84f43');
      for(const x0 of [24,456]){frame(x0+1,246,70,17,ink,white);for(let i=0;i<6;i++)diamond(x0+7+i*12,255,4,6,i%2?blue:'#e19b3f');box(x0+2,247,68,2,'#e8bd7f');for(let i=0;i<4;i++)plant(x0+10+i*17,250,i%2,0);for(let i=0;i<10;i++){const u=x0+6+rnd(60),v=234+rnd(9);box(u-1,v,3,1,'#f35d63');box(u,v-1,1,3,'#ff9c80');}}
      for(const x of [36,516]){shadow(x-7,141,14);oval(x,132,8,9,ink);oval(x,132,7,8,blue);box(x-7,130,15,3,white);box(x-4,126,2,10,sky);box(x-3,120,7,4,ink);box(x-2,120,5,2,'#e8c18b');line(x,120,x-5,108,'#4f9d62');line(x+1,120,x+6,107,'#6bbd62');oval(x-5,107,2,2,'#ffd35d');oval(x+6,106,2,2,'#f37b58');}
      // Leader: standing brass wheel.
      const k=lectern(276,94,woods.pale,32);
      live(t=>{
        const y0=k-16;oval(276,y0,18,18,ink);oval(276,y0,17,17,'#efb04d');oval(276,y0,15,15,'#155872');oval(276,y0,11,11,'#fff1cf');oval(276,y0,10,10,'#c84f43');oval(276,y0,6,6,'#fff1cf');oval(276,y0,5,5,'#2c8b83');
        for(let i=0;i<9;i++){const a=i*TAU/9+t*.22;box(275+cos(a)*13,y0-1+sin(a)*13,2,2,cream);}
        for(let i=0;i<6;i++){const a=i*TAU/6-t*.35;box(275+cos(a)*8,y0-1+sin(a)*8,2,2,gold);}
        diamond(276,y0,2,3,gold);
        for(let i=0;i<9;i++){
          const a=i*TAU/9+t*.07,x=276+cos(a)*66,y=174+sin(a)*55;diamond(x|0,y|0,5,4,'#f5b84f');diamond(x|0,y|0,2,2,i%3?'#fff1cf':'#d74e49');
          const b=i*TAU/9-t*.1,u=276+cos(b)*48,v=174+sin(b)*40;box(u-2,v-2,5,5,white);box(u-1,v-1,3,3,i%2?blue:'#8d3248');
          const d=i*TAU/9+t*.16;oval(276+cos(d)*29,174+sin(d)*23,2,2,i%2?'#a74338':white);
        }
      });
      room.at=[[108,162],[444,138]];presence(276,78,'#ffd76a');dust(20,'#fff3c0');
    }},

  { // III · Octagonal vault: two centres share one floor of stars.
    top:'99543333333333333334599',bot:'0089aaaaaaaaaaaaaaa9800',
    skin:['#10142f','#1b2246','#2c2c58','#8d6a58','#f1c673'],mat:['#34529b','#ffe28a'],light:'#a9cdff',
    leader:[11,3],
    notes:[[5,6,'Tablas nuevas, cuentas tachadas. En el margen, una mano de labrador anotó: «Aquí falló por tres noches».'],
      [17,6,'Grano reservado para una siembra dudosa. El calendario viejo conserva migas entre abril y mayo.']],
    block:[[4,6],[18,6],[5,3,2,1],[16,3,2,1],[4,3],[18,3],[3,9],[19,9],[8,3],[14,3]],
    paint(){
      F.checker(['#23376c','#2b437c','#355190','#426199']);
      for(let i=0;i<260;i++){const x=rnd(BW),y=70+rnd(200);box(x,y,1,1,choose(['#f9dfa0','#84b7dd','#6486c0']));if(!rnd(8)){box(x-1,y,3,1,'#f9dfa0');box(x,y-1,1,3,'#f9dfa0');}}
      ring(276,172,142,86,'#141d4b',4);ring(276,171,142,86,'#e2a957',2);ring(276,171,136,81,'#7a6470');
      for(let i=0;i<48;i++){const a=i*TAU/48;line(276+cos(a)*137,171+sin(a)*82,276+cos(a)*(i%4?140:131),171+sin(a)*(i%4?84:78),'#f1c673');}
      const orb=(x,cols)=>[[36,24],[62,42],[88,60]].forEach(([a,b],i)=>{ring(x,171,a,b,'#152052',3);ring(x,170,a,b,cols[i],1);});
      orb(246,['#ef9c5f','#d97856','#a95f5d']);orb(306,['#8de8e0','#5ab4cc','#4686b4']);
      for(const [x,a,b] of [[246,'#e7793f','#ffd76e'],[306,'#3d9fbf','#b9fff0']]){
        for(let i=0;i<12;i++)line(x,170,x+cos(i*TAU/12)*(i%2?11:16),170+sin(i*TAU/12)*(i%2?8:12),a,2);
        oval(x,170,8,7,ink);oval(x,170,7,6,a);oval(x-1,169,5,4,b);
      }
      envelope(room,(x,y)=>{
        starsky(x,y,S,72,'#1a2659','#24396f');
        box(x,y+44,S,28,'#4d3b57');for(let i=0;i<2;i++){frame(x+i*12,y+45,11,20,'#33294c','#6b4e60');box(x+i*12+2,y+47,7,1,'#a2745f');}
        box(x,y+42,S,3,'#e2a957');box(x,y+42,S,1,'#fff0a8');
      });
      // Constellation frescoes and dome ribs.
      for(const pts of [[[102,20],[118,14],[129,25],[146,19],[139,33],[121,34]],[[184,14],[196,26],[212,20],[224,30],[208,36]],[[330,32],[342,17],[356,26],[371,16],[380,31]],[[412,17],[424,31],[439,24],[452,13],[446,35]]]){
        pts.forEach(([x,y],i)=>{const n=pts[(i+1)%pts.length];if(i<pts.length-1)line(x,y,n[0],n[1],'#6f9dce');});
        pts.forEach(([x,y])=>{diamond(x,y,2,2,gold);box(x,y,1,1,'#fff');});
        live(t=>{const n=pts[floor(t*1.2)%pts.length];glow(n[0],n[1],9,9,'#fff0a0',.9);});
      }
      for(const x of [168,240,312,384]){box(x-3,0,7,66,ink);box(x-2,0,5,65,'#b57a50');box(x-1,0,1,65,'#ffe092');frame(x-5,39,11,8,ink,'#e2a957');}
      arch(276,8,48,54,0,'#a66e4f','#ffe092',(u,v,q,j)=>{for(let i=0;i<q;i++)box(u+i,v,1,1,j>42?'#5c6fa6':'#0f1840');});
      for(let i=0;i<20;i++)box(256+rnd(40),14+rnd(35),1,1,'#fff6c4');
      shelf(121,94,46,54,woods.dark,'scrolls');shelf(385,94,46,54,woods.dark);
      for(const x of [108,444]){shadow(x-8,93,16);box(x-1,72,3,20,ink);box(x-6,90,13,3,brass);oval(x,68,9,10,ink);oval(x,68,8,9,x<276?'#4b9c93':'#d7a55b');oval(x-2,65,4,4,x<276?'#89dcb6':'#ffe3a0');line(x-7,64,x+6,72,ink);ring(x,68,11,11,brass);}
      candelabra(204,93);candelabra(348,93);
      // Lecterns: the new tables, and the old calendar propped on grain.
      let y=table(97,165,46,17,woods.oak,1);openBook(131,y+7);line(139,y-5,134,y+3,'#ffffff',2);frame(101,y+3,14,12,ink,'#e7bd75');ring(108,y+8,5,4,'#a24b45');box(108,y+4,1,9,'#a24b45');box(122,y+13,18,2,cream);
      for(const [x,yy] of [[442,164],[419,166]]){shadow(x-11,yy,22);oval(x,yy-9,12,9,ink);oval(x,yy-9,11,8,'#c69563');oval(x-3,yy-11,7,5,'#e8bf83');oval(x,yy-18,8,4,ink);oval(x,yy-18,7,3,'#ffd26b');for(let i=0;i<9;i++)box(x-6+rnd(12),yy-20+rnd(5),2,1,'#fff0a4');}
      frame(408,150,22,16,ink,'#e9c583');box(409,151,20,4,'#b34b45');for(let j=0;j<3;j++)for(let i=0;i<5;i++)box(411+i*4,157+j*3,2,1,(i+j)%4?'#8c604e':'#3a7e86');box(428,164,12,2,'#f7c85a');
      // Spores at the skirting: the fungus counts winters here too.
      for(const x of [84,468])for(const [u,v,q,col] of [[-7,-6,5,'#7fd3b0'],[7,-8,6,'#e9785a'],[-1,1,7,'#e9785a'],[9,3,3,'#7fd3b0'],[-10,3,3,'#f2bc62']]){
        const a=x+u,b=231+v;shadow(a-2,b,4);box(a-2,b-q-2,5,q+2,ink);box(a-1,b-q-2,3,q+1,'#e8d0b5');
        for(let j=0;j<=q;j++){const n=round((q+1)*Math.sqrt(1-Math.pow(1-j/q,2)));box(a-n-1,b-2*q-2+j,2*n+3,1,ink);if(j)box(a-n,b-2*q-2+j,2*n+1,1,col);}
        box(a-q-2,b-q-1,2*q+5,1,ink);box(a-2,b-2*q+1,2,2,'#fff3c8');if(q>4)box(a+2,b-2*q+2,2,1,'#fff3c8');
      }
      for(const x of [84,468])live(t=>glow(x,226,24,18,'#79ffd0',.35+.15*sin(t*1.5+x)));
      const k=lectern(276,94,woods.brass,30);
      live(t=>{
        const planet=(x,a,b,sp,p,col,hi,r)=>{const q=t*sp+p,u=x+cos(q)*a,v=170+sin(q)*b;oval(u+1,v+2,r,r-1,'#0c123788');oval(u,v,r,r,ink);oval(u,v,r-1,r-1,col);box(u-1,v-2,2,1,hi);};
        glow(246,170,30,24,'#ff9c4c',.45);glow(306,170,30,24,'#6ff2ff',.4);
        planet(246,36,24,.7,0,'#ff9d62','#fff0b0',4);planet(246,62,42,.38,2,'#e65d57','#ffb890',5);planet(246,88,60,.2,4,'#d5a24a','#fff0a0',6);
        planet(306,36,24,-.6,1,'#72e2c8','#eafff0',4);planet(306,62,42,-.32,5,'#5794df','#c5ecff',5);planet(306,88,60,-.17,3,'#a985d8','#f2d2ff',6);
        const y=k-19;ring(276,y,18,18,ink,3);ring(276,y,18,18,gold,1);
        const f=sin(t*.6);ring(276,y,Math.max(2,abs(f)*16),17,ink,2);ring(276,y,Math.max(2,abs(f)*16),17,'#efb04d');ring(276,y,17,4+abs(cos(t*.4))*6,'#ffe092');
        line(265,y+12,287,y-12,brass);oval(276,y,5,5,ink);oval(276,y,4,4,'#4aa7b5');box(274,y-2,3,2,'#c7ffe0');
      });
      room.at=[[131,136],[419,144]];presence(276,76,'#9ec8ff');dust(24,'#c8dcff');
    }},

  { // IV · Lens-grinder's loft under an opened dome.
    ...full, skin:['#29202f','#3a2b39','#5a3639','#a66346','#f0ae68'],mat:['#4b7b61','#f7d77c'],light:'#ffd98d',
    leader:[11,3],
    notes:[[5,3,'Cuaderno de Venus: cuatro noches de fases dibujadas con paciencia. La quinta página pide otro testigo.'],
      [18,8,'Una lente escondida en harina. Al trasluz, la estrella salta hacia atrás justo a medianoche.']],
    block:[[1,3,3,1],[14,4,4,1],[14,3,4,1],[20,3,2,1],[2,6,4,1],[17,8,1,1],[19,8,2,1],[1,10],[21,10],[8,3],[2,9,2,1]],
    paint(){
      F.hexes(['#7d4438','#b96747','#c97a50','#e09762']);
      // Moon phases laid through the floor.
      frame(172,178,208,42,'#633b3b','#e1ba83');frame(176,182,200,34,'#6b4041','#294569');
      for(let i=0;i<5;i++){const x=196+i*40;oval(x,199,14,12,ink);oval(x,199,13,11,'#547aa1');
        for(let j=-11;j<=11;j++){const n=round(13*Math.sqrt(1-j*j/124)),u=round(n*[-1,-.5,0,.45,.8][i]);box(x+u,199+j,n-u+1,1,'#ffecb0');}
        if(i<2)box(x-3,194,3,2,'#e0ba7d');if(i<3){box(x+3,202,3,2,'#e0ba7d');box(x+6,195,2,1,'#e0ba7d');}}
      rug(236,92,80,54,['#23474d','#317067','#5fa184','#f4c36d']);
      for(let i=0;i<8;i++){const a=i*TAU/8,q=i%2?10:19;line(276,120,276+cos(a)*q,120+sin(a)*q*.8,i%2?'#5fa184':'#f4c36d',2);}diamond(276,120,8,7,'#23474d');diamond(276,120,5,5,'#f4c36d');diamond(276,120,2,2,cream);
      envelope(room,(x,y)=>{
        box(x,y,S,72,'#efb36f');for(let i=0;i<17;i++)box(x+rnd(20),y+rnd(60),2+rnd(9),1+rnd(2),choose(['#f8c986','#dd9b5e','#efb87a']));
        box(x,y+51,S,14,'#9d5542');box(x,y+50,S,2,'#ffe0a2');box(x+2,y+55,20,7,'#b66b4b');box(x+2,y+55,20,1,'#dc9360');
        if(!rnd(5))for(let i=0;i<3;i++)frame(x+3+i*7,y+17+(i%2)*5,8,5,'#b36d4d','#cb8057');
      });
      // Dome slit: a night sky over the whole centre of the wall.
      arch(300,5,180,59,0,'#8d5a49','#ffd694',(u,v,q,j)=>box(u,v,q,1,j<17?'#15224b':j<33?'#203663':j<47?'#345887':'#5f82a0'));
      for(let i=0;i<70;i++){const a=rnd(170)-85,b=rnd(54);if(a*a/8100+(54-b)*(54-b)/3300<.9)box(300+a,8+b,1,1,choose(['#fff7cd','#9ac7eb','#ffd3a0']));}
      for(let i=0;i<38;i++){const x=214+i*4.6;box(x,56-rnd(8),5,9,choose(['#253850','#2f4558']));if(!rnd(3))box(x+2,58,1,2,'#ffcf62');}
      for(const x of [246,300,354]){box(x-1,8,3,57,ink);box(x,8,1,57,'#d49a63');}
      oval(232,33,8,8,'#e6d6a4');oval(235,31,7,7,'#203663');
      live(t=>{ // the corrected star leaps back
        const q=t%6,x=q<4.6?326+q*6:354-(q-4.6)*20,y=22+(q<4.6?-q:-5+(q-4.6)*3.5);
        if(q>4.6)for(let i=1;i<7;i++)box(x+i*3,y+i*.4,2,1,'#83e9ff');
        glow(x,y,12,12,'#fff1a0',.9);box(x-3,y,7,1,'#fff8d0');box(x,y-3,1,7,'#fff8d0');
      });
      shaft(250,78,100,150,-30,'#a4c9ff0e');
      for(const x of [156,480]){arch(x,15,24,34,0,'#7e4b43','#ffe0a4',(u,v,q,j)=>box(u,v,q,1,j<16?'#ffc174':'#ffe2a0'));for(const u of [x-22,x+14]){frame(u,18,9,33,ink,'#3e7766');for(let i=0;i<8;i++)box(u+1,20+i*4,7,1,'#7bb58a');}}
      shelf(26,94,68,54,woods.oak,'mixed');shelf(482,94,44,46,woods.oak,'books');
      let y=table(108,94,30,8,woods.pale,1);openBook(122,y+4);
      frame(193,60,22,33,ink,'#a5633f');for(let i=0;i<3;i++)frame(195,63+i*10,18,8,'#6b4034','#d79252');shadow(192,94,24);oval(204,56,6,6,ink);oval(204,56,5,5,'#78bfc7');oval(202,54,2,2,'#e8fff6');
      // Bench of lenses.
      y=table(48,165,96,17,woods.oak);
      for(const [x,r,col] of [[60,6,'#9ce9df'],[77,8,'#74cbd2'],[98,5,'#c9f3c8']]){oval(x+2,y+10,r,r-2,'#6b403966');oval(x,y+8,r,r-1,ink);oval(x,y+8,r-1,r-2,col);oval(x-2,y+6,2,1,'#fff');}
      frame(110,y+2,22,12,ink,cream);ring(121,y+7,5,4,'#a24b45');line(112,y+12,130,y+3,'#407b83');box(135,y+4,3,9,brass);
      live(t=>{const k=.5+.5*sin(t*1.8);glow(77,141,16,12,'#b2fff0',.3+.5*k);});
      // Great telescope on its trestle.
      shadow(342,117,82);for(const [a,b] of [[384,350],[386,420],[385,386]]){line(a,83,b,113,ink,6);line(a+1,84,b+1,113,'#b16b43',4);line(a+1,84,b+1,113,'#e6a663');}
      oval(385,84,8,6,ink);oval(385,83,6,4,brass);
      for(const [d,col] of [[20,ink],[17,'#8b4b39'],[13,'#c98043'],[8,'#f2b754'],[2,'#ffe99a']])for(let i=0;i<=78;i++){const x=424-i,yy=98-i*.72;box(x,yy-d/2-(d<13?3:0),2,d,col);}
      for(const i of [0,22,48,72]){const x=424-i,yy=98-i*.72;box(x-2,yy-12,6,24,ink);box(x-1,yy-11,4,21,'#efb04d');box(x-1,yy-9,2,9,'#fff0a4');}
      oval(345,41,5,13,ink);oval(344,41,3,11,'#7ad4e2');oval(343,37,1,5,'#efffff');box(424,93,12,10,ink);box(424,94,11,7,'#8b4b39');box(424,95,11,2,'#f2b754');
      // Kitchen flour bench hiding contraband optics.
      y=table(408,213,96,17,woods.pale);for(let i=0;i<26;i++)box(422+rnd(45),y+3+rnd(12),2+rnd(6),1,'#fff8e4');
      oval(444,y+8,14,6,'#fff6dc');oval(444,y+6,7,5,ink);oval(444,y+6,6,4,'#6ed0d0');oval(442,y+5,2,1,'#fff');
      frame(474,y-8,20,20,ink,'#dcb37d');box(476,y-6,16,3,'#fff6dc');box(476,y,4,9,'#f3d39c');line(412,y+4,421,y+12,brass,2);
      for(const x of [36,516])plant(x,261,0);
      crate(50,237,20);crate(72,237,22);oval(61,219,5,4,ink);oval(61,219,4,3,'#83d5d2');
      const k=lectern(276,94,woods.oak,32);openBook(276,k+1);
      frame(274,k-19,5,13,ink,brass);oval(276,k-22,11,11,ink);oval(276,k-22,10,10,brass);oval(276,k-22,8,8,'#4caab8');oval(273,k-25,4,4,'#c9fff3');
      live(t=>{const q=round(sin(t)*4);line(276+q-3,k-17,276+q+2,k-27,'#f5fffb');});
      room.at=[[122,62],[444,178]];presence(276,74,'#8ee6ea');dust(26,'#ffe9b0');
    }},

  { // V · Reading room split by a line: marble proof, living wood.
    ...full, skin:['#1f2638','#2d3549','#3f4454','#b1a789','#fff2c8'],mat:['#345f78','#ffe49b'],light:'#fff0b0',
    leader:[11,3],
    notes:[[4,7,'Prueba de imprenta: «Una vigilante recuerda». El nombre está cubierto por una mancha de tinta deliberada.'],
      [18,5,'La hiedra ha crecido una noche más que el muro. Alguien midió la diferencia y luego borró la fecha.']],
    block:[[2,6,3,1],[2,7,2,1],[1,3,4,1],[7,3],[15,3],[17,3,3,1],[19,5,2,1],[17,8,3,1],[21,8],[21,10],[1,10],[5,10,3,1],[21,3]],
    paint(){
      // Kantian side.
      F.checker(['#a5b7b7','#e9e6d3','#bac8c1','#fff9e6']);
      for(let x=24;x<264;x+=72)box(x,72,1,192,'#718b98');for(let y=72;y<264;y+=72)box(24,y,240,1,'#718b98');
      c.save();c.beginPath();c.rect(276,0,276,BH);c.clip();F.herring(['#573840','#965a45','#ab6b4a','#cf8c59']);c.restore();
      frame(264,72,24,192,ink,'#b17d3d');box(266,72,20,192,'#e8b557');box(268,72,2,192,'#fff0a4');box(282,72,2,192,'#a66e3a');
      for(let y=82;y<262;y+=18){diamond(276,y,6,7,'#335d70');diamond(276,y,3,4,'#7fc7c0');}
      envelope(room,(x,y,i)=>{
        if(i<11){box(x,y,S,72,'#a9c3bd');box(x+2,y+10,20,38,'#c4d6c8');box(x+2,y+10,20,1,'#f4f2d9');box(x+21,y+10,1,38,'#7e9b9f');box(x,y+51,S,14,'#e9e2cb');box(x+3,y+54,18,8,'#c9c6b8');}
        else{box(x,y,S,72,'#3f6964');for(let j=0;j<5;j++){diamond(x+6+(j%2)*12,y+13+j*9,3,4,'#5a8a75');box(x+6+(j%2)*12,y+12+j*9,1,2,'#a5c18a');}box(x,y+51,S,14,'#7b4a40');box(x+3,y+54,18,8,'#9d6249');box(x+3,y+54,18,1,'#cf8c59');}
      });
      for(const x of [60,132,204,348,420,492]){
        const day=x<276;frame(x-17,8,34,50,ink,day?'#fff6d8':'#a26a4d');frame(x-14,11,28,44,ink,day?'#8fd3df':'#eb8a57');
        box(x-13,34,26,20,day?'#c5ecdf':'#ffbd70');for(let i=0;i<6;i++)box(x-13+i*4,43-rnd(8),5,12,day?'#6ea1a5':'#8d4d55');
        for(const u of [-1])box(x+u,11,3,44,day?'#fff6d8':'#c98658');for(const v of [24,38])box(x-14,v,28,2,day?'#fff6d8':'#c98658');line(x-11,20,x-5,13,'#ffffffaa');
        box(x-19,58,38,4,ink);box(x-18,58,36,2,day?'#fffbe6':'#e1a066');
        for(const s of [-1,1]){for(let j=0;j<46;j++){const w=7+round(sin(j*.13)*2);box(s<0?x-22:x+22-w,9+j,w,1,day?'#487e94':'#a2434a');if(j%5<3)box(s<0?x-20:x+17,9+j,2,1,day?'#8bc3c5':'#e77f5d');}}
        box(x-24,6,48,4,ink);box(x-23,6,46,2,brass);
        shaft(x-15,78,30,96,day?26:-26,day?'#fffde51a':'#ffad5f14');
      }
      // The clock hangs exactly on the border.
      frame(257,5,38,62,ink,'#8e573f');frame(261,30,30,34,ink,'#352c43');box(258,6,36,2,'#f2b770');box(255,2,42,5,ink);box(256,3,40,2,brass);dial(276,20,13,.5);
      live(t=>{const q=round(sin(t*2)*8);line(276,34,276+q,53,'#efb04d');oval(276+q,54,4,4,ink);oval(276+q,54,3,3,gold);});
      shelf(26,94,94,48,woods.white);shelf(410,94,68,48,woods.oak,'mixed');
      for(const x of [180,372]){const m=x<276?woods.white:woods.oak;shadow(x-9,93,18);frame(x-9,85,19,9,ink,m[2]);frame(x-6,30,13,56,ink,m[2]);for(let i=0;i<3;i++)box(x-4+i*4,31,2,54,i===1?m[1]:m[4]);frame(x-10,23,21,9,ink,m[3]);box(x-9,24,19,2,m[4]);}
      // Iron hand press.
      shadow(49,188,72);const m=woods.steel;
      table(49,188,72,20,woods.oak,1);frame(53,125,7,40,ink,m[2]);frame(105,125,7,40,ink,m[2]);box(54,126,2,38,m[4]);box(106,126,2,38,m[4]);frame(50,120,65,10,ink,m[2]);box(51,121,63,2,m[4]);frame(78,129,9,16,ink,brass);for(let i=0;i<4;i++)box(79,131+i*4,7,1,'#7b4638');frame(65,144,36,7,ink,m[1]);box(66,145,34,1,m[3]);line(84,137,121,131,ink,4);line(84,138,121,132,'#efb873',2);
      frame(98,157,20,14,ink,cream);for(let i=0;i<4;i++)box(101,160+i*3,i===1?13:10+i,i===1?2:1,i===1?ink:'#9d6b6b');box(53,158,37,12,'#fff6d8');box(55,160,14,8,'#d3cdb8');box(72,160,14,8,'#d3cdb8');
      plant(36,261,1);let y=table(121,261,70,16,woods.white,1);books(125,y+9,24);box(155,y+3,15,10,cream);frame(177,y-4,8,12,ink,'#7bc5ba');box(178,y-3,2,9,'#e5fff0');
      // Hearth side: writing desk, ivy, leather chair and stove.
      y=table(434,141,70,16,woods.oak);openBook(444,y+7);line(455,y-3,450,y+6,'#d9fff0',2);frame(476,y+2,17,11,ink,'#4b8d68');box(478,y+4,12,1,'#a5e47b');
      rug(384,151,130,72,['#53283f','#a5424c','#e38655','#f0c873']);
      shadow(409,213,68);frame(409,190,70,23,ink,'#8b3a47');frame(412,181,64,20,ink,'#bd5051');box(414,183,60,2,'#f18a69');for(let i=0;i<3;i++){box(417+i*20,199,17,7,'#d76658');box(417+i*20,199,17,1,'#ffad82');box(425+i*20,187,2,2,'#75303f');}for(const u of [406,473]){frame(u,191,9,23,ink,'#a2434a');box(u+1,192,2,20,'#ef8566');}
      shadow(506,213,16);frame(506,184,20,29,ink,m[1]);box(507,185,18,2,m[4]);frame(509,194,14,11,ink,'#ff8b3d');pipe([[516,181],[516,84]],m,5);flame(516,204,'#ff8b3d',26);
      plant(516,261,0);plant(516,93,0);
      const ivy=(pts,n)=>{trace(pts,'#264d43',2);pts.forEach(([x,yy],i)=>{if(i%n===0){const a=x+rnd(9)-4,b=yy+rnd(7)-3;oval(a,b,3,2,'#26594a');box(a-2,b-1,4,2,choose(['#4b9a59','#6bbc64','#3c8357']));box(a-1,b-1,1,1,'#c5e985');}});};
      for(const [a,b,d,e,s] of [[530,10,452,122,40],[522,30,390,16,12],[526,90,476,120,-10],[470,14,440,62,25],[350,8,300,30,20],[526,160,508,250,8]])ivy(bend(a,b,d,e,s,-15),5);
      const k=lectern(276,94,woods.white,42);c.save();c.beginPath();c.rect(276,60,30,40);c.clip();lectern(276,94,woods.oak,42);c.restore();openBook(265,k+1);openBook(287,k+1);diamond(276,82,4,5,ink);diamond(276,82,2,3,gold);
      box(275,k-9,3,9,brass);flame(276,k-8,'#ffe58a',22);
      room.at=[[106,151],[444,113]];presence(276,76,'#ffe58c');dust(22,'#fff6d0');
    }},

  { // VI · A house folded in two: salon above, service below.
    ...full, skin:['#221629','#33203a','#592c3b','#b3713f','#ffd27c'],mat:['#42566d','#d9e3cf'],light:'#ffc777',
    leader:[11,3],
    notes:[[15,5,'La campanilla de plata está gastada por el mango. Debajo hay una nota: «¿Quién sabe volver a llenarla?».'],
      [4,9,'Un juego de llaves cuelga a la altura de la criada. Falta la de la calle; el clavo aún se balancea.']],
    block:[[1,7,4,1],[7,7,9,1],[18,7,4,1],[1,3,3,1],[19,3,3,1],[7,5,1,1],[8,5,1,1],[14,5],[6,3],[16,3],[2,9,2,1],[1,10],[17,9,3,1],[21,10],[21,9],[8,8,1,1],[14,8]],
    paint(){
      F.herring(['#6b3539','#a95c42','#bb7049','#dc9358']);
      c.save();c.beginPath();c.rect(0,190,BW,130);c.clip();F.slabs(['#30394d','#526073','#5d6c7c','#7b8a92']);c.restore();
      rug(190,100,172,58,['#461a3a','#90304c','#c84f55','#f5bf68']);for(const x of [222,276,330]){diamond(x,129,13,11,'#f5bf68');diamond(x,129,10,8,'#5c2145');diamond(x,129,4,4,'#ee8a5d');}
      envelope(room,(x,y)=>{
        box(x,y,S,72,'#832e48');for(let j=0;j<4;j++){const u=x+(j%2)*12;diamond(u,y+12+j*12,5,7,'#a9444f');diamond(u,y+12+j*12,2,4,'#e08c59');diamond(u+S,y+12+j*12,5,7,'#a9444f');}
        box(x,y+48,S,18,'#613343');frame(x+2,y+51,20,12,'#43263a','#81483f');box(x+3,y+52,18,1,'#cc8451');box(x,y+46,S,3,'#edb35c');box(x,y+46,S,1,'#fff0a0');
      });
      // Paired portraits of rooms, each the inverse of the other.
      for(const [x,k] of [[126,0],[426,1]]){frame(x-25,14,50,29,ink,brass);frame(x-22,17,44,23,ink,k?'#5c799a':'#d99c60');box(x-21,30,42,9,k?'#37485f':'#7d443f');frame(x-10+(k?6:0),22,10,17,ink,k?'#ffe4a0':'#3b2b45');box(x+(k?-15:7),29,8,10,k?'#8ba0a7':'#a54a4c');box(x-24,15,48,1,'#fff0a0');}
      for(const x of [204,348]){box(x-2,30,5,13,ink);box(x-1,31,2,11,brass);candle(x-5,33);candle(x+6,33);box(x-6,33,13,2,gold);}
      // Fireplace and piano.
      shadow(26,94,68);frame(26,42,68,52,ink,'#bdb0a5');box(24,39,72,7,ink);box(25,40,70,3,'#fff2d2');frame(38,55,44,39,ink,'#2a1a2e');frame(30,50,6,42,'#83758a','#dfd0bb');frame(84,50,6,42,'#83758a','#dfd0bb');for(let i=0;i<4;i++)box(43+i*8,87-(i%2)*3,15,4,i%2?'#a65b3b':'#6f3d37');for(const x of [51,60,69])flame(x,87,'#ff8942',32);
      frame(52,24,17,15,ink,brass);dial(60,31,6,.4);idol(33,39,4);idol(86,39,4);
      shadow(458,94,68);frame(458,48,68,45,ink,'#3a263c');box(459,49,66,3,'#885552');frame(462,55,60,14,'#24182f','#5b3546');box(458,71,68,9,ink);for(let i=0;i<21;i++)box(460+i*3,72,2,5,i%7===2||i%7===5?'#dacfbc':'#fff8df');for(let i=0;i<20;i++)if(![2,5,9,12,16].includes(i%20))box(462+i*3,72,1,3,ink);frame(480,55,24,12,ink,cream);for(let i=0;i<3;i++)box(483,58+i*3,18,1,'#a57a72');candle(466,48);candle(518,48);
      for(const x of [156,396]){shadow(x-8,93,16);frame(x-8,76,17,17,ink,'#9e633f');box(x-7,77,15,2,gold);oval(x,70,6,7,ink);oval(x,70,5,6,x<276?'#4e93a4':'#d55d59');box(x-3,66,2,6,'#d2f5e8');for(let i=0;i<8;i++)oval(x-7+rnd(15),57+rnd(7),2,2,choose(['#ffb5b2','#fff0c7','#ed7370']));}
      let y=table(170,141,44,16,woods.dark);oval(182,y+8,8,5,'#fff8e8');oval(182,y+8,5,3,'#dfa86a');frame(198,y,7,12,ink,'#8ed0c4');box(199,y+1,2,9,'#efffee');box(208,y+5,2,8,'#ddd');
      y=table(338,141,44,16,woods.dark);oval(372,y+9,8,5,ink);oval(372,y+8,7,4,'#c7d7d1');oval(372,y+4,6,5,ink);oval(372,y+3,5,4,'#eef6e9');box(371,y-5,3,5,'#a5633f');frame(343,y+4,14,9,ink,cream);live(t=>{if(t%5<.6){const q=round(sin(t*40)*2);ring(372+q,114,10,8,'#fff0b0');}});
      // Folding wall: copper pans on the service side.
      for(const [x,w] of [[24,96],[168,216],[432,96]]){
        box(x,193,w,5,shade);frame(x,166,w,28,ink,'#6f3f45');box(x+1,164,w-2,8,ink);box(x+1,165,w-2,6,'#c37b48');box(x+1,165,w-2,1,'#ffd27c');box(x+1,172,w-2,20,'#77848d');
        for(let j=0;j<3;j++)for(let i=0;i<w/14;i++){const u=x+2+i*14+(j%2)*5,q=Math.min(12,x+w-2-u);if(q>0){box(u,173+j*6,q,5,choose(['#8b979a','#98a29e']));box(u,173+j*6,q,1,'#c4c7b8');}}
        for(const u of [x-1,x+w-7]){frame(u,157,8,38,ink,'#a86344');box(u+1,158,2,35,'#ffd27c');oval(u+4,157,4,3,ink);oval(u+4,156,3,2,gold);}
      }
      frame(222,174,108,16,ink,'#4a2f3d');for(let i=0;i<8;i++){const x=230+i*13;box(x,175,1,4,gold);oval(x,181,4,3,ink);oval(x,180,3,3,brass);box(x-1,179,1,2,'#fff0a4');box(x,185,1,2,'#fff0a4');}
      live(t=>{const i=floor(t/3)%8,x=230+i*13,k=t%3;if(k<1){oval(x+round(sin(t*35)*2),181,3,3,'#ffe26e');glow(x,181,14,12,'#ffe58a',.8);}});
      for(const x of [52,75,98,457,479,501]){box(x,174,1,3,ink);oval(x,182,6,5,ink);oval(x,182,5,4,'#d5784a');box(x-3,179,2,3,'#ffca87');}
      // Laundry, key desk and range.
      y=table(49,237,70,17,woods.pale,1);frame(55,y+2,22,12,ink,'#a7c5c8');box(56,y+3,20,2,'#fff');box(80,y+4,10,9,'#cf695d');box(80,y+4,10,2,'#ffb494');frame(94,y-19,24,24,ink,'#8a4d3c');box(95,y-18,22,1,'#efb36d');for(let i=0;i<3;i++){const u=100+i*6;if(i<2){oval(u,y-12,2,2,gold);box(u,y-10,1,8,gold);box(u+1,y-4,2,1,gold);}else live(t=>{const q=round(sin(t*2.4)*2);box(u,y-14,2,2,'#dce8e0');line(u,y-12,u+q,y-6,'#8d7770');});}
      shadow(409,237,72);frame(409,205,70,32,ink,'#3c4256');box(410,206,68,11,'#59627a');box(410,206,68,1,'#a4b1b5');for(const x of [424,444,464]){oval(x,211,7,3,ink);oval(x,211,5,2,'#ff7947');}frame(415,221,24,12,ink,'#252a3d');frame(446,221,27,12,ink,'#ff9545');flame(454,232,'#ff8a3c',25);flame(464,232,'#ff8a3c',25);oval(424,202,8,7,ink);oval(424,202,7,6,'#d5784a');box(419,198,3,6,'#ffca87');box(415,195,18,3,ink);box(416,195,16,1,'#ffca87');steam(424,194);
      barrel(36,261);barrel(515,261);crate(505,237,20);
      for(const [x,col] of [[204,'#92b7c1'],[348,'#e4d8c4']]){shadow(x-9,213,18);oval(x,206,10,7,ink);oval(x,205,9,6,'#a77149');oval(x,202,9,5,ink);oval(x,201,8,4,col);box(x-5,199,6,2,'#fff');}
      // Mirror altar: it reflects a room with its lights inverted.
      const k=lectern(276,94,woods.brass,36);
      archRows(276,8,46,60,0,(u,v,q)=>box(u,v,q,1,ink));archRows(276,10,42,57,0,(u,v,q)=>{box(u,v,q,1,'#efb04d');box(u+1,v,1,1,'#fff0a0');});archRows(276,14,34,51,0,(u,v,q,j)=>{box(u,v,q,1,j<30?'#5b8c9c':'#3c5d78');box(u,v,q/2,1,j<30?'#75aaaa':'#4b7486');});
      diamond(276,8,6,6,ink);diamond(276,8,4,4,'#d85a5a');box(266,42,20,3,'#d9b46f');box(275,45,3,14,'#d9b46f');openBook(276,k+1);
      live(t=>{const q=t*9%60;for(let i=0;i<34;i++){const x=276-14+i*.8,y=20+q-i;if(y>18&&y<58)box(x,y,2,1,'#e8fff288');}});
      room.at=[[372,112],[106,201]];presence(276,62,'#ffd06b');dust(16,'#ffd99b');
    }},

  { // VII · Glasshouse: moths on soot, copper that must move.
    top:'94333333333333333333349',bot:'09aaaaaaaaaaaaaaaaaaa90',
    skin:['#142c34','#1e3d43','#23423f','#4b8064','#b1d989'],mat:['#8a5136','#f7ca75'],light:'#d9ff9f',
    leader:[11,3],
    notes:[[5,3,'Dos polillas sobre el tronco: una se ve enseguida. La otra solo aparece cuando limpias el hollín.'],
      [17,3,'El imán está quieto y la lámpara, muerta. Una huella de guante señala cómo volver a moverlo.']],
    block:[[2,5,4,2],[17,5,4,2],[2,8,4,2],[17,8,4,2],[8,3],[14,3],[2,3,2,1],[19,3,2,1],[7,10,2,1],[14,10,2,1]],
    paint(){
      F.metro(['#5b7969','#9fbd94','#aec99c','#d4e3b2']);
      box(240,72,72,192,'#446656');for(let y=72;y<264;y+=8)for(let x=240;x<312;x+=8)box(x,y,7,7,(x+y)/8%2?'#e7dcb0':'#74a48a');
      box(238,72,3,192,'#b7683f');box(311,72,3,192,'#b7683f');box(239,72,1,192,'#ffd18a');box(312,72,1,192,'#ffd18a');
      oval(276,178,55,47,ink);oval(276,177,54,46,'#ba693f');oval(276,177,51,43,'#ffd08a');oval(276,177,48,40,'#345e61');oval(276,177,36,30,'#9b553d');oval(276,177,34,28,'#3f7b73');
      for(let i=0;i<24;i++){const a=i*TAU/24;line(276+cos(a)*37,177+sin(a)*31,276+cos(a)*47,177+sin(a)*39,'#eb9b55',3);line(276+cos(a)*37,176+sin(a)*31,276+cos(a)*47,176+sin(a)*39,'#ffd28a');}
      envelope(room,(x,y)=>{
        for(const [v,h,col] of [[0,18,'#8ac7be'],[18,14,'#b2d9b7'],[32,10,'#e8dda3'],[42,12,'#f2bd80']])box(x,y+v,S,h,col);
        box(x+rnd(12),y+25+rnd(7),8,30,'#89938b');box(x+15,y+32,9,22,'#73867e');
        for(let i=0;i<3;i++)oval(x+rnd(24),y+50+rnd(5),6,5,choose(['#4c8c68','#66a769']));
        box(x,y+53,S,12,'#3b6759');box(x+2,y+56,20,6,'#578c6a');box(x,y+52,S,2,'#d8e59d');
        line(x+4,y+30,x+17,y+10,'#ffffff55',2);
        box(x,y,3,54,'#244944');box(x+1,y,1,54,'#a7d08d');box(x,y+27,S,3,'#244944');box(x,y+27,S,1,'#a7d08d');
      });
      for(let i=0;i<4;i++){const x=108+i*112;for(const s of [-1,1])for(let j=0;j<28;j++){const y=8+j*j/28;box(x+s*(j*1.4),y,3,3,'#244944');box(x+s*(j*1.4),y,2,1,'#c9e59b');}}
      for(let i=0;i<7;i++)shaft(48+i*72,80,32,116,24,'#fcff9f0d');
      // Soot leaves traces outside the glass.
      live(t=>{for(let i=0;i<3;i++){const x=90+i*180;c.save();c.globalAlpha=.18;for(let j=0;j<5;j++)oval((x+j*13+t*5)%500+26,18-j*2+sin(t+j)*2,10,5,'#66606d');c.restore();}});
      const bed=(x,y,k)=>{
        shadow(x+1,y+48,94);frame(x+1,y+2,94,45,ink,'#7d4638');box(x+2,y+37,92,9,'#a65f40');box(x+2,y+37,92,1,'#efaa62');for(let i=0;i<4;i++)box(x+3+i*23,y+38,1,8,'#5d3435');
        box(x+2,y+3,92,3,'#d98c50');box(x+4,y+6,88,30,'#443240');for(let i=0;i<90;i++)box(x+5+rnd(84),y+7+rnd(27),3,1,choose(['#64424a','#312a3a']));
        for(let j=0;j<2;j++)for(let i=0;i<5;i++){const u=x+11+i*18+(j?3:0),v=y+20+j*15;
          if((i+k)%3===0)plant(u,v,k%2,0);
          else if((i+k)%3===1){for(let n=0;n<9;n++){const a=n*2.4,r=3+(n%3)*2;oval(u+cos(a)*r,v-7+sin(a)*5,3,2,n%2?'#4b9d64':'#286355');box(u+cos(a)*r-1,v-8+sin(a)*5,2,1,'#c1e47b');}const col=choose(['#ff7e6d','#ffd766','#eaa4e6']);for(let n=0;n<4;n++){const a=u-5+n*4,b=v-10+(n%2)*5;box(a-1,b,3,1,col);box(a,b-1,1,3,col);box(a,b,1,1,'#fffbd0');}}
          else{for(let n=0;n<5;n++){const a=(n-2)*5;line(u,v,u+a,v-14+abs(n-2)*3,'#286355',2);oval(u+a,v-14+abs(n-2)*3,3,4,'#3f8e68');box(u+a-1,v-16+abs(n-2)*3,1,5,'#b4ed98');}}
        }
      };
      bed(48,120,0);bed(408,120,1);bed(48,192,2);bed(408,192,4);
      shelf(49,94,46,42,woods.pale,'jars');shelf(457,94,46,42,woods.pale,'jars');
      // Moth trunk, half sooted.
      shadow(121,94,22);for(let j=0;j<56;j++){const w=16+round(j>46?(j-46)*.8:sin(j*.4)*1.5);box(132-w/2,38+j,w,1,ink);box(133-w/2,38+j,w/2,1,'#c8b993');box(132,38+j,w/2-1,1,'#494653');}for(let i=0;i<14;i++)box(126+rnd(12),42+rnd(48),3,1,'#77706b');oval(132,38,8,4,ink);oval(132,38,7,3,'#e6bb82');ring(132,38,4,1,'#925b46');
      const moth=(x,y,a,b)=>{for(let j=0;j<5;j++){box(x-6+j,y-3+j,5,2,a);box(x+2-j+1,y-3+j,5,2,a);}box(x-4,y-1,2,1,b);box(x+4,y-1,2,1,b);box(x,y-3,1,6,ink);};moth(128,57,'#fff1c9','#a98565');moth(136,75,'#2d293d','#89829a');
      // Coils and induction bench.
      for(const x of [204,348]){
        shadow(x-10,94,20);frame(x-10,83,21,11,ink,'#7b4a43');box(x-9,84,19,2,'#e7a15e');frame(x-5,42,11,42,ink,'#8c4737');for(let i=0;i<13;i++){box(x-7,43+i*3,15,2,ink);box(x-6,43+i*3,13,1,i%2?'#ffbe76':'#dc7c49');}oval(x,37,8,7,ink);oval(x,37,7,6,'#adc5bc');oval(x-2,34,3,2,'#ffffff');
      }
      live(t=>{
        for(const x of [204,348])glow(x,37,23,22,'#91fff1',.45+.25*sin(t*9+x));
        if(t%2.8<1.1){seed=floor(t*15)*7919+3;for(let s=0;s<2;s++){let x=211,y=36;while(x<341){const nx=Math.min(341,x+7+rnd(11)),ny=12+rnd(20);line(x,y,nx,ny,s?'#5de7e4':'#f3fff3',s?2:1);x=nx;y=ny;}line(341,y,345,35,'#f3fff3');}}
        const a=t*1.1;glow(276,177,48,40,'#81ffd2',.25);
        for(let i=0;i<2;i++){const b=a+i*Math.PI,x=276+cos(b)*23,y=177+sin(b)*18;oval(x,y+2,8,6,'#173a4588');oval(x,y,7,6,ink);oval(x,y,6,5,i?'#d8534d':'#4683bd');box(x-3,y-3,4,2,i?'#ffb08c':'#ade9f0');}
        line(276-cos(a)*17,177-sin(a)*13,276+cos(a)*17,177+sin(a)*13,'#ddeab7',3);oval(276,177,4,4,brass);
        for(let i=0;i<5;i++){const u=95+i*90+sin(t*.8+i*2)*28,v=112+cos(t*1.1+i*3)*22,f=sin(t*17+i)>0?3:1;box(u-f,v,f*2+1,2,i%2?'#fff3ce':'#4b4057');box(u,v,1,3,ink);}
      });
      let y=table(409,94,22,8,woods.brass,1);ring(420,y-3,8,10,ink,4);ring(420,y-3,8,10,'#efa25a',2);frame(416,y-6,20,6,ink,'#ca4d4a');box(416,y-5,9,4,'#4683bd');oval(414,y-17,5,5,ink);oval(414,y-17,4,4,'#a6b8a5');
      for(const x of [169,337]){y=table(x,261,46,15,woods.pale);for(let i=0;i<3;i++){frame(x+4+i*14,y+2,11,11,ink,'#b85e43');box(x+5+i*14,y+3,9,3,'#443240');box(x+8+i*14,y-3,2,7,'#4b9d64');box(x+6+i*14,y-4,3,2,'#9ee070');box(x+10+i*14,y-2,3,2,'#6fc068');}}
      const k=lectern(276,94,woods.brass,34);openBook(276,k+2,0);oval(270,k,2,1,'#6c5868');oval(282,k,2,1,'#48a06b');
      oval(276,k-19,14,16,ink);oval(276,k-19,13,15,'#d77b45');oval(276,k-19,8,10,ink);oval(276,k-19,7,9,'#6fc6b7');for(let i=0;i<14;i++){const a=i*TAU/14;line(276+cos(a)*8,k-19+sin(a)*10,276+cos(a)*12,k-19+sin(a)*14,'#ffce8b',2);}
      live(t=>{const p=k-19+round(sin(t*2)*4);box(274,p-7,5,14,ink);box(275,p-6,3,6,'#e25a50');box(275,p,3,6,'#4b8bca');glow(276,k-19,20,22,'#8affe4',.35+.3*abs(cos(t*2)));});
      room.at=[[132,38],[420,48]];presence(276,70,'#a8ffc0');dust(24,'#f7ffc5');
    }},

  { // VIII · Boiler house, second shift already lit.
    ...full, skin:['#1d1a29','#2b2636','#482a36','#8f4b3e','#e8904f'],mat:['#a42f3f','#ffd36b'],light:'#ffb05c',
    leader:[11,4],
    notes:[[3,3,'El reloj de fichar marca dos entradas y ninguna salida. Alguien ha engrasado solo la palanca de «parar».'],
      [18,9,'Dos libros: producción entera, quemaduras tachadas. Marta dejó una huella de hollín entre ambas páginas.']],
    block:[[8,3,7,1],[10,4],[12,4],[1,3],[5,3],[17,3],[19,3,3,1],[2,6,6,1],[15,6,6,1],[2,9,3,1],[17,9],[19,9],[1,10],[21,10],[7,9]],
    paint(){
      F.plates(['#2d3142','#4c5160','#565b68','#747b80']);
      // Glowing grates, hazard walkway.
      box(238,120,76,144,'#363746');for(let y=120;y<264;y+=6)for(let x=242;x<310;x+=8)box(x,y,6,4,'#62646e');
      for(const x of [234,312]){box(x,120,6,144,ink);for(let y=120;y<262;y+=12)for(let i=0;i<6;i++)box(x+i,y+6-i,1,6,'#f2b63f');}
      for(const [x,y] of [[122,171],[362,171],[154,242],[330,242]]){frame(x,y,68,18,ink,'#bf4c32');box(x+2,y+7,64,8,'#ff9a42');for(let i=0;i<11;i++)box(x+3+i*6,y+1,3,17,'#33303f');box(x+1,y+9,66,2,'#494655');live(t=>glow(x+34,y+9,46,22,'#ff7534',.35+.1*sin(t*3+x+y)));}
      envelope(room,(x,y)=>bricks(x,y,['#40283a','#7c4142','#8d4b44','#ab6350']));
      for(const x of [156,396])arch(x,9,48,42,0,'#51313e','#c97754',(u,v,q,j)=>box(u,v,q,1,j<16?'#f69454':j<28?'#ffc06a':'#6d5361'));
      for(const x of [156,396]){for(let i=0;i<5;i++)box(x-22+i*10,28-rnd(8),6,23,'#493b50');for(let i=-1;i<2;i++)box(x+i*12,11,2,40,ink);box(x-23,28,47,2,ink);}
      // Wordless banners.
      for(const x of [106,446]){box(x-12,8,25,3,ink);box(x-11,8,23,1,gold);frame(x-10,11,21,38,ink,'#b82c42');box(x-9,12,4,36,'#df5150');for(let i=0;i<9;i++)box(x-10+i,49+i/2,21-i*2,1,i<8?'#b82c42':ink);cog(x+1,29,7,0,woods.brass,6);}
      // Monumental boiler.
      shadow(193,94,166);oval(276,58,82,37,ink);frame(196,28,160,64,ink,'#4d5367');box(197,29,158,12,'#8f9da0');box(197,29,158,2,'#dfeae0');box(197,41,158,16,'#6b7885');box(197,57,158,13,'#53596e');box(197,70,158,20,'#393c54');
      for(const x of [196,236,310,350]){frame(x-3,22,9,71,ink,'#9d5542');box(x-2,23,2,68,'#f3a864');for(let y=27;y<90;y+=9)box(x+2,y,2,2,'#ffd18a');}
      for(const x of [216,335]){oval(x,72,14,14,ink);oval(x,72,12,12,'#8b4d43');oval(x,72,9,9,'#ff913b');oval(x,74,6,5,'#ffe47b');for(let i=-2;i<3;i++)box(x+i*4,62,2,20,ink);live(t=>glow(x,73,31,30,'#ff7d32',.65+.12*sin(t*8+x)));}
      dial(255,45,9,.7);dial(276,42,11,1.3);dial(297,45,9,-.5);
      pipe([[196,20],[72,20],[72,56]]);pipe([[356,20],[480,20],[480,56]]);pipe([[236,22],[236,5]],woods.steel,7);pipe([[316,22],[316,5]],woods.steel,7);steam(236,8);steam(316,8);
      live(t=>{cog(156,63,21,t*.7,woods.steel,10);cog(396,63,21,-t*.7,woods.steel,10);cog(185,82,10,-t*1.4+.3,woods.brass,8);cog(367,82,10,t*1.4+.3,woods.brass,8);});
      for(const x of [132,420]){shadow(x-9,94,18);frame(x-9,60,19,34,ink,'#68717e');oval(x,59,9,6,ink);oval(x,58,8,5,'#a6b4ae');box(x-7,61,4,31,'#b9c8bd');box(x-9,70,19,3,brass);box(x-9,84,19,3,brass);}
      barrel(36,94);
      // Punch clock with lever.
      shadow(73,94,22);frame(73,46,22,48,ink,'#985543');box(74,47,20,2,'#efaa67');dial(84,59,8,.35);frame(77,72,14,8,ink,'#ffe5a3');box(79,75,10,1,ink);line(94,70,99,58,ink,3);box(97,55,5,5,'#dd3e49');
      shelf(457,94,69,42,woods.steel,'jars');
      // Two conveyors, moving in opposite directions.
      for(const x of [48,360]){
        shadow(x,165,144);frame(x,143,144,18,ink,'#4d5667');box(x+1,144,142,2,'#a9b8b5');for(let i=0;i<8;i++){frame(x+3+i*18,153,12,12,ink,'#7a4b42');oval(x+9+i*18,154,5,5,ink);oval(x+9+i*18,154,4,4,'#c98a55');}
        frame(x+1,133,142,13,ink,'#2f3445');const s=x<200?1:-1;
        live(t=>{for(let i=0;i<18;i++){const u=((i*8+s*t*12)%144+144)%144;if(u<141)box(x+1+u,135,2,9,'#596171');}
          for(let i=0;i<4;i++){const u=((i*36+s*t*12)%144+144)%144;if(u>4&&u<124){box(x+u,130,18,11,ink);box(x+u+1,131,16,4,'#ffd27a');box(x+u+1,135,16,5,i%2?'#d5713e':'#a9b9b2');box(x+u+3,132,7,1,'#fff8c6');}}
        });
        for(const u of [x+54,x+91]){frame(u,111,9,37,ink,'#8d4d43');box(u+1,112,2,35,'#f3ac65');}frame(x+48,107,59,13,ink,'#6c7886');box(x+49,108,57,2,'#cbd8cd');
        live(t=>{const q=round(abs(sin(t*2.1+x))*9);frame(x+69,119,16,5+q,ink,'#b2bdb7');box(x+66,123+q,22,5,ink);box(x+67,124+q,20,2,'#efaa62');});
      }
      let y=table(49,237,70,17,woods.steel,1);line(58,y+4,75,y+13,'#eea55e',3);frame(81,y+3,15,8,ink,'#7a8791');cog(108,y+6,6,.2,woods.brass,6);
      y=table(409,237,70,17,woods.dark,1);openBook(430,y+7);openBook(451,y+7);box(448,y+4,3,4,'#3a3044');box(439,y+10,3,2,'#3a3044');candle(471,y+9);
      crate(170,237,20);barrel(36,261);barrel(515,261);
      const k=lectern(276,117,woods.red,64);
      for(const x of [253,299]){oval(x,k-1,7,6,ink);dial(x,k-2,6,x/170);}box(274,k-11,5,12,ink);
      ring(276,k-13,12,11,ink,4);ring(276,k-13,12,11,'#d74447',2);for(let i=0;i<5;i++)line(276,k-13,276+cos(i*TAU/5)*11,k-13+sin(i*TAU/5)*10,'#ed7254',2);oval(276,k-13,3,3,gold);
      for(const x of [255,263,289,297])live(t=>box(x,k+8,2,2,sin(t*4+x)>0?'#ffeb75':'#a83a42'));
      room.at=[[84,42],[440,200]];presence(276,94,'#ff9b57');dust(38,'#ff9f4b',30,76,522,262,16);
    }},

  { // IX · Last platform, where dreams spin their own shelter.
    ...full, skin:['#0b0d28','#171a3d','#25234c','#5a4a86','#c79bee'],mat:['#5a3c9b','#79ffef'],light:'#c990ff',
    leader:[11,4],
    notes:[[5,8,'Una maleta sin dueño contiene un pañuelo rojo y nieve intacta. El último tren llegó hace once años.'],
      [17,8,'Dentro del capullo pequeño suena una campana. Dos respiraciones le responden desde andenes distintos.']],
    block:[[2,5,2,2],[19,5,2,2],[6,5,2,1],[15,5,2,1],[4,8],[18,8],[1,10],[21,10],[10,4],[12,4],[1,9],[21,9]],
    paint(){
      F.metro(['#312e5d','#5a5a8b','#666699','#8387ae']);
      box(24,75,504,15,'#f1c751');for(let x=25;x<528;x+=6)for(let y=77;y<89;y+=5)box(x,y,3,2,'#ffeb9b');box(24,72,504,3,'#f5f3da');box(24,90,504,2,'#34315f');
      // Wing pattern set into the platform.
      const wing=(x,y,w,h,s,a,b,d)=>{for(let j=-h;j<=h;j++){const n=round(w*Math.sqrt(1-j*j/(h*h)));box(s<0?x-n:x,y+j,n,1,a);box(s<0?x-n+3:x,y+j,Math.max(0,n-3),1,b);if(j%5===0)box(s<0?x-n+8:x,y+j,Math.max(0,n-8),1,d);}};
      for(const s of [-1,1]){wing(276,171,82,32,s,'#b66ed3','#76509e','#a56abd');wing(276,220,56,27,s,'#58bfd2','#3a718f','#57a7af');oval(276+s*49,168,15,12,'#33244f');oval(276+s*49,168,12,9,'#ffa7d9');oval(276+s*49,168,7,5,'#594080');oval(276+s*32,222,11,8,'#263f62');oval(276+s*32,222,8,5,'#90fff0');}
      box(271,120,10,140,'#251f48');for(let y=125;y<258;y+=9){box(272,y,8,6,'#ba83d6');box(272,y,8,1,'#ffd8f4');}
      envelope(room,(x,y)=>{box(x,y,S,72,'#070a20');box(x,y,S,8,'#342e64');box(x,y+9,S,3,'#5ce7ed');box(x,y+63,S,9,'#17152f');});
      // Waiting train: warm windows, silver body, sleepers of light passing behind.
      const train=(x,w)=>{
        frame(x,14,w,49,ink,'#8493b6');box(x+2,16,w-4,3,'#eef4ff');box(x+2,43,w-4,5,'#e45ba6');box(x+2,43,w-4,1,'#ffb4df');box(x+2,49,w-4,11,'#596588');box(x+2,60,w-4,2,'#2f3253');
        for(let u=x+9;u<x+w-20;u+=36){if(((u-x-9)/36)%3===1){frame(u-2,20,24,42,ink,'#a8b8d0');frame(u,23,9,24,ink,'#ffe6a7');frame(u+10,23,9,24,ink,'#ffe6a7');box(u+9,21,1,40,ink);}
          else{frame(u-3,22,28,18,ink,'#d9e8ff');frame(u-1,24,24,14,'#4e5178','#ffd798');box(u,31,22,6,'#bc7ab0');box(u+3,29,6,8,'#74568e');box(u+13,29,6,8,'#74568e');line(u+1,31,u+7,25,'#fff9dc');}}
      };
      train(30,238);train(284,238);box(268,20,16,40,'#30304e');for(let y=21;y<58;y+=4)box(268,y,16,2,'#58567b');
      live(t=>{const q=t%9;if(q<2.2){const x=q*330-150;c.save();c.beginPath();c.rect(24,24,504,14);c.clip();c.globalAlpha=.35;box(x,24,70,14,'#fff');box(x+90,24,30,14,'#91fff2');c.restore();}
        for(let i=0;i<11;i++)glow(54+i*45,87,25,13,'#ffe08a',.18);});
      // Silk and cocoons.
      const silk=(x,y,a,b)=>{trace(bend(x,y,a,b,17,(a-x)*.2),'#d6b1ee66');};
      for(const x of [60,480])for(let i=0;i<9;i++)silk(x<276?30+i*9:522-i*9,8,x+(x<276?-1:1)*(i*3-14),119+rnd(5));
      const cocoon=(x,y,w,h,col,seedPhase)=>{
        shadow(x-w,y+h,2*w);oval(x,y,w+2,h+2,ink);oval(x,y,w,h,'#6a559d');oval(x-1,y,w-2,h-2,'#a783c9');oval(x-3,y-2,w-7,h-6,'#d6aee8');oval(x,y+2,Math.max(2,w-9),Math.max(3,h-10),'#4c4c94');
        for(let i=0;i<h/2;i++){const v=y-h+5+i*4,n=w*Math.sqrt(Math.max(0,1-(v-y)*(v-y)/(h*h)));line(x-n+2,v,x+n-3,v+(i%2?5:-3),i%3?'#f5d5f4':'#76589e');}
        live(t=>{const k=.5+.5*sin(t*1.8+seedPhase);glow(x,y+2,w*1.4,h*1.2,col,.4+.35*k);oval(x,y+4,Math.max(1,w/4),Math.max(2,h/4+k*2),col);box(x-1,y+2,2,2,'#fff');});
      };
      cocoon(72,141,21,25,'#70fff0',0);cocoon(480,141,21,25,'#ff86d5',2);
      for(const x of [145,361]){shadow(x,141,46);frame(x,121,46,8,ink,'#54ddda');box(x+1,122,44,1,'#dfffff');frame(x,130,46,7,ink,'#8c91b9');box(x+1,131,44,1,'#dce3ff');box(x+4,137,4,5,ink);box(x+38,137,4,5,ink);}
      // Suitcase, scarf and the bell cocoon.
      table(97,213,48,14,woods.neon);frame(121,184,23,18,ink,'#b26945');box(122,185,21,3,'#efac68');frame(128,180,10,5,ink,'#7e4b43');box(126,185,3,16,'#6c3e3e');box(137,185,3,16,'#6c3e3e');box(129,191,10,4,'#e83e4f');line(139,194,145,204,'#e83e4f',4);line(139,194,144,202,'#ff8a75');for(let i=0;i<7;i++)box(123+rnd(18),185+rnd(3),2,1,'#fff');
      table(408,213,48,14,woods.neon);cocoon(420,187,10,14,'#ffe28a',4);oval(420,188,5,5,ink);oval(420,187,4,4,gold);box(415,191,11,2,gold);box(420,193,1,3,'#fff0b0');line(420,173,420,165,'#f5d5f4');frame(440,194,12,8,ink,'#59d7dc');
      for(const x of [36,516]){frame(x-9,214,19,47,ink,'#373764');box(x-8,215,17,2,'#a5b0dd');screen(x-7,219,15,14,'#75fff0',1);box(x-6,237,13,2,'#ff75c9');frame(x-6,244,13,6,ink,'#5a4a86');box(x-4,246,9,1,'#70fff0');for(let i=0;i<3;i++)box(x-5+i*4,254,3,2,i%2?'#ff75c9':'#8c91b9');shadow(x-9,262,18);}
      for(const x of [168,384])neon(x-24,67,x+24,67,'#ff75c9',x);
      // The chrysalis that leads.
      const m=woods.neon;shadow(242,117,68);oval(276,110,33,8,ink);oval(276,108,32,7,m[2]);oval(276,106,28,5,'#7265a5');
      for(let i=0;i<8;i++){const a=i*TAU/8;trace(bend(276+cos(a)*30,108+sin(a)*6,276,76+(i%2)*8,-12,cos(a)*-12),'#c49be2',2);}
      cocoon(276,80,17,28,'#9ffff4',1);for(const s of [-1,1]){for(let j=0;j<14;j++)box(276+s*(12+j)-(s<0?3:0),65-j+round(j*j/20),4,14-j/2,j%3?'#dc84cc':'#ffc6ed');}
      live(t=>{for(let i=0;i<7;i++){const a=t*.35+i*TAU/7,x=276+cos(a)*(75+i*17),y=164+sin(a*1.7)*66,f=sin(t*13+i)>0?3:1;box(x-f,y,f,3,i%2?'#75fff0':'#ff9bdf');box(x+1,y,f,3,i%2?'#75fff0':'#ff9bdf');box(x,y,1,4,'#fff');}});
      room.at=[[132,174],[420,162]];presence(276,96,'#bfa1ff');dust(30,'#e6c5ff');
    }},

  { // X · Midnight consulting room above the rain.
    ...full, skin:['#130e27','#21173a','#3c2042','#86455b','#ef9b75'],mat:['#7c2e59','#ffb279'],light:'#ff9d92',
    leader:[11,3],
    notes:[[16,7,'Siete platos sobre la mesa. El séptimo no tiene polvo; alguien lo limpia y después niega haberlo hecho.'],
      [6,5,'La grabadora está en pausa. Entre dos frases sobre el tiempo, se oye una campana y nadie la menciona.']],
    block:[[15,6,4,1],[15,7,1,1],[17,7,2,1],[2,6,4,1],[2,5,2,1],[1,3,3,1],[19,3,3,1],[7,3],[15,3],[1,10],[21,10],[2,9,2,1],[19,9,2,1]],
    paint(){
      F.herring(['#2f1f45','#543551','#654058','#82506a']);
      rug(46,108,164,112,['#381b3f','#8b2e55','#d85a5c','#efb16d']);
      for(const [x,w] of [[127,38],[82,17],[172,17]]){diamond(x,164,w,w*.7|0,'#efb16d');diamond(x,164,w-3,(w*.7|0)-3,'#442252');diamond(x,164,w/2|0,w*.35|0,'#e7785d');diamond(x,164,w/4|0,w*.18|0,'#79c9b5');}
      rug(342,130,132,88,['#1c2d50','#35557a','#68a2a5','#eda07c']);
      rug(246,96,60,160,['#381b3f','#5c2c5b','#a94b65','#efb16d']);for(let y=112;y<250;y+=22){diamond(276,y,12,8,'#d8685d');diamond(276,y,6,4,'#efb16d');}
      envelope(room,(x,y)=>{box(x,y,S,72,'#462544');box(x+3,y+8,18,57,'#5b2e4d');box(x+3,y+8,1,57,'#8f4a5c');box(x+11,y+8,1,57,'#3c2042');box(x,y+50,S,15,'#392040');frame(x+3,y+53,18,9,'#271830','#6e3c4e');});
      // Panoramic night: moon, towers and rain.
      frame(105,6,342,51,ink,'#d47d68');box(107,8,338,2,'#ffc68c');box(109,10,334,43,'#16183f');box(109,28,334,25,'#292454');box(109,41,334,12,'#4c2d61');
      oval(327,26,14,14,'#544e80');oval(327,26,11,11,'#f8d9ad');oval(323,23,3,2,'#d9ae9a');oval(330,30,2,2,'#d9ae9a');
      for(let j=0;j<2;j++)for(let i=0;i<28;i++){const w=8+rnd(12),h=(j?8:15)+rnd(j?18:20),x=111+i*12,y=53-h,q=Math.min(w,442-x);box(x,y,q,h,j?'#101533':'#292a59');box(x,y,1,h,j?'#5259a0':'#494a80');for(let k=0;k<h/4;k++)if(!rnd(2))box(x+2+rnd(Math.max(1,q-4)),y+3+k*4,2,1,choose(['#ff76ab','#ffcf79','#65e6e4','#8a7be5']));}
      const rain=Array.from({length:65},()=>[110+rnd(331),rnd(40),rnd(5)]);
      live(t=>{for(const [x,y,s] of rain){const n=(y+t*(35+s*9))%39;box(x-n*.15,11+n,1,4,s?'#8eaccc88':'#e8efff');}glow(327,26,31,25,'#ffd0a0',.5);if(sin(t*3.1)>-.4)box(220,31,3,14,'#ff5caa');});
      for(const x of [190,276,362]){box(x-2,8,5,48,ink);box(x-1,9,2,46,'#d47d68');}
      for(const s of [-1,1])for(let j=0;j<54;j++){const x=s<0?101:432,w=20+round(sin(j*.16)*2);box(x,8+j,w,1,'#7b294f');for(let i=0;i<3;i++)box(x+2+i*7,8+j,3,1,'#bd4964');}box(96,5,360,4,ink);box(97,5,358,2,brass);
      for(const x of [150,233,319,404])shaft(x-18,79,36,96,20,'#8d9eff10');
      shelf(26,94,68,68,woods.dark,'idols');shelf(458,94,68,68,woods.dark,'mixed');
      for(const x of [180,372]){shadow(x-8,94,17);box(x-6,91,13,3,brass);box(x-1,58,3,34,ink);box(x,58,1,33,'#ffb875');for(let j=0;j<16;j++){const w=8+j*.7;box(x-w,43+j,w*2,1,ink);box(x-w+1,43+j,w*2-2,1,j%5===0?'#ffe1a0':'#d85e67');}live(t=>glow(x,62,39,34,'#ff9d5f',.6+.05*sin(t*5+x)));}
      // Couch, carpet cushions, analyst's chair and recorder.
      shadow(49,165,94);frame(49,141,95,23,ink,'#7c2c4d');box(50,137,93,14,ink);box(51,138,91,11,'#c04c60');box(51,138,91,2,'#fb8f78');for(let i=0;i<4;i++){box(56+i*22,143,17,1,'#8f3452');box(63+i*22,140,1,8,'#8f3452');}box(52,151,89,10,'#8f3452');for(let i=0;i<14;i++)box(54+i*6,153,3,1,'#efb16d');for(const x of [53,135]){box(x,161,5,5,ink);box(x+1,161,2,4,brass);}
      for(let j=0;j<27;j++)box(49+(j<3?3-j:0),117+j,30-j*.3-(j<3?6-2*j:0),1,ink);
      for(let j=0;j<24;j++)box(51+(j<2?2-j:0),119+j,26-j*.3-(j<2?4-2*j:0),1,j<2?'#fb8f78':j<7?'#d85d68':'#a43d59');
      for(const [x,v] of [[57,128],[65,128],[61,134],[70,133]]){box(x,v,2,2,'#6b2243');box(x,v,1,1,'#f28978');}frame(76,132,21,13,ink,'#efbd73');box(77,133,19,3,'#ffecb0');for(let i=0;i<4;i++)diamond(80+i*5,139,2,3,i%2?'#367c83':'#c84f55');
      frame(144,121,23,20,ink,'#704154');box(145,122,21,2,'#e78a67');shadow(144,141,23);frame(144,109,24,16,ink,'#4c4d72');box(145,110,22,2,'#b6bbd7');live(t=>{for(const x of [151,162]){oval(x,117,5,5,ink);oval(x,117,4,4,'#f3cfa1');line(x,117,x+cos(t*1.7)*3,117+sin(t*1.7)*3,'#8b3f55');}box(156,122,2,2,sin(t*4)>0?'#ff4d71':'#6d253e');});
      // The seven-place table.
      const y=table(361,189,94,35,woods.dark);box(364,y+3,88,29,'#f0d9c5');box(364,y+3,88,1,'#fff8df');for(let x=364;x<452;x+=4)box(x,y+32,2,3,'#e8c5b7');
      const plates=[[373,y+10],[392,y+8],[416,y+8],[440,y+10],[437,y+24],[415,y+25],[393,y+25]];plates.forEach(([x,v],i)=>{oval(x,v+1,7,5,'#7a5261');oval(x,v,7,4,i===6?'#fff':'#bfd4d3');oval(x,v,4,2,i===6?'#ffe0a0':'#7da6b3');box(x+8,v-3,1,6,'#847690');});candle(407,y+18,8);
      plant(36,261,2);plant(516,261,2);
      // Neon aquarium and a cabinet of small gods.
      for(const x of [49,457]){table(x,237,46,14,woods.dark,1);if(x<200){frame(x+4,200,38,23,ink,'#1c5c82');box(x+5,203,36,17,'#227f9a');box(x+5,203,36,1,'#a5fff1');box(x+6,218,34,2,'#d99b80');for(let i=0;i<4;i++)line(x+10+i*8,218,x+8+i*8,208+rnd(5),'#56d08a',2);live(t=>{glow(x+23,210,35,25,'#53edff',.5);for(let i=0;i<3;i++){const u=x+23+sin(t*.8+i*2)*13,v=207+i*4;box(u-2,v,5,2,i%2?'#ffbd66':'#ff72ad');box(u+(cos(t*.8+i*2)>0?-4:3),v-1,2,4,'#ffe0a0');}});}else for(let i=0;i<4;i++)idol(x+8+i*10,216,i);}
      const k=lectern(276,94,woods.dark,58);openBook(276,k+2);for(const [x,i] of [[251,4],[260,1],[292,3],[301,0]])idol(x,k+2,i);
      // A sphinx-like paperweight watches over the notebook.
      oval(276,k-12,9,6,ink);oval(276,k-12,8,5,'#d89a4e');box(280,k-23,8,11,ink);box(281,k-22,6,9,'#ffd772');box(279,k-24,10,3,'#5d93a2');box(284,k-19,1,1,ink);line(268,k-12,262,k-20,'#ffd772',2);
      room.at=[[393,172,29],[156,104]];presence(276,70,'#ff8fb5');dust(20,'#ffc9ae');
    }},

  { // XI · Server garden without a central trunk.
    top:'95543333333333333334459',bot:'089aaaaaaaaaaaaaaaaaa90',
    skin:['#071c25','#0e2b33','#123b3e','#287264','#76e6a4'],mat:['#b85f39','#cfff72'],light:'#a5ff82',
    leader:[11,4],
    notes:[[6,6,'La tarjeta abre a las 21:04. A las 21:05 pide otra razón. En el reverso, cien nombres han hecho un mapa.'],
      [17,6,'Un respirador comparte cable con las puertas. Alguien lo ha rodeado de cinta: «No cortar por un símbolo».']],
    block:[[5,3,2,1],[8,3],[14,3,2,1],[18,3],[16,6],[3,7,2,2],[19,8,1,2],[7,9],[15,9],[10,4],[12,4],[2,9],[20,10],[5,6]],
    paint(){
      F.soil(['#16413f','#1f554b','#2a6b56','#4c9b68']);
      const slab=(x,y,w,h)=>{box(x+2,y+4,w,h,'#0a262f88');for(let i=0;i<h;i++){const q=i<5?5-i:i>h-6?i-h+6:0;box(x+q,y+i,w-2*q,1,i<2?'#bce7aa':i>h-4?'#285554':'#5e8c79');}for(let i=0;i<w*h/110;i++)box(x+7+rnd(w-16),y+5+rnd(h-11),4+rnd(6),1,choose(['#7da889','#487a70','#8ab792']));};
      slab(210,74,132,56);slab(238,122,76,65);slab(249,184,54,80);slab(94,124,132,58);slab(326,124,134,58);slab(142,178,90,54);slab(318,178,80,64);slab(52,164,82,68);slab(430,162,72,86);
      const cols=['#f27d4d','#e5dd58','#5be5bf','#dd71b0','#62a9ed'];
      const roots=[[276,112,54,142,55],[276,112,503,134,44],[276,112,90,228,70],[276,112,462,238,30],[276,112,156,81,30],[276,112,386,82,35],[108,184,170,238,20],[170,238,369,235,18],[369,235,470,193,-30],[108,184,144,152,-10],[144,152,204,89,-22],[408,152,354,83,-14],[204,246,330,192,-45]];
      const paths=roots.map(([a,b,d,e,s],i)=>bend(a,b,d,e,s,i%2?35:-35));
      envelope(room,(x,y,i)=>{
        box(x,y,S,72,'#123740');for(let j=0;j<6;j++){box(x+2,y+8+j*10,20,8,'#1c4c50');box(x+2,y+8+j*10,20,1,'#347970');}
        if(i%3===0){box(x+10,y,4,66,'#0a242e');box(x+11,y,1,66,'#4bb98d');}
        for(let j=0;j<4;j++){const u=x+rnd(22),l=10+rnd(27);box(u,y+7,2,l,'#246350');for(let k=0;k<l;k+=5)box(u-1+(k%2)*2,y+8+k,3,2,choose(['#4ba568','#76cf74']));}
      });
      paths.forEach((p,i)=>{const col=cols[i%5];trace(p,'#09222d',8,3);trace(p,'#0f2938',7);trace(p,col,4);trace(p,'#ffffff77',1,-1);const [ex,ey]=p[p.length-1];frame(ex-5,ey-5,11,11,ink,'#6f9d85');box(ex-4,ey-4,9,2,'#d4f0b0');box(ex-2,ey-1,5,4,ink);box(ex-1,ey,3,2,col);p.forEach(([x,y],n)=>{if(n%31===12){oval(x,y,5,4,ink);oval(x,y,3,2,'#bce5c4');}});});
      live(t=>paths.forEach((p,i)=>{for(let k=0;k<2;k++){const n=floor((t*27+i*51+k*p.length/2)%p.length),[x,y]=p[i%2?n:p.length-1-n];glow(x,y,9,8,cols[i%5],.9);box(x-1,y-1,3,3,'#fffbe0');}}));
      for(const [x,h,col] of [[121,50,'#a1ff79'],[144,59,'#67efd3'],[193,48,'#ffc35e'],[337,53,'#67efd3'],[360,60,'#ef9adb'],[433,46,'#a1ff79']]){rack(x,94,22,h,col);for(let i=0;i<4;i++){const u=x+rnd(20),v=94-h-1;for(let j=0;j<5;j++){box(u+round((i-1.5)*j),v-j+round(j*j/4),2,2,j%2?'#80d269':'#33845a');}}}
      screen(228,18,34,26,'#ffd75f',1);screen(290,14,36,28,'#75ffd0',0);screen(385,20,36,27,'#ff97c8',2);screen(172,12,40,25,'#7fc7ff',2);screen(95,30,24,22,'#a6ff76',0);
      // Card gate.
      shadow(121,166,47);frame(121,126,13,40,ink,'#46636c');box(122,127,2,38,'#bfe1c8');frame(145,136,22,30,ink,'#4b706b');box(146,137,20,2,'#d4f0b0');frame(148,142,16,10,ink,'#17353d');for(let i=0;i<3;i++)box(133,137+i*9,13,3,i===1?'#f4b44e':'#90b5aa');live(t=>{const on=floor(t)%4<2;box(151,145,10,4,on?'#a8ff70':'#ff5468');glow(156,148,20,16,on?'#a8ff70':'#ff5468',.5);});frame(150,155,12,7,ink,'#fbe192');box(152,157,4,2,'#ee7565');
      // Respirator; its lungs move at an unhurried human rhythm.
      shadow(384,166,47);frame(385,121,46,45,ink,'#b9cec5');box(386,122,44,3,'#fff');box(386,154,44,11,'#638986');screen(389,128,17,17,'#ff879e',0);
      live(t=>{const q=round((sin(t*1.5)+1)*4);frame(410,128,17,25,ink,'#284f5c');box(412,150-10-q,13,11+q,'#83e6e2');for(let i=0;i<3;i++)box(412,141-q+i*4,13,1,'#d8fff1');});trace(bend(420,154,438,164,10,14),'#fff1bf',3);for(let i=0;i<6;i++)box(386+i*8,149,5,3,i%2?ink:'#ffd459');
      // Organic nodes, half planters and half routers.
      const node=(x,y,w,k)=>{shadow(x-w,y,2*w);oval(x,y-7,w,8,ink);oval(x,y-8,w-1,7,'#31595b');oval(x,y-12,w-1,7,ink);oval(x,y-13,w-2,6,'#6f9d85');oval(x,y-13,w-6,4,'#2b3646');for(let i=0;i<w/6;i++)plant(x-w+9+i*10,y-10,(i+k)%3,0);live(t=>{for(let i=0;i<w/4;i++)box(x-w+4+i*8,y-5,3,1,sin(t*3+i+k)>0?cols[k%5]:'#23424b');});};
      node(96,211,22,1);node(468,236,11,4);node(180,237,11,0);node(372,237,11,3);node(60,236,11,2);node(491,261,10,0);
      for(let i=0;i<14;i++){const x=45+rnd(460),y=90+rnd(158);oval(x,y,3,1,'#18453e');box(x-1,y-4,2,4,'#d4d8a4');oval(x,y-5,3,2,choose(['#eb8464','#cfec70','#dd7db4']));}
      // Tangled hub: many entries, no trunk.
      shadow(243,117,66);oval(276,106,31,11,ink);oval(276,104,30,10,'#29555b');oval(276,102,26,7,'#6b9e7b');
      for(let i=0;i<11;i++){const a=i*TAU/11,p=bend(276+cos(a)*29,105+sin(a)*8,276+cos(a*2+1)*12,77+sin(a*3)*8,-20,cos(a)*20);trace(p,ink,5);trace(p,cols[i%5],3);trace(p,'#ffffff77');}
      live(t=>{for(let i=0;i<7;i++){const a=i*TAU/7+sin(t*.4)*.3,x=276+cos(a)*13,y=80+sin(a)*13,k=.5+.5*sin(t*2+i);oval(x,y,5,5,ink);oval(x,y,4,4,cols[i%5]);box(x-2,y-2,2,2,'#fff9d5');glow(x,y,14,14,cols[i%5],.3+k*.4);}oval(276,80,6,6,ink);oval(276,80,5,5,'#e4ffb1');});
      room.at=[[156,121],[396,116]];presence(276,92,'#caff7a');dust(34,'#c6ff93');
    }},

  { // XII · The starter core. The city is under the glass and already moving.
    top:'99543333333333333334599',bot:'0089aaaaaaaaaaaaaaa9800',
    skin:['#080915','#141526','#22182a','#842840','#ff6656'],mat:['#a51f3a','#fff0dc'],light:'#ff796f',
    leader:[11,4],
    notes:[[6,6,'El freno está detrás de un cristal. Marcas pequeñas rodean la palanca: varias manos han ensayado la distancia.'],
      [17,8,'La bici mojada muestra tres minutos menos. En el sillín, una venda conserva la forma de una rodilla.']],
    block:[[10,3,3,1],[10,4],[12,4],[5,3,2,1],[16,3,2,1],[4,3],[18,3],[5,6],[16,8],[18,8],[3,8],[19,6],[7,3],[15,3]],
    paint(){
      // City far below, printed under a dark glass deck.
      box(0,0,BW,BH,'#0d1026');
      for(let y=74;y<268;y+=16)for(let x=8;x<BW;x+=20){const w=8+rnd(8),h=7+rnd(6);box(x,y,w,h,choose(['#1b2243','#202449','#18253f']));box(x,y,w,1,'#35406e');for(let i=0;i<3;i++)box(x+1+rnd(w-2),y+2+rnd(h-3),1,1,choose(['#ff8a68','#ffe2a2','#78a9d9']));}
      box(0,0,BW,BH,'#0d102666');
      const roads=[[40,96,512,96],[30,144,520,144],[60,208,490,208],[120,72,120,262],[216,72,216,262],[336,72,336,262],[432,72,432,262]];
      for(const [a,b,d,e] of roads){line(a,b,d,e,'#3d2745',4);line(a,b+1,d,e+1,'#7d3c50');}
      live(t=>roads.forEach(([a,b,d,e],i)=>{for(let k=0;k<5;k++){let f=(t*(.09+i*.012)+k/5)%1;if(i%2)f=1-f;const x=a+(d-a)*f,y=b+(e-b)*f;box(x,y,a===d?2:5,a===d?5:2,i%2?'#ff4e59':'#ffe4b5');}}));
      for(let y=72;y<264;y+=48)for(let x=36;x<520;x+=48){box(x,y,48,1,'#596080aa');box(x,y,1,48,'#596080aa');box(x-1,y-1,3,3,'#a3adc4');line(x+7,y+20,x+20,y+7,'#9eb3df2a',2);}
      // Solid approach with chevrons pointing nowhere but forward.
      box(243,118,66,146,'#060713');box(245,118,62,146,'#dcd7d9');box(249,118,54,146,'#302b3d');
      for(let y=130;y<266;y+=20)for(let i=0;i<20;i++){box(276-i,y+i/1.7,2,5,'#a52c43');box(276+i,y+i/1.7,2,5,'#a52c43');}
      live(t=>{const q=floor(t*7)%8,y=250-q*17;for(let i=0;i<20;i++){box(276-i,y+i/1.7,2,4,'#ff705a');box(276+i,y+i/1.7,2,4,'#ff705a');}});
      frame(188,72,176,51,ink,'#4a4657');box(189,73,174,43,'#686374');box(189,115,174,2,'#ff6a5c');box(189,118,174,4,'#9d2b40');for(let x=190;x<360;x+=29){box(x,73,1,42,'#413c50');}for(let i=0;i<4;i++)ring(276,98,37+i*13,13+i*5,i%2?'#9d3b4b':'#aaa1a5',2);
      envelope(room,(x,y,i)=>{box(x,y,S,72,'#292739');frame(x+1,y+7,22,58,'#11121f','#363247');box(x+2,y+8,20,1,'#77677b');box(x+2,y+42,20,22,'#292637');for(let j=0;j<3;j++)box(x+5,y+47+j*5,14,2,'#151522');if(i%2)box(x+11,y+10,2,26,'#d23c50');});
      // Angular panes looking towards other towers.
      const pane=(x,w)=>{for(let j=0;j<43;j++){const q=round(abs(j-18)*.25);box(x+q-2,9+j,w-2*q+4,1,ink);box(x+q-1,9+j,w-2*q+2,1,'#be4452');box(x+q,9+j,w-2*q,1,j<15?'#171c44':j<30?'#3b2758':'#783750');}for(let i=0;i<w/10;i++){const h=9+rnd(20),u=x+7+i*8;if(u<x+w-14){box(u,51-h,7,h,'#111631');for(let k=3;k<h;k+=4)box(u+2+rnd(3),51-h+k,2,1,choose(['#ff786a','#ffd0a0','#9ba9ff']));}}line(x+14,34,x+26,14,'#ffffff44',2);};
      pane(100,68);pane(178,62);pane(312,62);pane(384,68);
      // Central engine rises through the wall.
      shadow(241,95,70);frame(239,0,74,95,ink,'#565064');box(241,2,4,91,'#dcd2ce');box(307,2,4,91,'#2f2a40');frame(249,5,54,83,ink,'#11152d');for(const y of [8,79]){frame(245,y,62,7,ink,'#bc344d');box(246,y+1,60,1,'#ff9c78');}
      live(t=>{
        for(let i=0;i<5;i++){const y=17+(i*15+t*24)%60;box(255,y,42,2,'#78283d');box(261,y+1,30,2,'#ff6859');}
        const w=8+round(sin(t*8)*2);glow(276,45,45,49,'#ff505d',.75);box(276-w/2-2,14,w+4,66,'#fd5361');box(276-w/2,14,w,66,'#ffb282');box(274,14,4,66,'#fffbe1');
        for(let i=0;i<3;i++){const y=26+i*18+sin(t*2+i)*2;ring(276,y,23,5,ink,3);ring(276,y,23,5,'#ff8d70');const a=t*(1.4+i*.3)*(i%2?-1:1);oval(276+cos(a)*23,y+sin(a)*5,2,2,'#fff4c4');}
      });
      for(const [x,h] of [[97,48],[121,57],[144,48],[385,48],[408,57],[433,48],[169,40],[361,40]])rack(x,94,22,h,'#ff827a');
      for(const [x,w] of [[190,37],[325,37]])screen(x,57,w,27,'#ff8071',x<276?0:2);
      // Emergency brake pedestal.
      shadow(121,166,47);frame(121,142,46,24,ink,'#504d60');box(122,143,44,3,'#c9c2c8');for(let i=0;i<6;i++)for(let j=0;j<7;j++)box(124+i*7+j,158-j,1,5,i%2?'#ffd15b':'#23212f');
      frame(145,116,22,29,ink,'#9a273f');box(146,117,20,2,'#ff806f');box(149,125,14,15,'#301c30');line(156,138,163,115,ink,6);line(157,138,164,115,'#d9ddd8',3);oval(163,113,6,5,ink);oval(163,112,5,4,'#ff3f53');box(160,109,3,2,'#ffc4a7');frame(124,126,17,17,ink,'#73535b');dial(132,134,6,.8);
      // Courier's bicycle, held on a charging stand.
      shadow(385,213,69);frame(384,205,71,8,ink,'#4d4a61');box(385,206,69,1,'#a4a4b7');for(const x of [398,440]){oval(x,198,12,12,ink);oval(x,198,10,10,'#8b92a0');oval(x,198,8,8,'#292b42');for(let i=0;i<8;i++)line(x,198,x+cos(i*TAU/8)*8,198+sin(i*TAU/8)*8,'#b5bcc4');oval(x,198,2,2,'#fff0ce');}
      for(const [a,b,d,e] of [[398,198,413,177],[413,177,432,178],[432,178,440,198],[413,177,419,198],[419,198,432,178],[398,198,419,198],[432,178,429,168]]){line(a,b-1,d,e-1,ink,5);line(a+1,b,d+1,e,'#ef4356',3);line(a+1,b,d+1,e,'#ff9a80');}line(423,168,435,166,'#f8e1c1',3);box(407,172,13,4,ink);box(408,172,11,2,'#f8e1c1');frame(383,176,19,16,ink,'#36b7ad');box(384,177,17,3,'#a6ffe4');box(424,174,7,4,'#f1e1d4');
      live(t=>{const f=t*.8%1;box(406+sin(t)*8,202+f*8,2,2,'#8fd4ff');box(435,204+(f+.4)%1*7,1,3,'#8fd4ff');});
      // Side control pylons.
      for(const [x,y,k] of [[84,213,1],[468,165,0]]){shadow(x-10,y,21);frame(x-10,y-32,21,32,ink,'#4b485b');box(x-9,y-31,19,2,'#e5d8cf');screen(x-9,y-28,19,17,'#ff7868',k);box(x-7,y-7,15,2,'#d23c50');}
      for(const [a,b,d,e] of [[50,108,50,196],[498,108,498,196]])neon(a,b,d,e,'#ff4f62',a);
      // Starter altar: a white plinth and an untouchable red seed.
      const k=lectern(276,117,woods.white,62);box(248,k+2,56,3,'#ff5a60');
      live(t=>{const y=k-14+round(sin(t*2)*2);glow(276,y,32,29,'#ff475d',.8);diamond(276,y,12,14,ink);diamond(276,y,10,12,'#c72848');diamond(276,y-2,7,8,'#ff755f');diamond(275,y-4,3,4,'#fff0cb');for(const s of [-1,1]){const q=17+round(sin(t*3)*2);box(276+s*q-1,y-7,3,15,'#ede2d9');box(276+s*(q-2)-1,y-9,5,3,'#ede2d9');box(276+s*(q-2)-1,y+7,5,3,'#ede2d9');}});
      room.at=[[156,103],[420,160]];presence(276,94,'#ff6c70');dust(36,'#ff947a',50,76,500,262,20);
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
    room=plans[id];motion=[];seed=9173+id*3571;
    room.paint();doorway(room);finish(room);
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
  window.Halls={maps,draw};
})();
