/* Caput Fungi: una red de micelio en penumbra. Los pulsos de luz corren hacia el fondo. */
(() => {
  'use strict';
  const T=24,CW=9,CH=6,W=CW*4,H=CH*4+1,PW=W*T,PH=H*T;
  let seed=90417;const rnd=n=>{seed=(seed*16807)%2147483647;return Math.floor(seed/2147483647*n)};
  const cell=(i,j)=>j*CW+i,links=Array.from({length:CW*CH},()=>new Set());
  const near=k=>{const i=k%CW,j=Math.floor(k/CW);return [[i+1,j],[i-1,j],[i,j+1],[i,j-1]].filter(([a,b])=>a>=0&&b>=0&&a<CW&&b<CH).map(([a,b])=>cell(a,b))};
  const START=cell(4,5),join=(k,m)=>{links[k].add(m);links[m].add(k)};
  { // Laberinto con algunos atajos, para que perderse no obligue a deshacer todo el camino.
    const seen=new Set([START]),stack=[START];
    while(stack.length){const k=stack[stack.length-1],n=near(k).filter(x=>!seen.has(x));if(!n.length){stack.pop();continue}const m=n[rnd(n.length)];join(k,m);seen.add(m);stack.push(m)}
    for(let i=0;i<7;i++){const k=rnd(CW*CH),n=near(k);join(k,n[rnd(n.length)])}
  }
  function spread(from){const d=new Map([[from,0]]),up=new Map(),q=[from];while(q.length){const k=q.shift();for(const n of links[k])if(!d.has(n)){d.set(n,d.get(k)+1);up.set(n,k);q.push(n)}}return {d,up}}
  const out=spread(START),order=[...out.d.keys()].sort((a,b)=>out.d.get(b)-out.d.get(a)),GOAL=order[0],flow=spread(GOAL).up;
  const floor=new Set(),mid=k=>[(k%CW)*4+1,Math.floor(k/CW)*4+2];
  const dig=(x,y)=>{for(let a=0;a<2;a++)for(let b=0;b<2;b++)floor.add((y+b)*W+x+a)};
  links.forEach((set,k)=>{const [x,y]=mid(k);dig(x,y);for(const n of set){const [u,v]=mid(n);for(let q=1;q<4;q++)dig(x+(u-x)*q/4,y+(v-y)*q/4)}});
  // Los hallazgos van en los fondos de saco y, después, en las celdas más lejanas.
  const free=order.filter(k=>k!==GOAL&&k!==START),spots=[...free.filter(k=>links[k].size===1),...free.filter(k=>links[k].size>1)],used=new Set();
  const place=(k,o)=>{const [x,y]=mid(k);used.add(k);return {x,y,...o}};
  const objects=[place(START,{kind:'exit',role:'subir'}),place(GOAL,{kind:'neighbor',role:'dionisio'})];
  objects.push(place([...free].reverse().find(k=>out.d.get(k)>=4),{kind:'neighbor',role:'monja'}));
  [{kind:'chest',role:'cofre'},{kind:'note',role:'n1'},{kind:'heal',role:'seta'},{kind:'note',role:'n2'},{kind:'note',role:'n3'}]
    .forEach(o=>objects.push(place(spots.find(k=>!used.has(k)),o)));
  [4,5,6,7,5,0].forEach((sp,i,all)=>{const rest=free.filter(k=>!used.has(k)&&out.d.get(k)>1);objects.push(place(rest[Math.floor(rest.length*(i+.5)/all.length)],{kind:'wild',sp}))});
  // Vecinos y nudos de la trama de la nevada, a distintas distancias de la entrada.
  { const at=(p,o)=>{const r=free.filter(k=>!used.has(k)&&out.d.get(k)>1);objects.push(place(r[Math.floor((r.length-1)*p)],o))};
    at(1,{kind:'neighbor',role:'hildegarda'});at(.12,{kind:'neighbor',role:'simon'});at(.8,{kind:'nudo',role:'nudo1'});at(.5,{kind:'nudo',role:'nudo2'});at(0,{kind:'nudo',role:'nudo3'}); }
  const solid=new Set(objects.filter(o=>o.kind!=='wild').map(o=>o.y*W+o.x));
  const map={width:W,height:H,start:[mid(START)[0]+1,mid(START)[1]],objects,walk:(x,y)=>x>=0&&y>=0&&x<W&&y<H&&floor.has(y*W+x)&&!solid.has(y*W+x)};

  const HUES=[['#0d4a50','#1f9c96','#72f0d0','#d7fff0'],['#5b2a1f','#c5622f','#ffb45a','#fff0b8'],['#3c2358','#8350a8','#d598ec','#ffe6ff']];
  let base,shade,mask,glows;const caps=[],threads=[];
  const box=(c,x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h)};
  const sheet=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
  function glowOf(color){const k=sheet(96,96),c=k.getContext('2d'),g=c.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,color);g.addColorStop(.4,color+'88');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(0,0,96,96);return k}
  function mushroom(c,x,y,r,h,u){
    const [d,m,l,w]=HUES[u];
    box(c,x-2,y-h,4,h,'#17111f');box(c,x-1,y-h,2,h,'#cfc3ae');box(c,x-1,y-h,1,h,'#fff1d2');
    for(let j=0;j<r;j++){const n=Math.round(Math.sqrt(1-((r-j)/r)**2)*r*1.5)+1,v=y-h-r+j;box(c,x-n-1,v,n*2+2,1,'#17111f');box(c,x-n,v,n*2,1,j<r*.35?l:j<r*.75?m:d);if(j===Math.floor(r*.4))box(c,x-n+2,v,2,1,w)}
    box(c,x-Math.round(r*1.5),y-h,Math.round(r*3),1,l);
  }
  function bake(){
    seed=7711;base=sheet(PW,PH);const c=base.getContext('2d');
    box(c,0,0,PW,PH,'#17121f');
    for(let i=0;i<2600;i++)box(c,rnd(PW),rnd(PH),1+rnd(4),1,['#211a2b','#1c1626','#2a2032','#120e19'][rnd(4)]);
    for(let i=0;i<120;i++){let x=rnd(PW),y=rnd(PH);for(let q=0;q<26;q++){box(c,x,y,1,1,'#3a2d3b');x+=rnd(3)-1;y+=rnd(2)}}
    const on=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&floor.has(y*W+x);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const px=x*T,py=y*T;
      if(on(x,y)){
        box(c,px,py,T,T,'#43384a');
        for(let i=0;i<13;i++)box(c,px+rnd(22),py+rnd(23),1+rnd(3),1,['#4e4254','#3a3042','#584b5a','#392f3f'][rnd(4)]);
        if(rnd(4)===0){const a=px+3+rnd(14),b=py+4+rnd(14);box(c,a,b,5,3,'#2c2433');box(c,a+1,b,3,1,'#6a5a66')}
        continue;
      }
      if(on(x,y+1)){
        // Pared de tierra con raíces colgando.
        box(c,px,py+4,T,T-4,'#2c2130');box(c,px,py+3,T,2,'#5b4550');box(c,px,py+5,T,1,'#473543');
        for(let i=0;i<8;i++)box(c,px+rnd(23),py+5,1,4+rnd(14),['#6d5a5a','#4b3a45','#1e1723'][rnd(3)]);
        box(c,px,py+T-2,T,2,'#1b1521');
      }
      if(on(x+1,y))box(c,px+T-2,py,2,T,'#5b4550');if(on(x-1,y))box(c,px,py,2,T,'#5b4550');if(on(x,y-1))box(c,px,py,T,2,'#5b4550');
    }
    // Hilos del micelio, con ramas.
    for(const [k,n] of flow){
      const [x,y]=mid(k),[u,v]=mid(n);
      for(let s=0;s<2;s++){
        const line=[];
        for(let q=0;q<=24;q++){const p=q/24,w=Math.sin(p*Math.PI*2+k+s*2)*4+(rnd(3)-1)+s*7-3;line.push([(x+1+(u-x)*p)*T+(v!==y?w:0),(y+1+(v-y)*p)*T+(u!==x?w:0)])}
        for(let q=1;q<line.length;q++){
          const [a,b]=line[q-1],[d,e]=line[q],m=Math.ceil(Math.max(Math.abs(d-a),Math.abs(e-b),1));
          for(let z=0;z<m;z++)box(c,a+(d-a)*z/m,b+(e-b)*z/m,s?1:2,s?1:2,s?'#9d8a94':'#cfc0b2');
          if(rnd(3)===0){let p=a,r=b;const dx=rnd(3)-1,dy=rnd(3)-1,l=5+rnd(9);for(let z=0;z<l;z++){box(c,p,r,1,1,'#8a7884');p+=dx+(rnd(3)-1)*.5;r+=dy+(rnd(3)-1)*.5}}
        }
        if(!s)threads.push(line);
      }
    }
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!on(x,y)&&rnd(100)<(on(x,y+1)?34:on(x,y-1)||on(x+1,y)||on(x-1,y)?17:5)){
      const u=[0,0,0,1,2][rnd(5)],r=3+rnd(6),px=x*T+5+rnd(14),py=y*T+20;
      mushroom(c,px,py,r,5+rnd(9),u);if(rnd(2))mushroom(c,px+7,py+2,Math.max(2,r-3),4,u);caps.push([px,py-9,u,r]);
    }
    glows=HUES.map(h=>glowOf(h[2]));glows.push(glowOf('#ffdca6'));
    shade=sheet(PW,PH);const s=shade.getContext('2d');
    box(s,0,0,PW,PH,'#3d4468');s.globalCompositeOperation='screen';
    for(const [x,y,u,r] of caps){s.globalAlpha=.75;const z=50+r*11;s.drawImage(glows[u],x-z/2,y-z/2,z,z)}
    for(const o of objects)if(o.kind!=='wild'){s.globalAlpha=.7;s.drawImage(glows[3],o.x*T-28,o.y*T-32,80,80)}
    mask=sheet(PW,PH);
  }
  // Figura encapuchada con estola de ojos. Pseudo-Dionisio no enseña la cara.
  function hooded(c,x,y,t){
    const k='#0f0c17',a='#28243a',b='#3b3551',l='#5a5272',g='#f0cf7a';
    box(c,x-13,y-1,27,3,'#0b081288');
    [4,6,7,7,8,8,8,7,7,8,9,10,10,10,10,11,11,11,11,11,12,12,12,12,13,13,13,14,14,14].forEach((n,i)=>{const v=y-38+i+Math.min(8,Math.floor(i*.3));box(c,x-n-1,v,n*2+3,2,k);box(c,x-n,v,n*2+1,2,a);box(c,x-n,v,Math.max(2,Math.floor(n*.45)),2,b);if(i>2&&i%5<3)box(c,x-n+1,v,1,2,l)});
    box(c,x-11,y-37,23,7,k);box(c,x-10,y-36,21,5,b);box(c,x-10,y-36,21,1,l);
    for(const e of [-7,0,7]){box(c,x+e-2,y-35,5,3,'#f8ebc5');box(c,x+e,y-35,1,3,k)}
    box(c,x-4,y-30,9,29,k);box(c,x-3,y-30,7,28,'#b34f48');box(c,x-3,y-30,2,28,'#e98f74');
    for(let i=0;i<5;i++){const open=Math.sin(t*1.3+i*2)>-.8;box(c,x-2,y-28+i*5,5,open?3:1,'#2a1420');if(open)box(c,x,y-27+i*5,1,1,g)}
    box(c,x+14,y-40,3,40,k);box(c,x+15,y-40,1,39,g);box(c,x+11,y-46,9,7,k);box(c,x+12,y-45,7,5,g);box(c,x+14,y-44,3,3,'#fffbe2');box(c,x+15,y-44,1,3,k);
  }
  // Teresa ya monja: se tiñe el sprite de una vecina con los colores del hábito.
  let nun;
  function monja(c,x,y){
    if(Figures.has&&Figures.has('monja'))return Figures.draw(c,'monja',x,y);
    if(!nun){
      nun=sheet(48,48);const g=nun.getContext('2d');Figures.draw(g,'elvira',24,44);
      let img;try{img=g.getImageData(0,0,48,48)}catch(e){}
      if(img){const d=img.data;for(let i=0;i<d.length;i+=4){const r=d[i],q=d[i+1],b=d[i+2];if(d[i+3]>200&&r>60&&r>q*2&&r>b*1.5){d[i]=r*.62+18;d[i+1]=r*.42+12;d[i+2]=r*.3+12}}g.putImageData(img,0,0)}
    }
    c.drawImage(nun,x-24,y-44);
  }
  function thing(c,o,i,x,y,t,state,hero){
    if(o.kind==='wild'){box(c,x-10,y-1,20,2,'#0b0812aa');Creatures.draw(c,o.sp,x,y-15,34,t+i,x>hero.x*T)}
    else if(o.role==='dionisio')hooded(c,x,y,t);
    else if(o.role==='monja')monja(c,x,y);
    else if(o.kind==='neighbor')Figures.draw(c,o.role,x,y);
    else if(o.kind==='nudo')knot(c,x,y,t,state.talked[o.role]);
    else if(o.kind==='heal'){mushroom(c,x,y,12,13,0);mushroom(c,x+11,y+1,5,6,0)}
    else if(o.kind==='chest'){box(c,x-9,y-13,18,14,'#17111f');box(c,x-8,y-12,16,5,state.chest2?'#17111f':'#a3603a');box(c,x-8,y-7,16,7,'#7b4330');box(c,x-8,y-8,16,1,'#e7b75d');box(c,x-1,y-9,3,4,'#ffe08e')}
    else if(o.kind==='note'){box(c,x-7,y-15,14,15,'#17111f');box(c,x-6,y-14,12,13,'#8d8794');box(c,x-6,y-14,12,2,'#c5bdc2');for(let j=0;j<3;j++)box(c,x-4,y-10+j*3,8-j*2,1,'#3b3444')}
    else ['#e6d3b0','#c3ad92','#9d8878','#776664','#534853'].forEach((k,j)=>box(c,x-9+j,y-18+j*4,18-j*2,3,k));
  }
  // Latido doble; se acelera cuanto más cerca está el corazón de la red.
  let phase=0,lastT=0,close=0,ear=null,eyes;
  const beat=()=>{const p=phase%1;return Math.max(0,1-Math.abs(p-.08)*14)+.7*Math.max(0,1-Math.abs(p-.3)*14)};
  function heartbeat(t,state,hero){
    const [gx,gy]=mid(GOAL),dt=Math.min(.1,Math.max(0,t-lastT)),before=phase%1;lastT=t;close=Math.max(0,1-Math.hypot(hero.x-gx,hero.y-gy)/26);phase+=dt*(.55+close*.75);
    if(!state.sound||window.TESTING)return;
    for(const at of [.05,.27])if(before<at&&phase%1>=at)try{
      ear=ear||new (window.AudioContext||window.webkitAudioContext)();if(ear.state==='suspended')ear.resume();
      const o=ear.createOscillator(),g=ear.createGain(),n=ear.currentTime;o.frequency.setValueAtTime(at<.1?62:50,n);o.frequency.exponentialRampToValueAtTime(32,n+.16);
      g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.05+close*close*.4,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+.22);o.connect(g);g.connect(ear.destination);o.start(n);o.stop(n+.25);
    }catch(e){}
  }
  // Nudo del micelio: raíces enroscadas que se hinchan con el latido.
  function knot(c,x,y,t,known){
    const b=beat(),g=known?['#6a5a66','#9d8a94']:['#1f9c96','#72f0d0'],r=Math.round(9+b*2);
    for(let k=0;k<7;k++){const a=k*.9+.3;for(let j=6;j<17;j++)box(c,x+Math.cos(a+j*.05)*j*1.1,y-6+Math.sin(a+j*.05)*j*.55,2,2,j>13?'#6d5a5a':'#cfc0b2')}
    for(let j=-r;j<=r;j++){const n=Math.round(Math.sqrt(r*r-j*j)*1.1);box(c,x-n-1,y-9+j*.8,n*2+2,2,'#0f0c17')}
    for(let j=1-r;j<r;j++){const n=Math.round(Math.sqrt(r*r-j*j)*1.1)-1;box(c,x-n,y-9+j*.8,n*2,1,j<-3?'#cfc0b2':j<4?'#9d8a94':'#5b4550')}
    for(const [u,v,w] of [[-6,-13,4],[1,-10,5],[-3,-5,6]]){box(c,x+u,y+v,w,1,g[0]);box(c,x+u+1,y+v,w-2,1,b>.4?g[1]:g[0])}
  }
  // El corazón: una masa de hongo en la pared, detrás de quien no quiere nombre.
  function heart(c,t){
    const [gx,gy]=mid(GOAL),x=gx*T+24,y=gy*T-26,b=beat();
    for(let k=0;k<11;k++){const a=k/11*6.28+.2;let u=x,v=y;for(let j=0;j<46;j++){u+=Math.cos(a+Math.sin(j*.16+k)*.7);v+=Math.sin(a+Math.sin(j*.16+k)*.7)*.7;box(c,u-1,v,j<20?4:2,j<20?3:2,'#0f0c17');box(c,u,v,j<20?2:1,1,j%6===Math.floor(phase*12+k)%6?'#e98f74':'#7a4048')}}
    for(const [q,k] of [[2,'#0f0c17'],[0,'#5a2030'],[-4,'#8c3440'],[-9,'#b34f48']])for(let j=-24;j<=22;j++){
      const R=(j<0?Math.sqrt(1-(j/25)**2):1-(j/23)**2*.95)*(21+q+b*3);if(R<1||Math.abs(j)>22+q)continue;
      const s=q<0?-3:0,w=j<-13?Math.round((-13-j)*.8):0;if(w>=R)continue;box(c,x-R+s,y+j,R-w,1,k);box(c,x+w+s,y+j,R-w,1,k);
    }
    for(const [u,v,l] of [[-9,-8,13],[-4,-2,15],[5,-10,17],[1,4,9]])for(let j=0;j<l;j++)box(c,x+u+Math.sin(j*.5+u)*2,y+v+j*.8,1,1,b>.3?'#ffb49a':'#e98f74');
    // Un ojo que solo se abre cuando te acercas.
    const o=close>.72?5:close>.6?2:0;box(c,x-9,y-1,17,1,'#2a1420');
    if(o){for(let j=-o;j<=o;j++){const n=Math.round(8*Math.sqrt(1-(j/(o+.6))**2));box(c,x-n-1,y+j-1,n*2+1,1,'#f8ebc5')}const e=Math.min(o,3),i=Math.min(o,2);box(c,x-3,y-e-1,5,e*2+1,'#1f9c96');box(c,x-1,y-i-1,2,i*2+1,'#0f0c17')}
  }
  // Ojos en la tierra: se abren lejos y se cierran si te acercas.
  function stare(c,t,hero){
    if(!eyes){eyes=[];seed=5521;for(let n=0;n<900&&eyes.length<26;n++){const x=1+rnd(W-2),y=1+rnd(H-2);if(!floor.has(y*W+x)&&!floor.has(y*W+x+1)&&!eyes.some(e=>Math.hypot(e[0]-x,e[1]-y)<4))eyes.push([x,y,rnd(3),rnd(100)/10])}}
    for(const [x,y,k,p] of eyes){
      const d=Math.hypot(hero.x-x,hero.y-y),blink=Math.sin(t*.7+p*3);if(d<3.2||d>11||blink<-.55)continue;
      const u=x*T+4,v=y*T+10,h=blink<-.4||d<4?1:3,lx=Math.sign(hero.x-x);
      for(const s of k===2?[0]:k?[0,8,15]:[0,9]){box(c,u+s,v+s%2,5,h,'#e8dca0');if(h>1)box(c,u+s+1,v-1+s%2,3,1,'#e8dca0');box(c,u+s+2+lx,v+s%2,1,h>1?2:1,'#a02838')}
    }
  }
  function draw(c,t,state,hero,paint){
    if(!base)bake();
    c.drawImage(base,0,0);heartbeat(t,state,hero);heart(c,t);
    const cast=[{y:hero.y*T+21,paint:()=>paint(c)}];
    objects.forEach((o,i)=>{if(o.kind==='wild'&&state.fungi.includes(i))return;const x=o.x*T+12,y=o.y*T+21;cast.push({y:o.kind==='exit'?0:y,paint:()=>thing(c,o,i,x,y,t,state,hero)})});
    cast.sort((a,b)=>a.y-b.y).forEach(o=>o.paint());
    const m=mask.getContext('2d');m.globalCompositeOperation='copy';m.drawImage(shade,0,0);m.globalCompositeOperation='screen';
    m.drawImage(glows[3],hero.x*T-73,hero.y*T-77,170,170);
    { const [gx,gy]=mid(GOAL),z=150+beat()*50;m.globalAlpha=.75;m.drawImage(glows[1],gx*T+24-z/2,gy*T-26-z/2,z,z);m.globalAlpha=1; }
    c.save();c.globalCompositeOperation='multiply';c.drawImage(mask,0,0);c.globalCompositeOperation='screen';
    caps.forEach(([x,y,u,r],i)=>{c.globalAlpha=.3+.13*Math.sin(t*1.7+i*2.1);const z=22+r*5;c.drawImage(glows[u],x-z/2,y-z/2,z,z)});
    // Cada pulso baja por el hilo hacia el corazón de la red.
    threads.forEach((line,i)=>{
      const q=(t*.42+i*.37)%1.6;if(q>=1)return;
      const n=q*(line.length-1),k=Math.floor(n),a=line[k],b=line[k+1],f=n-k,x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;
      c.globalAlpha=Math.sin(q*Math.PI)*.95;c.drawImage(glows[0],x-13,y-13,26,26);box(c,x-1,y-1,3,3,'#e9fff2');
    });
    c.globalAlpha=1;c.globalCompositeOperation='source-over';stare(c,t,hero);
    // Aviso sobre quien aún no conoces.
    for(const o of objects)if((o.kind==='neighbor'||o.kind==='nudo')&&!state.talked[o.role]){const u=o.x*T+12,v=o.y*T-(o.kind==='nudo'?14:30)-Math.round(1+Math.sin(t*4+o.x));box(c,u-3,v,6,9,'#101018');box(c,u-2,v+1,4,7,'#f8d840');box(c,u-1,v+2,2,3,'#101018');box(c,u-1,v+6,2,1,'#101018')}
    c.globalCompositeOperation='screen';
    for(let i=0;i<46;i++){const x=(i*131+Math.sin(t*.4+i)*14+t*3)%PW,y=((i*83-t*(4+i%4))%PH+PH)%PH;c.globalAlpha=.35+.35*Math.sin(t*2+i);box(c,x,y,1,1,'#d9ffe9')}
    c.restore();
  }
  window.Fungi={map,draw};
})();
