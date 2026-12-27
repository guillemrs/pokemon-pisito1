/* Fondos de combate estilo Pokémon Añil / 5.ª generación NDS:
   cielos luminosos en capas, horizontes detallados por región, suelo en perspectiva y plataformas biseladas. */
(() => {
  'use strict';
  const P={
    town:    {sky:['#2f7be0','#4fa0f2','#7bc2fa','#b2e0fc','#dff4ff'],far:'#699bc4',mid:'#3f7c8e',near:'#215b42',leaf:'#337d52',ground:['#9ed462','#89c452','#76b446','#62a03c','#508c32'],plat:['#c8ec82','#84c44e','#4b8434','#284d22']},
    bosque:  {sky:['#1e4a44','#2e6858','#488a6a','#74b282','#a8d4a0'],far:'#275246',mid:'#1c4036',near:'#122d26',leaf:'#2b6446',ground:['#6ca84c','#589644','#48863c','#3a7434','#2d5e2b'],plat:['#98cc6a','#5ea048','#346832','#1d3e20']},
    desierto:{sky:['#3a82d8','#68aee8','#a2d0ec','#dce8da','#fae8be'],far:'#d8b07c',mid:'#c69458',near:'#a6723e',leaf:'#c89650',ground:['#f8df9c','#eed084','#e2be70','#d2aa5e','#bd944c'],plat:['#fff2c4','#edc674','#b47e40','#6e4822']},
    fungi:   {sky:['#0b0a1e','#121232','#1a1a46','#24245c','#323074'],far:'#201e4a',mid:'#18163a',near:'#110e28',leaf:'#2c2858',ground:['#3c3664','#332d56','#2b254a','#231d3e','#1b1632'],plat:['#6ce4d0','#348c9c','#1f4e68','#12223c']},
    cielo:   {sky:['#2d6cd8','#4e94ec','#7ebcf8','#b8dcfb','#f6eed8'],far:'#b4d0f6',mid:'#98b8ec',near:'#7290d4',leaf:'#d8e6fc',ground:['#f8faff','#eaeffc','#dae3f8','#c6d4f2','#b0c2e8'],plat:['#ffffff','#f4e6b4','#c8aa68','#7e6a3a']},
    bronce:  {sky:['#5c2c46','#92444c','#c86a4c','#eb9e5c','#fad282'],far:'#824648',mid:'#5e323c',near:'#3e2232',leaf:'#744042',ground:['#c89a6a','#b6885a','#a4784e','#926844','#7c5638'],plat:['#e6c08a','#b88856','#784c34','#40261e']},
    prisma:  {sky:['#0a0826','#161046','#2a1668','#4e2084','#843096'],far:'#281658',mid:'#1c1042',near:'#120a2e',leaf:'#3a2070',ground:['#3c367c','#322c6c','#2a245e','#221c50','#1a1442'],plat:['#68f4ff','#4858be','#28286a','#141238']},
    sala:    {sky:['#1e2242','#2b325c','#3a4476','#4d5890','#626ea8'],far:'#444d78',mid:'#313960',near:'#212746',leaf:'#525d8c',ground:['#828ab4','#727aa4','#646c96','#565e88','#474f76'],plat:['#cad4f2','#8b96c4','#4e5884','#282f4e']}
  };
  const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const night=h=>'#'+hex(h).map((v,i)=>Math.round(v*[.36,.44,.76][i]).toString(16).padStart(2,'0')).join('');

  function paint(g,w,h,place,dark){
    let S=P[place]||P.town,seed=place?place.length*977+3:5;
    const rnd=n=>{seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)};
    const indoor=place==='sala'||place==='fungi'||place==='prisma';
    if(dark&&!indoor)S=Object.fromEntries(Object.entries(S).map(([k,v])=>[k,Array.isArray(v)?v.map(night):night(v)]));
    const box=(x,y,a,b,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))};
    const disc=(x,y,a,b,k)=>{for(let j=-b;j<=b;j++){const n=Math.round(a*Math.sqrt(Math.max(0,1-(j/(b+.4))**2)));box(x-n,y+j,n*2+1,1,k)}};
    const sc=h/116,HZ=Math.round(h*.43);

    // 1. Cielo luminoso con bandas suaves estilo Gen 5
    const bands=(list,y,H,ease)=>{
      list.forEach((k,i)=>{
        const a=y+H*ease(i/list.length),b=y+H*ease((i+1)/list.length);
        box(0,a,w,b-a+1,k);
        if(i)for(let x=0;x<w;x+=8)box(x+(i%2)*4,a-1,4,1,k);
      });
    };
    bands(S.sky,0,HZ,x=>x);

    // Resplandor solar / lunar y nubes volumétricas
    if(!indoor){
      const gx=dark?w*.48:w*.72,gy=dark?16*sc:HZ-6*sc;
      const halo=g.createRadialGradient(gx,gy,2,gx,gy,(dark?32:64)*sc);
      halo.addColorStop(0,dark?'rgba(216,232,255,0.34)':'rgba(255,250,224,0.40)');
      halo.addColorStop(1,'rgba(255,255,255,0)');
      g.fillStyle=halo;g.fillRect(0,0,w,HZ);
      if(dark){
        for(let i=0;i<56;i++)box(rnd(w),rnd(HZ-14),1,1,i%5===0?'#fff8d0':i%2?'#a8c4ff':'#ffffff');
        disc(w*.48,16*sc,8*sc,8*sc,'#fff6cc');disc(w*.48+3.5*sc,14*sc,7*sc,7*sc,S.sky[0]);
      }else if(place!=='bosque'){
        for(let i=0;i<8;i++){
          const cx=rnd(w),cy=(7+rnd(22))*sc,cw=(16+rnd(20))*sc;
          disc(cx,cy+2.5*sc,cw*.56,3.5*sc,S.sky[2]);
          disc(cx-cw*.22,cy+1*sc,cw*.34,3.2*sc,'#eef7ff');
          disc(cx+cw*.22,cy+1*sc,cw*.32,2.8*sc,'#eef7ff');
          disc(cx,cy-1*sc,cw*.4,3.6*sc,'#ffffff');
        }
      }
    }

    const hills=(base,amp,k,f,ph=0)=>{
      const b=base*sc,A=amp*sc;
      for(let x=0;x<w;x++){
        const v=Math.round(Math.sin(x*f+ph)*A*.62+Math.sin(x*f*2.3+ph)*A*.38);
        box(x,b-v,1,HZ-b+v+1,k);
      }
    };

    // 2. Horizonte característico de cada región
    if(place==='bosque'){
      for(const [k,hi,n,s] of [[S.far,S.sky[3],16,1*sc],[S.mid,S.leaf,12,1.35*sc],[S.near,S.leaf,8,1.8*sc]]){
        for(let i=0;i<n;i++){
          const x=(i+.5)*w/n+rnd(8)-4;
          box(x-2*s,0,4*s,HZ,k);
          for(let j=0;j<5;j++){const cx=x+rnd(22)-11,cy=rnd(15*s);disc(cx,cy,9*s,6*s,k);if(j%2===0)disc(cx-2,cy-2,5*s,3*s,hi)}
        }
      }
      g.save();g.globalAlpha=dark?.08:.16;g.fillStyle=dark?'#98c4ff':'#fff6b8';
      for(const bx of [w*.18,w*.52,w*.8]){g.beginPath();g.moveTo(bx,0);g.lineTo(bx+22,0);g.lineTo(bx-8,HZ+26);g.lineTo(bx-30,HZ+26);g.fill()}
      g.restore();
    }else if(place==='desierto'){
      hills(38,6,S.far,.022,1);
      for(const [x,n] of [[w*.2,20*sc],[w*.35,14*sc],[w*.85,17*sc]]){
        for(let j=0;j<n;j++){box(x-j*1.4,HZ-n+j-3,j*1.4,1,S.sky[4]);box(x,HZ-n+j-3,j*1.4,1,S.near)}
      }
      hills(44,3.5,S.mid,.042,2);
    }else if(place==='fungi'){
      for(let x=0;x<w;x+=6)box(x,0,6,(6+rnd(12))*sc,S.near);
      for(let i=0;i<14;i++){
        const x=(i+.5)*w/14+rnd(9),H=(12+rnd(24))*sc,r=(5+rnd(6))*sc;
        const k=[['#167878','#48e0c8','#ccfff4'],['#944218','#f49034','#ffe49c'],['#5c2880','#b868e0','#f4c8ff']][i%3];
        const gl=g.createRadialGradient(x,HZ-H-2,1,x,HZ-H-2,r*3);
        gl.addColorStop(0,k[1]+'55');gl.addColorStop(1,k[1]+'00');
        g.fillStyle=gl;g.fillRect(x-r*3,HZ-H-r*3,r*6,r*6);
        box(x-1.5,HZ-H,3,H,'#b4a4b0');
        for(let j=0;j<r;j++){const n=Math.sqrt(1-((r-j)/r)**2)*r*1.4;box(x-n,HZ-H-r+j,n*2,1,j<r*.5?k[1]:k[0])}
        box(x-r*.55,HZ-H-r+2,2.5,1.5,k[2]);
      }
    }else if(place==='bronce'){
      hills(41,5,S.far,.025,1);
      for(let i=0;i<18;i++){
        const x=i*w/18,H=(12+rnd(18))*sc;
        box(x,HZ-H,w/18+1,H,i%2?S.far:S.mid);
        box(x,HZ-H,w/18+1,1,S.sky[3]);
        if(i%3===0){
          box(x+4,HZ-H-16*sc,5,17*sc,S.near);
          disc(x+10,HZ-H-20*sc,7*sc,3.5*sc,S.sky[2]);disc(x+18,HZ-H-25*sc,9*sc,4*sc,S.sky[3]);
        }
        for(let j=0;j<3;j++)box(x+2+j*5,HZ-H+5+rnd(6),2.5,3.5,'#ffe078');
      }
    }else if(place==='prisma'){
      for(let i=0;i<24;i++){
        const x=i*w/24,H=(16+rnd(34))*sc,col=i%3===0?'#f048b0':i%3===1?'#44ecff':'#8a68ff';
        box(x,HZ-H,w/24+1,H,i%2?S.far:S.mid);
        box(x,HZ-H,w/24+1,1.5,col);
        for(let j=0;j<9;j++)box(x+1+rnd(Math.max(1,w/24-2)),HZ-H+3+rnd(Math.max(1,H-5)),2,1.5,['#ff68c0','#58f0ff','#ffe068'][rnd(3)]);
      }
    }else if(place==='sala'){
      for(let y=2;y<HZ;y+=8)for(let x=(y%2)*8;x<w;x+=17){box(x,y,16,1,S.far);box(x,y,1,7,S.far)}
      for(let i=0;i<7;i++){
        const x=(i+.5)*w/7;
        if(i%2){
          const vw=12*sc,vh=34*sc;
          box(x-vw,8*sc,vw*2,vh,S.near);disc(x,10*sc,vw,8*sc,S.near);
          for(let y=6*sc;y<40*sc;y+=5*sc)for(let q=-vw+3;q<vw-3;q+=5*sc)box(x+q,y,4*sc,4*sc,['#e84c52','#3e84e0','#f4c842','#40b484'][Math.abs(Math.round(q+y+i))%4]);
          g.save();g.globalAlpha=.14;g.fillStyle='#a8c8ff';
          g.beginPath();g.moveTo(x-vw,40*sc);g.lineTo(x+vw,40*sc);g.lineTo(x+vw*2,HZ+20);g.lineTo(x-vw*2,HZ+20);g.fill();g.restore();
        }else{
          box(x-7*sc,0,14*sc,HZ,'#96a0cc');box(x-7*sc,0,3.5*sc,HZ,'#d0d8f6');box(x+3.5*sc,0,3.5*sc,HZ,'#68729e');
          box(x-9*sc,HZ-6*sc,18*sc,6*sc,'#646e9a');box(x-9*sc,3*sc,18*sc,5*sc,'#646e9a');
        }
      }
    }else{
      hills(31,10,S.far,.021,0.8);
      hills(39,7,S.mid,.038,2.1);
      if(place==='cielo'){
        for(let i=0;i<7;i++){
          const x=(i+.5)*w/7+rnd(8);
          box(x-2.5,24*sc+rnd(7),6,30*sc,'#f8fbff');box(x-5,23*sc,11,3.5,'#f4d068');box(x+1,26*sc,2.5,28*sc,S.mid);
        }
      }
      for(let i=0;i<36;i++){
        const x=i*w/35,r=(5+rnd(5))*sc,cy=HZ-3*sc-rnd(4);
        disc(x,cy,r+3.5,r,place==='cielo'?'#f8fbff':S.near);
        if(place!=='cielo')disc(x-1.5,cy-2.5,r,Math.max(2,r-2.5),S.leaf);
      }
      if(place==='town'){
        // Silueta de la torre del campanario y casas entramadas de Valdálamo
        const tx=w*.47,tw=14*sc,th=30*sc;
        box(tx-tw/2,HZ-th,tw,th,dark?'#3d3d64':'#7882a0');box(tx-tw/2+1,HZ-th,tw*.35,th,dark?'#545888':'#a0aac4');
        for(let j=0;j<11*sc;j++)box(tx-(tw*.6)+j*.65,HZ-th-j,tw*1.2-j*1.3,1,dark?'#262448':'#3d4f7c');
        box(tx-2.5*sc,HZ-th+7*sc,5*sc,6*sc,dark?'#ffd966':'#2c3858');
        for(const rx of [.11,.56]){
          const a=Math.round(w*rx),hw=24*sc,hh=15*sc;
          box(a,HZ-hh,hw,hh,dark?'#525072':'#ebe0c8');
          box(a,HZ-hh,hw,2.5,dark?'#3c3a56':'#cbb99a');
          box(a+hw/2-1,HZ-hh,2.5,hh,dark?'#323048':'#6e503c');
          for(let j=0;j<9*sc;j++)box(a-2.5+j,HZ-hh-j,hw+5-j*2,1,dark?'#3a2444':'#a6463a');
          box(a+4*sc,HZ-hh+4*sc,4.5*sc,4.5*sc,dark?'#ffd868':'#5478a8');
          box(a+hw-8.5*sc,HZ-hh+4*sc,4.5*sc,4.5*sc,dark?'#ffd868':'#5478a8');
        }
      }
    }

    // 3. Suelo en perspectiva estilo Pokémon Añil / BW2
    bands(S.ground,HZ,h-HZ,x=>x*x*.72+x*.28);
    box(0,HZ,w,1.5,S.near);
    for(let i=0;i<78;i++){
      const y=HZ+5+rnd(Math.max(1,h-HZ-7)),n=1+Math.floor((y-HZ)/(18*sc)),x=rnd(w);
      box(x,y,n*2+1,1,S.plat[1]);
      if(place==='town'||place==='bosque')box(x+1,y-n,1,n,S.plat[1]);
    }
    const fy=Math.round(h*.59),py=Math.round(h*.93),fa=Math.round(52*sc),fb=Math.round(10*sc),pa=Math.round(68*sc),pb=Math.round(13*sc);
    if(place==='town'&&!dark){
      for(let i=0;i<18;i++){
        const fx=rnd(w),gy=HZ+6+rnd(Math.max(1,h-HZ-12));
        if(Math.abs(fx-w*.735)<fa&&Math.abs(gy-fy)<fb*1.5)continue;
        if(Math.abs(fx-w*.24)<pa&&Math.abs(gy-py)<pb*1.5)continue;
        box(fx,gy,2,1.5,i%2?'#fff6a0':'#ffffff');
      }
    }

    // 4. Plataformas circulares biseladas estilo Gen 5 / Pokémon Añil
    for(const [x,y,a,b] of [[w*.735,fy,fa,fb],[w*.24,py,pa,pb]]){
      disc(x,y+3.5,a+2,b,S.plat[3]);
      disc(x,y+1.5,a+1,b,S.plat[2]);
      disc(x,y,a,b,S.plat[1]);
      disc(x,y-1.5,a-5,b-2.5,S.plat[0]);
      disc(x+1,y+1,a-12,b-4.5,S.plat[1]);
      if(!indoor&&place!=='cielo'){
        for(let i=-a+4;i<a-4;i+=6){
          const v=Math.sqrt(Math.max(0,1-(i/a)**2))*b;
          box(x+i,y+v-2.5,1.5,3.5,S.plat[0]);box(x+i+2.5,y+v-1,1.5,3.5,S.plat[2]);
        }
      }
    }
  }
  window.Campo={paint};
})();
