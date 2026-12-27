/* Criaturas 4, 5, 6, 7, 14 y 15. Dibujo a mano por piezas: contornos curvos, volumen inflado y tonos planos.
   Se dibuja en un lienzo de trabajo de 96 y ESC lo lleva al tamaño final; las líneas siguen siendo de 1 px. */
(()=>{'use strict';
const N=96,R=Math.round;
let ESC=1,BAJA=0;const esc=v=>{const k=v.k;v=v.map((q,i)=>i===0?48+(q-48)*ESC:i===1?48+BAJA+(q-48)*ESC:q*ESC);v.k=k;return v;};
// "x,y x,y! x,y" → puntos; '!' marca esquina viva
const parse=(s,t)=>s.trim().split(/\s+/).map(q=>{
  const k=q.endsWith('!'),v=q.replace('!','').split(',').map(Number);
  if(t){const[tx,ty,e=1,rot=0,fl=1]=t,a=rot*Math.PI/180,x=v[0]*e*fl,y=v[1]*e;v[0]=tx+x*Math.cos(a)-y*Math.sin(a);v[1]=ty+x*Math.sin(a)+y*Math.cos(a);if(v[2]!=null)v[2]*=e;}
  v.k=k;return esc(v);});
// Catmull-Rom abierta o cerrada, con esquinas
function curve(p,closed,n=10){
  const o=[],L=p.length,at=i=>closed?p[(i+L)%L]:p[Math.max(0,Math.min(L-1,i))];
  for(let i=0;i<(closed?L:L-1);i++){const b=at(i),c=at(i+1),a=b.k?b:at(i-1),d=c.k?c:at(i+2);
    for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;o.push(b.map((_,q)=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)));}}
  if(!closed)o.push(p[L-1].slice());
  return o;
}
function polyMask(q){
  const m=new Uint8Array(N*N);
  for(let y=0;y<N;y++){const xs=[];
    for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[i],b=q[j];if((a[1]>y)!==(b[1]>y))xs.push(a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]));}
    xs.sort((a,b)=>a-b);
    for(let i=0;i+1<xs.length;i+=2)for(let x=Math.max(0,Math.ceil(xs[i]));x<=Math.min(N-1,xs[i+1]);x++)m[y*N+x]=1;}
  return m;
}
const LX=-.48,LY=-.66,LZ=.58;
function lienzo(e=1,dy=0){ESC=e;BAJA=dy;
  const mat=new Array(N*N).fill(null),tone=new Int8Array(N*N),own=new Int16Array(N*N),raw=new Array(N*N).fill(null);let id=0;
  const G={
    // coloca una máscara con volumen. o: b sesgo, z relieve, ln línea (1 toda, 2 lado de sombra, 0 nada), c sombra arrojada
    put(m,M,o={}){
      const{b=0,z=1,ln=1,c=1}=o,me=++id,u=new Float32Array(N*N),L=[];
      for(let i=0;i<N*N;i++)if(m[i])L.push(i);
      const at=(x,y)=>x<0||y<0||x>=N||y>=N?0:u[y*N+x];
      for(let k=0;k<90;k++)for(const i of L){const x=i%N,y=(i/N)|0;u[i]+=1.75*((at(x-1,y)+at(x+1,y)+at(x,y-1)+at(x,y+1)+1)/4-u[i]);}
      const h=(x,y)=>x<0||y<0||x>=N||y>=N||!m[y*N+x]?0:Math.sqrt(Math.max(0,u[y*N+x])*4);
      if(c)for(const i of L){const x=i%N,y=(i/N)|0;for(const[dx,dy]of[[1,1],[1,2]]){const X=x+dx,Y=y+dy,j=Y*N+X;if(X<N&&Y<N&&!m[j]&&mat[j]&&own[j]>0&&tone[j]>2){tone[j]--;own[j]=-own[j];}}}
      for(let i=0;i<N*N;i++)if(own[i]<0)own[i]=-own[i];
      if(ln)for(const i of L){const x=i%N,y=(i/N)|0;for(const[dx,dy]of[[1,0],[0,1],[-1,0],[0,-1]]){const X=x+dx,Y=y+dy,j=Y*N+X;if(X<0||Y<0||X>=N||Y>=N||m[j]||!mat[j]||(ln===2&&dx+dy<0))continue;mat[j]=M;tone[j]=1;raw[j]=null;own[j]=0;}}
      const top=M.length-1;
      for(const i of L){const x=i%N,y=(i/N)|0,nx=-(h(x+1,y)-h(x-1,y))*.5*z,ny=-(h(x,y+1)-h(x,y-1))*.5*z,l=(nx*LX+ny*LY+LZ)/Math.hypot(nx,ny,1);
        let t=l<.16?2:l<.7?3:l<.955?4:5;
        mat[i]=M;tone[i]=Math.max(2,Math.min(top,t+b));raw[i]=null;own[i]=me;}
      return me;
    },
    P(s,M,o={}){return G.put(polyMask(curve(parse(s,o.t),true)),M,o);},
    // forma afilada a lo largo de una curva: "x,y,radio ..."
    T(s,M,o={}){
      const q=curve(parse(s,o.t),false,14),m=new Uint8Array(N*N),S=new Float32Array(N*N),V=new Float32Array(N*N),B=new Float32Array(N*N).fill(9);let d=0;
      q.forEach((p,i)=>{const n=q[Math.min(i+1,q.length-1)],a=q[Math.max(i-1,0)],r=Math.max(.45,p[2]);if(i)d+=Math.hypot(p[0]-a[0],p[1]-a[1])*(i<q.length-1?1:1);
        const tx=n[0]-a[0],ty=n[1]-a[1],tl=Math.hypot(tx,ty)||1;
        for(let y=Math.max(0,Math.floor(p[1]-r));y<=Math.min(N-1,p[1]+r+1);y++)for(let x=Math.max(0,Math.floor(p[0]-r));x<=Math.min(N-1,p[0]+r+1);x++){const X=x-p[0],Y=y-p[1],e=Math.hypot(X,Y)/r;if(e<=1){const j=y*N+x;m[j]=1;const al=Math.abs(X*tx+Y*ty)/tl;if(al<B[j]){B[j]=al;S[j]=d;V[j]=(X*-ty+Y*tx)/tl/r;}}}});
      const me=G.put(m,M,o);G.uv={me,S,V};return me;
    },
    // mechones: [x,y,x2,y2,ancho,curva]
    F(a,M,o={}){for(const[x,y,X,Y,w,k=.15]of a){const mx=x+(X-x)*.5-(Y-y)*k,my=y+(Y-y)*.5+(X-x)*k;G.T(`${x},${y},${w} ${mx},${my},${w*.75} ${X},${Y},.3`,M,{ln:2,c:0,...o});}},
    // aclara u oscurece dentro de un contorno; sólo sobre material M o pieza id
    Z(s,d,q,t){const m=polyMask(curve(parse(s,t),true));G.zm(m,d,q);},
    zm(m,d,q){for(let i=0;i<N*N;i++)if(m[i]&&mat[i]&&!raw[i]&&tone[i]>1&&(q==null||mat[i]===q||own[i]===q))tone[i]=Math.max(2,Math.min(mat[i].length-1,tone[i]+d));},
    // cambia de material dentro de un contorno, conservando volumen
    R(s,M,q,t){const m=polyMask(curve(parse(s,t),true));for(let i=0;i<N*N;i++)if(m[i]&&mat[i]&&tone[i]>1&&(q==null||mat[i]===q||own[i]===q)){mat[i]=M;tone[i]=Math.min(tone[i],M.length-1);}},
    // trazo de 1 px sobre lo dibujado: v = tono o color
    L(s,v,o={}){for(const w of s.split('|')){const q=curve(parse(w,o.t),false,24);let l=-1;for(const p of q){const x=R(p[0]),y=R(p[1]),i=y*N+x;if(i===l||x<0||y<0||x>=N||y>=N)continue;l=i;if(!mat[i]&&!o.free)continue;if(o.q&&mat[i]!==o.q&&own[i]!==o.q)continue;if(typeof v==='number'){tone[i]=Math.min(v,mat[i].length-1);raw[i]=null;own[i]=0;}else{raw[i]=v;if(!mat[i])mat[i]=o.M||[v,v,v];}}}},
    A(x,y,rows,map,t){[x,y]=parse(x+','+y,t)[0].map(R);x-=rows[0].length>>1;y-=rows.length>>1;rows.forEach((r,j)=>[...r].forEach((c,k)=>{const X=x+k,Y=y+j,i=Y*N+X;if(!map[c]||X<0||Y<0||X>=N||Y>=N)return;raw[i]=map[c];if(!mat[i])mat[i]=['#17131f','#17131f','#17131f'];}));},
    // espiral sobre la pieza q: centro, radio, vueltas, sentido y fase; ry achata
    S(x,y,r,n,dir,ph,q,o={}){const pts=[],K=n*18;for(let k=0;k<=K;k++){const u=k/K,a=ph+dir*u*n*6.2832,d=r*Math.pow(u,.8);pts.push((x+Math.cos(a)*d*(o.rx||1))+','+(y+Math.sin(a)*d*(o.ry||1)));}G.L(pts.join(' '),o.v||1,{q});},
    // escamas sobre la última pieza T
    scales(n,w,o={}){const{me,S,V}=G.uv;for(let i=0;i<N*N;i++)if(own[i]===me&&tone[i]>1){const a=S[i]/w;if(o.from&&S[i]<o.from||o.to&&S[i]>o.to)continue;const c=Math.floor(a),da=a-c,b=Math.asin(Math.max(-1,Math.min(1,V[i])))/Math.PI*n+(c&1?.5:0)+20,db=b-Math.floor(b)-.5,e=Math.sqrt(1-4*db*db*.96)-da;
        if(e<.02)tone[i]=Math.max(2,tone[i]-1);else if(e<.24)tone[i]=o.dk||2;}},
    end(max=15,base=86){
      const cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d');
      // limpia píxeles sueltos
      const t2=tone.slice(),px=new Array(N*N).fill(null);
      for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const i=y*N+x;if(!mat[i]||raw[i]||tone[i]<2)continue;const n=[i-1,i+1,i-N,i+N].filter(j=>mat[j]===mat[i]&&tone[j]>1&&!raw[j]);if(n.length>2&&n.every(j=>tone[j]!==tone[i]))t2[i]=tone[n[0]];}
      for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;let c=null;
        if(mat[i])c=raw[i]||mat[i][t2[i]];
        else for(const[dx,dy]of[[0,1],[1,0],[-1,0],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<N&&Y<N&&mat[Y*N+X]&&!mat[Y*N+X].nl){c=mat[Y*N+X][0];break;}}
        px[i]=c;}
      // paleta corta: funde los tonos que menos se distinguen hasta dejar max
      const n={},rgb=c=>[1,3,5].map(k=>parseInt(c.slice(k,k+2),16));for(const c of px)if(c)n[c]=(n[c]||0)+1;
      for(let k=Object.keys(n);k.length>max;k=Object.keys(n)){let best=1/0,a,b;
        for(const i of k)for(const j of k)if(i!==j&&n[i]<=n[j]){const p=rgb(i),q=rgb(j),d=(2*(p[0]-q[0])**2+4*(p[1]-q[1])**2+3*(p[2]-q[2])**2)*Math.min(n[i],120);if(d<best){best=d;a=i;b=j;}}
        n[b]+=n[a];delete n[a];for(let i=0;i<px.length;i++)if(px[i]===a)px[i]=b;}
      let x0=N,x1=0,y1=0;px.forEach((c,i)=>{if(c){x0=Math.min(x0,i%N);x1=Math.max(x1,i%N);y1=Math.max(y1,(i/N)|0);}});
      const dx=R((N-1-x0-x1)/2),dy=base-y1;
      px.forEach((c,i)=>{if(c){g.fillStyle=c;g.fillRect(i%N+dx,((i/N)|0)+dy,1,1);}});
      return cv;
    }
  };
  return G;
}
// material: [contorno, línea, sombra, medio, luz, brillo]
const casco=(g,x,y,M,fl=1,e=1)=>g.P('-3,-5 2,-5 4,2! -6,2!',M,{t:[x,y,e,0,fl]});
const garra=(g,x,y,M,fl=1)=>g.F([[x,y-1,x-9*fl,y+2,1.9,0],[x,y,x-4*fl,y+4,1.8,0],[x,y,x+5*fl,y+3,1.6,0]],M);

/* ---------- 4 · Caballo triple: sale del tapiz, y el tapiz sale con él ---------- */
const M4={
  pelo:['#1b1426','#4a3a5c','#8a779c','#b9a8c4','#dccfdd','#f6eef2'],
  oro:'#e8bc6c',
  crin:['#1b1426','#4a2c78','#7a4cb4','#a87ee0','#d6b8fa'],
  tapiz:['#1b1426','#54203c','#8c3048','#ac4450','#cc6664'],
  boca:['#1b1426','#1b1426','#54203c','#8c3048']
};
function testa(g,x,y,rot,fl,e,gesto){
  const p=M4.pelo,t=[x,y,e,rot,fl],o={t};
  g.P('-1,-4 -2,-13! 3,-5',p,o);
  if(gesto==='grita'){
    g.P('1,5 -7,3 -17,3 -16,10 -8,12 0,10',M4.boca,o);
    g.T('1,8,4 -7,13,2.8 -14,16,2.2',p,o);
    g.P('5,3 4,-5 -3,-7 -9,-5 -16,-4 -21,-2 -21,3 -17,4 -10,2 -5,4 0,8 5,8',p,o);
    g.L('-17,5 -11,4',p[5],{t});g.L('-14,13 -10,11',p[5],{t});
  }else g.P('5,3 4,-5 -3,-6 -9,-3 -15,1 -20,3 -21,8 -17,10 -12,9 -8,8 -5,11 1,11 5,8',p,o);
  g.P('1,-4 3,-13! 6,-3',p,o);
  g.L(gesto==='grita'?'-19,0 -18,1':'-18,5 -17,6',1,{t});
}
function caballoF(){
  const g=lienzo(.65,4),{pelo:p,crin:c,tapiz:z}=M4,k=p[0];
  g.T('80,44,4 91,46,5 93,58,5 88,68,3.5 92,80,.4',c);g.F([[88,50,99,62,3.5],[88,62,82,80,3.5]],c);
  g.T('72,56,8 68,68,4.6 74,78,3.2 71,87,3',p,{b:-1});casco(g,71,88,c);
  g.T('42,56,7 32,64,4.4 27,71,3.4 34,80,2.8',p,{b:-1});casco(g,35,83,c);
  g.P('34,48 44,38 60,38 76,37 86,46 84,58 70,64 52,67 40,62',p);
  g.P('70,42 82,42 89,52 84,64 82,70 88,78 87,87 80,88 81,80 74,73 67,62',p);casco(g,84,88,c);
  g.P('42,50 54,50 57,60 51,69 50,77 49,87 42,87 43,77 42,68 38,58',p);casco(g,45.5,88,c);
  // cuello que grita, detrás y echado hacia atrás
  g.F([[66,32,84,24,5],[65,22,81,11,5],[61,10,74,-4,4.6]],c);
  g.T('57,46,10 61,31,7.5 58,15,6.3',p);
  testa(g,55,10,24,1,1.02,'grita');
  g.F([[57,4,69,2,3.4],[62,14,75,14,4],[64,26,77,27,4]],c);
  // tapiz raído sobre el lomo
  g.P('56,38 66,38 78,37 87,44 90,56! 85,56 82,68! 76,60 70,73! 64,62 57,74! 53,60 52,48',z);
  g.L('54,59 62,62 70,60 80,57 88,52',M4.oro);g.L('57,49 62,53 67,47 72,52 77,46 82,50 86,46',M4.oro);
  // cuello central
  g.F([[45,38,59,43,4.2],[41,31,55,33,4]],c);
  g.T('48,52,11 39,44,8 33,36,6.5',p);
  testa(g,29,35,-4,1,1.02,'mira');
  g.F([[33,28,45,24,3.4],[37,34,49,31,4],[42,42,54,42,4.2],[29,28,22,28,2.2]],c);
  // cuello dormido, delante
  g.T('46,58,9.5 35,55,7.5 27,57,6',p);
  testa(g,23,59,-64,1,.95,'duerme');
  g.F([[29,51,18,53,3.2],[35,51,44,65,4],[42,54,52,70,4]],c);
  g.A(-5,0,['kkk','kww','.wk'],{k,w:p[5]},[55,10,1.02,24]);
  g.A(-5,0,['kkkk','.okw','.oo.'],{k,w:'#f6eef2',o:'#f0a03c'},[29,35,1.02,-4]);
  g.L('-10,-2 -8,2 -4,2',k,{t:[23,59,.95,-64]});
  return g.end(15);
}
function caballoB(){
  const g=lienzo(.63,4),{pelo:p,crin:c,tapiz:z}=M4,k=p[0];
  g.T('66,58,7 77,66,4.4 80,73,3.4 75,81,2.8',p,{b:-1});casco(g,74,84,c,-1);
  g.T('58,60,7 60,72,4.4 58,80,3 60,87,3',p,{b:-1});casco(g,60,88,c,-1);
  g.P('14,58 20,45 36,38 54,36 68,42 74,52 68,64 54,69 38,71 22,70',p);
  // cuello dormido
  g.T('62,54,9 75,51,7 82,54,6',p);testa(g,84,56,66,-1,.95,'duerme');g.L('-10,-2 -8,2 -4,2',k,{t:[84,56,.95,66,-1]});
  g.F([[77,47,89,49,3.2]],c);
  // cuello que grita, detrás del que mira
  g.T('50,46,10 48,28,7.5 52,13,6.3',p);testa(g,55,9,-24,-1,1.02,'grita');
  g.A(-5,0,['kkk','wwk','kw.'],{k,w:p[5]},[55,9,1.02,-24,-1]);
  // cuello que mira
  g.T('60,49,10 68,40,7.5 73,34,6.5',p);testa(g,76,33,6,-1,1.02,'mira');
  g.A(-5,0,['kkkk','wko.','.oo.'],{k,w:'#f6eef2',o:'#f0a03c'},[76,33,1.02,6,-1]);
  g.F([[73,27,62,22,3.6],[69,36,57,33,4.4],[64,44,53,46,4.6]],c);
  g.F([[54,4,41,-6,4.2],[50,13,34,4,5],[47,24,30,16,5.5],[48,35,31,29,5.5],[51,44,40,44,5]],c);
  // grupa y patas
  g.P('36,52 50,54 54,64 48,72 45,78 50,88 43,89 40,80 36,72',p);casco(g,46.5,89,c,-1);
  g.P('12,54 24,46 37,54 38,66 31,75 30,81 34,90 26,91 24,82 20,76 12,68',p);casco(g,30,91,c,-1);
  g.P('17,49 28,41 44,37 56,38 59,50 58,62! 51,57 47,70! 40,62 33,73! 27,64 19,70! 14,58',z);
  g.L('16,61 26,59 40,58 50,54 58,51',M4.oro);g.L('18,52 24,48 28,53 34,45 39,50 44,42 49,47 55,41',M4.oro);
  g.T('17,51,3.5 6,53,5 3,64,5 9,75,4 5,88,.4',c);g.F([[6,58,-3,70,3.4],[6,68,14,84,3.4]],c);
  return g.end(14);
}

/* ---------- 5 · Bestia de pico: cuervo a cuatro patas con máscara de la peste ---------- */
const M5={
  pluma:['#15131f','#342f4a','#635c82','#8f87ae','#b9b2d0','#e0dbec'],
  lejos:['#15131f','#342f4a','#342f4a','#635c82','#8f87ae'],
  hueso:['#15131f','#5c4038','#a07c60','#d4b88c','#f4e6c0'],
  brasa:['#15131f','#8e2a20','#e8643a','#ffd277']
};
const lente=['..kkk..','.khhhk.','khbrrhk','khryrhk','khrrbhk','.khhhk.','..kkk..'],lenC={h:'#a07c60',k:'#15131f',b:'#8e2a20',r:'#e8643a',y:'#ffd277',w:'#ffd277'};
function bestiaF(){
  const g=lienzo(.62),{pluma:p,lejos:q,hueso:h}=M5;
  g.F([[74,42,97,46,5],[76,46,98,57,5],[74,50,92,67,5]],p);
  g.T('64,60,2.6 71,73,2.4 66,85,2.3',h,{b:-1});garra(g,66,85,h);g.T('70,48,9 66,57,6 64,63,3.4',q);
  g.T('27,58,2.5 20,67,2.4 25,75,2.2',h,{b:-1});garra(g,25,76,h);g.T('42,48,8 33,54,5.6 27,60,3.4',q);
  g.P('32,42 38,28 48,20 60,22 72,32 82,43 82,54 72,60 58,60 48,65 38,60',p);
  g.T('75,64,3 83,75,2.6 78,87,2.5',h);garra(g,78,87,h);
  g.P('66,42 80,42 87,52 83,62 77,70! 74,65 70,66! 64,54',p);
  // ala plegada como un gabán
  g.P('44,28 56,20 70,28 82,40 92,56! 84,54 87,66! 77,58 76,69! 67,59 63,67! 57,56 47,48',p,{z:1.1});
  g.L('60,30 72,42 84,54|54,33 66,46 76,59|50,38 58,48 66,60',1);g.L('62,27 72,36 80,45',5);
  g.T('46,65,3 42,77,2.6 45,88,2.5',h);garra(g,45,88,h);
  g.P('36,44 50,42 56,53 52,63 47,72! 44,66 40,68! 36,56',p);
  // golilla y joroba de plumas
  g.F([[50,24,66,10,6],[44,22,53,3,6],[38,24,38,6,5]],p);
  g.F([[44,38,56,46,5.5],[42,44,50,57,5],[37,48,40,62,5]],p);
  // cabeza baja y máscara
  g.P('43,38 38,27 27,23 17,28 14,38 19,48 30,53 40,49',p);
  g.F([[34,26,48,17,4.5],[38,32,54,28,4.5]],p);
  g.P('24,28 14,30 6,39 1,52 2,70! 9,59 18,53 28,51 31,40',h);
  g.L('22,49 14,51 7,58 3,65',2);g.L('29,31 32,40 29,50',1);g.L('6,44 9,46|3,53 6,54',1);
  g.L('32,37 38,34 43,34|32,40 40,40 44,42',h[1]);
  g.A(20,38,lente,lenC);
  return g.end(14);
}
function bestiaB(){
  const g=lienzo(.62),{pluma:p,lejos:q,hueso:h}=M5;
  g.T('72,58,2.6 82,68,2.4 78,78,2.3',h,{b:-1});garra(g,78,78,h,-1);g.T('62,48,9 70,54,6 74,61,3.4',q);
  g.T('60,66,3 63,77,2.6 60,87,2.4',h,{b:-1});garra(g,60,87,h,-1);g.T('56,52,10 59,62,6 60,69,3.4',q);
  // cabeza de perfil, gacha
  g.P('78,24 88,27 95,38 97,50 94,64! 88,54 79,49 70,46',h);g.L('78,47 87,49 93,57',2);g.L('91,37 88,40|95,46 91,48',1);
  g.P('58,38 60,24 70,17 80,22 82,32 76,40 76,49! 70,48 66,54! 60,48',p);
  g.A(81,33,['.kkk.','khhhk','hryrh','hrrbh','.hhh.'],lenC);
  g.L('62,33 70,31 77,31',h[1]);
  g.F([[64,22,56,4,5.5],[70,19,70,3,4.6]],p);
  // tronco y patas traseras
  g.P('16,60 22,44 36,30 52,24 66,32 70,46 64,60 48,68 28,70',p);
  g.T('46,68,3 50,79,2.6 46,89,2.5',h);garra(g,46,89,h,-1);g.P('34,54 50,52 56,62 51,71 47,77! 44,71 40,72! 34,64',p);
  g.T('24,72,3 17,81,2.6 22,91,2.5',h);garra(g,22,91,h,-1);g.P('12,58 26,52 36,62 32,72 26,80! 23,74 17,76! 11,68',p);
  // cola
  g.F([[20,58,2,76,5],[18,54,-3,66,5],[20,50,-4,55,5]],p);
  // alas cerradas: dos faldones
  g.P('62,28 50,22 36,28 24,40 12,52 5,64! 15,62 12,74! 24,66 25,77! 36,67 40,76! 47,64 58,54 66,42',p,{z:1.1});
  g.L('58,32 44,42 30,54 16,64|60,38 48,50 38,60 27,71|62,44 54,54 42,70',1);g.L('46,28 34,36 22,47',5);
  g.F([[60,28,42,12,6],[62,34,38,24,6],[62,42,42,38,6]],p);
  return g.end(13);
}

/* ---------- 6 · Carpa de viento: cometa koi rasgada; algo mira desde dentro ---------- */
const M6={
  tela:['#24141e','#6e2a30','#b2483f','#db7454','#f2a878'],
  papel:['#24141e','#8a6658','#c4a488','#ecd8b4','#fdf6de'],
  vela:['#24141e','#2a5058','#4a8684','#7fb8a8','#bfe2c8'],
  hueco:['#24141e','#24141e','#24141e','#3e2030']
};
function carpaF(){
  const g=lienzo(.6),{tela:r,papel:w,vela:v,hueco:n}=M6,k=r[0];
  g.T('80,32,2.2 90,44,2 84,56,2 91,68,.5',w);
  g.P('73,34 77,22 73,8 82,-1! 86,11 98,5! 92,17 101,24! 91,27 96,40! 84,37 79,42',v);
  g.L('79,32 82,20 80,6|81,34 87,22 95,10|82,36 90,31 95,35',1);
  g.P('32,38 32,22 40,8 53,0! 53,10 65,6! 62,18 74,18! 69,31 60,44 42,46',v);
  g.L('38,38 39,22 51,4|47,40 51,24 62,10|56,40 62,28 71,20',1);
  g.P('56,56 68,50 76,58 82,72! 73,68 70,79! 62,69',v,{b:-1});
  // cuerpo
  g.T('22,44,13.5 36,53,15 52,53,13.5 64,46,10.5 73,36,7 80,27,3.6',r,{z:.9});
  g.scales(4,7,{from:17});
  g.R('16,56 28,60 44,60 58,55 70,43 79,30 86,32 78,52 60,68 36,74 18,64',w,r);
  g.R('42,36 52,38 56,46 50,54 42,52 38,44',w,r);g.R('64,34 74,28 78,34 70,44 64,42',w,r);
  g.P('52,45 60,41 59,46! 66,45 62,53! 57,51! 53,56!',n,{ln:0,c:0});
  // agallas remendadas
  g.L('36,38 41,48 40,58 35,66',1);g.L('33,50 38,49|33,56 38,56',1);
  // aro y hueco
  g.P('15,28 22,34 24,45 20,56 12,59 5,53 3,42 7,31',w,{z:1.2});
  g.P('14,33 19,38 20,46 17,53 12,55 8,50 7,42 9,35',n,{ln:1,c:0});
  g.A(13.5,43,['oo.oo','ow.ow'],{o:'#f4d35e',w:'#fdf6de'});
  // dedos sobre el borde
  g.F([[6,51,3,61,2.5,0],[13,53,12,64,2.5,0],[20,51,22,61,2.5,0]],v,{ln:1});
  // ojo pintado
  g.A(29,41,['..kkk..','.kwwwk.','kwwkkwk','kwwkkwk','.kwwwk.','..kkk..'],{k,w:w[4]});
  // aleta cercana y cordel
  g.P('34,60 46,60 55,71 63,86! 53,82 51,95! 43,86 34,94! 32,76',v);
  g.L('40,64 50,76 60,84|38,66 45,80 50,91|36,68 37,82 36,90',1);
  g.T('5,50,1.3 -2,60,1.2 3,70,1.2 -4,82,.6',w);
  return g.end(15,80);
}
function carpaB(){
  const g=lienzo(.6),{tela:r,papel:w,vela:v}=M6,k=r[0];
  g.P('70,54 82,56 90,66 96,80! 86,75 83,86! 74,74 66,66',v,{b:-1});g.L('75,59 85,67 93,77',1);
  g.P('76,14 86,14 94,24 95,36 89,46 80,46',w,{z:1.2});
  g.F([[89,43,96,48,2.5,0],[92,34,100,36,2.5,0]],v,{ln:1});
  g.T('88,44,1.3 96,54,1.2 91,64,1.2 98,74,.6',w);
  g.T('76,31,15 64,42,16 52,54,14 40,64,11 29,70,7 19,74,4',r,{z:.95});
  g.scales(4,7,{from:14});
  g.R('90,42 80,48 70,58 58,68 42,76 24,78 26,90 60,88 84,66 96,48',w,r);
  g.R('54,38 64,34 70,42 64,54 54,54 48,48',w,r);g.R('34,60 42,58 46,66 38,74 30,72',w,r);
  g.L('70,19 72,30 78,40 86,47',1);
  g.A(85,29,['kkkk','wwk.','kwk.','kk..'],{k,w:w[4]});
  g.P('70,26 60,20 53,8 53,-2! 43,5 38,-3! 36,9 25,6! 28,20 18,24! 28,34 36,50 48,56 60,44',v);
  g.L('64,32 54,20 50,3|58,40 46,24 37,3|50,47 38,32 28,12|42,50 32,38 22,26',1);
  g.P('48,62 60,60 70,72 77,88! 66,84 63,96! 55,86 45,93! 45,76',v);
  g.L('54,64 64,76 74,86|51,66 57,80 62,92|48,68 48,82 47,89',1);
  g.T('20,76,2 28,88,2 20,96,.5',w);
  g.P('27,67 18,60 14,48 4,40! 3,52 -6,54! 1,63 -7,72! 3,74 2,87! 12,79 24,79',v);
  g.L('22,70 13,60 6,46|18,72 8,66 -2,58|18,75 9,74 0,72',1);
  return g.end(13,82);
}

/* ---------- 7 · Caracolada: tres conchas, una sola carne y un ojo de guardia ---------- */
const M7={
  carne:['#201620','#6a4a58','#a88088','#d8b4a8','#f6e0c8'],
  verde:['#201620','#2c4a48','#4f7c70','#86ae92','#c6dcb0'],
  ocre:['#201620','#6a4a58','#a4703c','#d4a058','#f6e0a0']
};
const cuerno=(g,x,y,a,b)=>{const C=M7.carne;for(const[X,Y]of[b,a]){g.T(`${x},${y},1.5 ${(x+X)/2+1},${(y+Y)/2},1.2 ${X},${Y},1.2`,C,{c:0,ln:2});g.A(X,Y,['kk','kw'],{k:C[0],w:C[4]});}};
function ojazo(g,x,y,fl=1){g.A(x,y,(fl>0?['..kkkkk..','.kwwwwwk.','kwwyykwwk','kwwykkywk','.kwwyywk.','..kkkkk..']:['..kkkkk..','.kwwwwwk.','kwwkyywwk','kwykkywwk','.kwyywwk.','..kkkkk..']),{k:'#201620',w:'#f6e0c8',y:'#e0483c'});}
function caracoladaF(){
  const g=lienzo(.52,13),{carne:c,verde:v,ocre:o}=M7;
  g.P('10,88 14,80 30,74 56,72 80,75 92,82 104,91! 84,93 50,94 20,94',c);
  g.L('24,89 46,88 72,88 92,89',2);
  g.T('32,84,9 19,78,8.5 13,68,7.5 12,62,7',c);
  cuerno(g,14,58,[2,44],[14,42]);g.L('6,67 10,70 14,69',1);
  let s=g.P('30,64 34,46 50,37 70,40 83,54 84,70 74,83 54,87 38,81',v);
  g.S(58,63,25,2.3,-1,2.6,s,{ry:.95});g.S(58,63,24,1.9,-1,5.7,s,{v:4,ry:.95});
  // la segunda asoma por la derecha
  g.P('32,42 46,34 62,36 70,42 64,49 46,50',c);
  g.T('58,40,7 74,43,7 83,38,6.4',c);cuerno(g,85,34,[98,24],[88,19]);g.L('85,43 89,41',1);
  s=g.P('26,30 32,16 46,11 60,17 66,30 60,42 46,46 32,42',o);
  g.S(46,30,18,2,1,.4,s);g.S(46,30,17,1.6,1,3.5,s,{v:4});
  // la última: cono con un ojo en la boca
  g.P('28,14 38,8 54,9 60,15 52,21 38,21',c);
  g.T('38,14,5 27,12,5 21,6,4.6',c);cuerno(g,20,3,[8,-6],[18,-10]);
  s=g.P('32,8 30,-5 38,-16 50,-20 61,-26 73,-29! 71,-19 67,-8 64,4 56,14 42,15',v);
  g.L('34,-10 48,-8 66,-6|45,-18 57,-15 69,-15',1);g.L('52,-19 58,-20|40,-14 36,-7',4);
  ojazo(g,47,2);
  return g.end(15);
}
function caracoladaB(){
  const g=lienzo(.52,13),{carne:c,verde:v,ocre:o}=M7;
  g.P('-6,90! 8,82 24,77 50,74 76,77 88,84 88,92 60,95 20,95',c);g.L('8,89 34,89 64,90 82,89',2);
  g.T('68,84,9 82,79,8.5 88,69,7.5 88,63,7',c);cuerno(g,87,59,[98,44],[86,42]);
  // concha grande vista por el lomo
  let s=g.P('10,68 16,49 34,38 54,41 68,54 70,70 60,85 40,89 20,83',v);
  g.S(32,64,21,2.1,1,.6,s,{rx:.85});g.S(32,64,19,1.7,1,3.7,s,{rx:.85,v:4});g.L('46,39 57,52 60,68 54,86|56,41 66,56 67,70',1);
  g.P('26,46 38,36 56,38 64,44 58,51 38,53',c);
  g.T('36,43,7 20,45,7 11,40,6.4',c);cuerno(g,9,36,[-5,27],[6,21]);
  s=g.P('28,32 34,17 48,12 62,19 68,32 62,44 48,48 34,44',o);
  g.S(43,31,14.5,1.8,1,.5,s,{rx:.85});g.S(43,31,13,1.4,1,3.6,s,{rx:.85,v:4});g.L('53,13 60,24 60,36 55,46',1);
  g.P('34,16 44,10 58,11 64,17 56,23 42,23',c);
  g.T('56,15,5 67,12,5 73,6,4.6',c);cuerno(g,74,3,[86,-6],[76,-10]);
  s=g.P('62,10 65,-4 57,-14 46,-20 35,-26 23,-29! 25,-19 29,-8 32,5 40,15 52,16',v);
  g.L('62,-10 48,-6 30,-6|51,-18 40,-15 27,-15|64,3 48,6 32,5',1);g.L('44,-19 38,-20|56,-12 46,-10',4);
  return g.end(13);
}

/* ---------- 14 · Camello de duna: el viento destapa la Ciudad sin Nombre ---------- */
const M14={
  pelo:['#24141a','#6a4030','#a87448','#d0a064','#ecca8c'],
  lejos:['#24141a','#6a4030','#6a4030','#a87448','#d0a064'],
  duna:['#24141a','#a87448','#d8a850','#f2d07c','#fdf0b8'],
  piedra:['#24141a','#6a4030','#8c8a90','#c0beb4','#fdf0d8'],
  manta:['#24141a','#4c2440','#7c3856','#b05c68'],
  hueco:['#24141a','#24141a','#3c2430']
};
function camelloF(){
  const g=lienzo(.64),{pelo:p,lejos:q,duna:d,piedra:s,manta:m,hueco:n}=M14,k=p[0];
  g.T('85,50,2.2 92,56,2 92,66,1.8',p);g.F([[92,64,95,76,2.6]],p);
  g.T('45,58,7 48,69,4.4 47,76,3.6 52,86,3',q);g.P('49,85 56,85 59,92! 46,92!',q);
  g.T('72,56,8 65,67,5 63,73,4 67,81,3',q);g.P('62,82 69,82 69,90! 57,90!',q);
  // columna rota y lápida, medio enterradas
  g.P('46,42 40,12! 54,9! 60,36',s);g.P('36,13! 34,5! 41,6! 44,-1! 49,4! 56,1! 57,9!',s);g.L('45,13 50,36|50,12 54,30',2);
  g.P('72,32 74,14 79,8 86,8 90,14 86,36',s);g.L('79,16 86,16|79,21 84,21',1);
  g.P('24,52 32,44 40,34 47,26 54,20 63,20! 60,27 62,35 68,42 68,54 40,58',d);
  g.Z('64,19! 55,26 53,33 58,39 56,47 60,58 74,54 68,34',-1,d);g.L('62,21 55,26 53,33 58,39 56,47',2);
  g.P('58,52 66,42 70,33 77,28 87,27! 84,33 87,41 91,49 86,56 66,56',d);
  g.Z('88,26! 79,32 78,38 82,43 80,52 86,58 96,54 92,36',-1,d);g.L('86,28 79,32 78,38 82,43 81,50',2);
  // tronco
  g.P('28,48 42,46 56,49 72,46 84,47 88,56 84,65 72,71 60,72 46,73 34,68 27,59',p);
  // costillar a la vista
  g.P('45,55 56,53 66,53 70,60 65,69 50,71 43,64',n,{c:0});
  g.F([[51,53,47,69,2.5,.28],[58.5,53,55,71,2.5,.28],[66,53,63,70,2.5,.28]],s,{ln:0});
  g.P('72,48 84,47 90,56 87,65 81,70 83,76 89,83 88,90 83,90 80,82 75,76 72,69 68,58',p);g.P('83,86 90,86 94,92! 81,92!',p);
  g.P('30,50 42,51 46,60 40,68 32,72 27,77 27,86 21,87 20,78 21,71 26,64 26,56',p);g.P('19,85 27,85 30,92! 15,92!',p);
  // manta raída
  g.P('44,45 56,48 69,44 73,50 74,61! 68,56 64,60! 58,55 52,61! 48,56 43,60! 42,51',m);g.L('43,52 54,54 64,52 72,51',d[3]);
  // cuello
  g.P('44,51 34,48 28,40 28,30 31,21 24,14 17,19 16,30 11,41 11,53 18,63 31,68 43,63',p);
  g.F([[14,48,7,61,3.6],[18,56,15,71,3.8],[26,60,29,74,3.4]],p);
  g.P('32,14 28,8 20,7 13,9 5,8 0,12 1,18 6,20 9,24 16,23 21,26 29,25 33,20',p);
  g.F([[28,11,37,6,3],[26,10,29,1,2.8,.05]],p);
  g.L('2,17 8,18 13,20',1);g.L('3,12 5,13',1);
  g.A(18,14,['kkkkk','.ttwk','.kttk'],{k,t:'#3fb8a0',w:'#fdf0d8'});
  g.L('10,10 11,16 10,23|12,16 21,19 29,17',m[2]);
  // arena al viento
  const ar=['#d8a850'];ar.nl=1;
  g.L('64,20 70,16 74,17|66,23 70,21|88,27 94,24 99,25|89,30 93,29',d[2],{free:1,M:ar});
  return g.end(15);
}
function camelloB(){
  const g=lienzo(.62,3),{pelo:p,lejos:q,duna:d,piedra:s,manta:m}=M14,k=p[0];
  g.T('68,60,7 79,68,4.6 77,77,3.4 84,82,3',q);g.P('81,79 87,79 92,86! 81,88!',q);
  g.T('60,62,7 61,75,4.6 59,82,3.4 58,89,3',q);g.P('55,88 62,88 66,94! 53,94!',q);
  g.P('56,50 67,44 71,33 69,22 71,13 79,10 83,18 83,32 83,44 78,57 69,65 56,65',p);
  g.F([[80,48,85,62,3.6],[75,55,78,70,3.6]],p);
  g.P('67,15 71,7 79,4 87,5 94,3 99,7 98,13 92,16 88,20 80,20 75,24 69,21',p);
  g.F([[72,10,62,6,3],[75,8,71,-2,2.8]],p);
  g.A(82,10,['kkkk','kwtt','ktt.'],{k,t:'#3fb8a0',w:'#fdf0d8'});g.L('88,14 97,12',1);g.L('88,7 87,13 88,19|86,15 78,17 72,20',m[2]);
  // al fondo, la columna
  g.P('49,38 46,10! 59,8! 62,36',s);g.P('42,11! 41,3! 47,5! 51,-2! 55,3! 62,0! 63,8!',s);g.L('50,11 53,34|55,10 57,30',2);
  g.P('42,52 48,40 54,29 61,22 70,21! 67,28 68,37 73,47 70,58 50,60',d);
  g.Z('71,20! 62,27 60,34 65,40 63,50 67,62 80,56 74,34',-1,d);g.L('69,22 62,27 60,34 65,40 63,50',2);
  g.P('12,56 24,47 40,47 58,50 68,53 73,60 68,69 56,73 42,75 20,73',p);
  // lápida y duna cercanas
  g.P('19,38 17,17 21,9 30,7 37,13 41,34',s);g.L('23,17 34,15|24,23 32,22',1);
  g.P('6,58 15,49 22,40 28,31 36,24 48,21! 44,28 46,37 53,46 55,56 44,64 18,64',d);
  g.Z('49,20! 38,27 36,34 42,41 39,49 45,64 62,58 54,34',-1,d);g.L('47,22 38,27 36,34 42,41 39,49',2);
  g.L('15,55 22,50 28,53|23,44 28,40 32,43',2);
  g.P('44,51 55,53 64,51 68,60 68,73! 62,67 58,78! 52,70 46,80! 43,68 41,58',m);g.L('43,59 54,61 66,57',d[3]);g.L('47,68 51,64 55,68 59,62',d[3]);
  g.P('30,58 42,60 47,70 42,79 39,84 43,91 35,92 32,84 26,75',p);g.P('35,88 43,88 47,94! 33,94!',p);
  g.P('6,64 12,55 24,51 35,56 38,67 33,78 25,83 22,87 22,93 14,93 13,85 13,79 6,73',p);g.P('13,89 22,89 27,96! 11,96!',p);
  g.L('26,56 29,66 26,76',2);
  g.T('15,58,2.6 7,63,2.4 5,72,2.2',p);g.F([[5,70,3,86,3]],p);
  return g.end(15);
}

/* ---------- 15 · Huésped: llegó a la fiesta sin que nadie lo invitara ---------- */
const M15={
  capa:['#1a0e1a','#48182c','#7c2638','#ac3c48','#d8685c','#f0987c'],
  oro:['#1a0e1a','#6e4a2c','#b4863c','#e4c25c','#faec9c'],
  hueso:['#1a0e1a','#6e4a48','#ac9488','#dccdb8','#fbf4e2'],
  hueco:['#1a0e1a','#1a0e1a','#2a1626','#48182c']
};
function huespedF(){
  const g=lienzo(.78,5),{capa:t,oro:o,hueso:h,hueco:n}=M15;
  // capa al viento
  g.P('44,34 58,32 70,42 80,54 90,58 102,56! 97,65 104,74! 93,76 95,89! 84,85 80,98! 71,90 62,100! 54,91 45,99! 38,90 28,96! 30,78 30,56',t);
  g.L('62,40 72,58 88,70|58,42 68,64 80,88|54,44 60,68 62,92|68,46 80,60 96,66',1);g.L('70,48 80,58 90,63|60,54 68,74',5);
  // dentro no hay nadie
  g.P('38,44 48,46 52,58 51,74 47,90! 42,84 35,91! 34,74 33,56',n);
  g.P('47,46 53,56 54,74 51,92! 48,84 46,90! 48,72 45,56',o);
  // astas
  const as=s=>g.T(s,h);
  as('43,12,3 51,5,2.8 62,6,2.5 72,-2,2 76,-11,.6');as('52,8,2.2 53,-1,1.7 48,-8,.5');as('63,6,2 65,-4,1.6 61,-11,.5');as('67,3,2 78,4,1.6 86,-2,.5');
  as('31,14,3 24,7,2.8 13,9,2.4 5,2,1.9 4,-7,.6');as('22,9,2.1 22,0,1.6 27,-6,.5');as('12,9,1.8 5,13,1.4 -1,10,.5');
  // brazo que sostiene la capa
  g.T('60,46,7 74,46,5.6 80,36,4.4',t);g.F([[80,35,75,24,1.7],[81,34,82,21,1.7],[83,35,89,25,1.7]],h);g.P('75,37 78,31 85,32 86,38 81,42',o);
  // esclavina amarilla hecha jirones
  g.P('28,40 36,32 50,32 62,37 70,48 74,60! 66,55 65,66! 58,56 54,64! 49,54 43,61! 39,52 32,59! 30,50 22,54!',o);
  g.L('56,38 62,48 66,56|50,40 54,52|43,42 44,52|36,42 34,50',1);
  // brazo tendido
  g.T('34,48,7 24,54,6 15,57,5.4',t);g.P('17,50 12,52 10,59 15,64 20,62',o);
  g.T('13,57,2.8 8,58,2.6',h);g.F([[9,56,-3,50,1.8],[8,58,-6,57,1.8],[8,59,-4,65,1.8],[10,60,4,70,1.7]],h);
  // capucha con pico y máscara lisa
  g.P('30,41 25,31 25,19 31,10 40,6 50,9 60,13 71,12! 64,22 57,27 55,36 49,43 39,47',t);
  g.P('27,20 32,12 40,12 45,21 44,33 38,43 31,38 26,30',n,{c:0});
  g.P('26,20 30,14 36,14 39,21 38,30 33,41 28,34 25,27',h,{z:.8});
  g.L('35,15 33,20 36,24 34,28',1);
  g.L('46,10 52,20 51,32 46,41|53,12 58,18 56,26',1);g.L('42,8 48,16 49,24',5);
  return g.end(16,88);
}
function huespedB(){
  const g=lienzo(.78,5),{capa:t,oro:o,hueso:h}=M15;
  const as=s=>g.T(s,h);
  as('48,14,3 39,6,2.8 26,8,2.5 16,1,2 11,-8,.6');as('37,8,2.2 35,-1,1.7 40,-8,.5');as('25,8,2 23,-2,1.6 27,-9,.5');as('20,5,1.9 10,8,1.5 2,3,.5');
  as('60,14,3 66,8,2.7 75,9,2.3 83,2,1.8 84,-7,.6');as('66,9,2 67,0,1.6 62,-6,.5');as('76,9,1.8 84,13,1.4 90,9,.5');
  g.T('64,48,7 76,48,5.6 84,40,4.6',t);g.T('84,40,2.8 88,35,2.4',h);g.F([[87,36,85,24,1.8],[88,35,92,24,1.8],[89,36,98,29,1.8],[89,38,99,38,1.7]],h);g.P('79,40 83,35 89,39 88,45 83,47',o);
  g.P('34,38 50,34 66,40 72,54 74,70 80,82 92,90! 80,91 80,101! 70,93 61,102! 53,94 44,102! 37,94 26,101! 23,92 10,97! 13,86 1,84! 12,76 6,66! 18,66 26,52',t);
  g.L('34,56 26,72 14,82|40,58 34,78 28,96|48,60 46,80 45,98|56,60 58,80 61,97|64,58 68,76 78,94',1);g.L('29,58 22,70|44,62 40,82|61,62 64,80',5);
  g.P('42,48 40,42 34,42 27,47! 30,28 37,14 47,7 57,7 65,13 68,24 66,36 64,46',t);
  g.L('47,9 46,22 49,36|39,14 35,26 34,37',1);g.L('58,11 60,20 58,30',5);
  g.P('26,46 36,36 50,33 64,38 74,50 77,64! 69,58 66,71! 58,60 52,73! 46,61 38,72! 34,59 25,67! 25,56 16,60!',o);
  g.L('32,46 29,57|42,44 41,60|52,44 52,62|62,46 66,58',1);
  return g.end(13,88);
}
const B=window.BICHOS=window.BICHOS||{},memo=f=>{let c;return()=>c||(c=f());};
for(const[i,f,b]of[[4,caballoF,caballoB],[5,bestiaF,bestiaB],[6,carpaF,carpaB],[7,caracoladaF,caracoladaB],[14,camelloF,camelloB],[15,huespedF,huespedB]])B[i]={front:memo(f),back:memo(b)};
})();
