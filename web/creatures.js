/* Criaturas provisionales, una por tipo. Diseños propios a partir de las referencias del equipo.
   Se dibujan una vez sobre una rejilla de 84 × 84 y miran a la derecha. */
(() => {
  'use strict';
  const N=84,INK='#080810';
  let g,seed;
  const rnd=n=>{seed=(seed*16807)%2147483647;return seed/2147483647*n};
  const put=(x,y,k)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<N&&y<N)g[y*N+x]=k};
  // Pinta una capa con su propio contorno interior.
  function layer(test,x0,y0,x1,y1,ink=INK){
    const cells=new Map();
    for(let y=Math.floor(y0)-1;y<=y1+1;y++)for(let x=Math.floor(x0)-1;x<=x1+1;x++){const k=test(x,y);if(k)cells.set(y*N+x,[x,y,k])}
    if(ink)for(const [x,y] of cells.values())for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(!cells.has((y+b)*N+x+a))put(x+a,y+b,ink);
    for(const [x,y,k] of cells.values())put(x,y,k);
  }
  const vivid={};
  function ink3(r){
    const id=r.join();if(vivid[id])return vivid[id];
    const boost=(h,k,l)=>{const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),m=(v[0]+v[1]+v[2])/3;return '#'+v.map(x=>Math.max(0,Math.min(31,Math.round((m+(x-m)*k+l)/8.23)))).map(x=>Math.round(x*8.23).toString(16).padStart(2,'0')).join('')};
    return vivid[id]=[boost(r[0],1.35,-6),boost(r[1],1.4,4),boost(r[2],1.35,6),'#ffffff'];
  }
  const tone=(r,s,x,y)=>{const c=ink3(r),d=(x+y)&1?.04:-.04,v=s+d;return v>.8?c[3]:v>-.02?c[2]:v>-.62?c[1]:c[0]};
  function E(cx,cy,rx,ry,r,rot=0,ink){
    const a=Math.cos(rot),b=Math.sin(rot),m=Math.max(rx,ry);
    layer((x,y)=>{const u=x-cx,v=y-cy,p=(u*a+v*b)/rx,q=(v*a-u*b)/ry;return p*p+q*q<=1?tone(r,-u/m*.6-v/m*.95+.05,x,y):null},cx-m,cy-m,cx+m,cy+m,ink);
  }
  function P(pts,r,ink){
    const X=pts.map(p=>p[0]),Y=pts.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y);
    layer((x,y)=>{
      let on=false;
      for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [a,b]=pts[i],[d,e]=pts[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)on=!on}
      return on?tone(r,.75-(x-x0)/(x1-x0+1)*.9-(y-y0)/(y1-y0+1)*.55,x,y):null;
    },x0,y0,x1,y1,ink);
  }
  // Tubo de grosor variable.
  function L(pts,w,r,w2=w,ink){
    const seg=[];for(let i=1;i<pts.length;i++)seg.push([pts[i-1],pts[i]]);
    const X=pts.map(p=>p[0]),Y=pts.map(p=>p[1]),m=Math.max(w,w2);
    layer((x,y)=>{
      let best=9,side=0;
      seg.forEach(([[a,b],[d,e]],i)=>{
        const l=(d-a)**2+(e-b)**2||1,k=Math.max(0,Math.min(1,((x-a)*(d-a)+(y-b)*(e-b))/l)),q=(i+k)/seg.length,u=x-a-(d-a)*k,v=y-b-(e-b)*k,z=Math.hypot(u,v)/(w+(w2-w)*q);
        if(z<best){best=z;side=-(u*.6+v)/(w||1)}
      });
      return best<=1?tone(r,side*.9+.1,x,y):null;
    },Math.min(...X)-m,Math.min(...Y)-m,Math.max(...X)+m,Math.max(...Y)+m,ink);
  }
  const R=(x,y,w,h,k)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)put(x+i,y+j,k)};
  const eye=(x,y,r,iris,look=1)=>{E(x,y,r,r,['#d9cfc0','#f4ecd8','#fffbe9','#fffdf5']);R(x+look-1,y-1,3,3,iris);R(x+look,y-1,1,3,INK);put(x+look-1,y-1,'#fff')};
  const window_=(x,y,w=3,h=4)=>{R(x-1,y-1,w+2,h+2,INK);R(x,y,w,h,'#ffc75e');R(x,y,w,1,'#fff0b0')};
  function flame(x,y,s){
    P([[x-4*s,y],[x-4*s,y-4*s],[x-1*s,y-7*s],[x,y-13*s],[x+3*s,y-7*s],[x+4*s,y-3*s],[x+3*s,y]],['#c8321f','#ee5a24','#ff8b2c','#ffb63d'],'#7a1c22');
    P([[x-2*s,y],[x-1*s,y-4*s],[x,y-7*s],[x+2*s,y-3*s],[x+1.5*s,y]],['#ffc53f','#ffe06a','#fff3a6','#fffbd8'],null);
  }

  const paint=[
    // Fuego. Un gavial con hábito y brasas en las manos.
    ()=>{
      const cloth=['#3a2230','#553140','#744555','#93606b'],skin=['#4f6a55','#74906a','#9db783','#cfdca2'];
      L([[26,70],[14,74],[6,68],[7,58]],6,skin,2);
      for(const [x,y] of [[20,66],[13,67],[7,63],[4,57]])P([[x-3,y+2],[x,y-5],[x+3,y+2]],skin);
      flame(8,57,.9);
      P([[27,34],[53,34],[60,78],[19,78]],cloth);
      for(const x of [28,36,47])L([[x+2,52],[x,76]],.7,['#3a2230','#3a2230','#3a2230','#553140'],.7,null);
      L([[25,55],[54,55]],1.4,['#a88a57','#cfb277','#ead7a0','#fff2c8']);L([[34,56],[33,68]],1.1,['#a88a57','#cfb277','#ead7a0','#fff2c8']);
      E(33,46,10,8,cloth,.5);E(51,46,10,8,cloth,-.5);
      E(41,34,17,8,cloth);E(41,31,12,5,['#26161f','#2f1b28','#3a2230','#3a2230']);
      P([[44,16],[60,17],[78,12],[82,14],[81,18],[62,23],[45,29]],skin);
      L([[47,24],[62,21],[80,17]],.6,[INK,INK,INK,INK],.6,null);
      for(let i=0;i<9;i++)put(52+i*3,22-Math.round(i*.55),'#fff7dc');
      E(41,21,10,10,skin);E(43,13,5,4,skin);eye(44,14,3.4,'#e0532d',1);R(78,12,2,1,INK);
      E(42,49,6,4,skin);flame(43,47,1.05);
    },
    // Agua. Un pez que lleva su casa y su mástil a cuestas.
    ()=>{
      const fish=['#9c3b3c','#d45f45','#f38c55','#ffc47e'],fin=['#1d5f86','#2f93b4','#5cc9d3','#b6f3e8'],wood=['#59352f','#865138','#b27a49','#dcae6e'],straw=['#8a6230','#bb8d3e','#e2bc5c','#f9e394'];
      P([[14,56],[1,40],[4,54],[0,72],[8,70]],fin);
      P([[28,68],[22,80],[36,77],[42,68]],fin);
      E(43,56,33,18,fish);E(48,64,25,8,['#e0a06a','#f7c98a','#ffe5b0','#fff3cf'],0,null);
      for(let j=0;j<4;j++)for(let i=0;i<6;i++){const x=17+i*6+(j%2)*3,y=48+j*5;if(x<50){R(x,y,3,1,'#b84a40');put(x+3,y-1,'#b84a40');put(x-1,y-1,'#b84a40')}}
      P([[40,58],[30,70],[46,69],[50,60]],fin);
      L([[27,40],[25,71]],1.4,wood);L([[48,38],[51,73]],1.4,wood);
      eye(63,51,7,'#e9a22c',1);R(62,49,5,5,INK);R(62,49,2,2,'#fff');
      L([[71,62],[76,60]],.8,[INK,INK,INK,INK],.8,null);
      L([[34,22],[34,2]],1,wood);P([[35,3],[46,6],[35,10]],['#a42f3d','#d34a48','#f1705a','#ffa07c']);
      P([[24,26],[51,26],[53,40],[22,40]],['#a8896b','#d1b48b','#efdab0','#fff3d6']);
      for(const x of [30,45])L([[x,27],[x,40]],.8,wood,.8,null);L([[23,34],[52,34]],.7,wood,.7,null);
      window_(34,29,4,4);window_(47,29,3,4);
      P([[18,28],[28,13],[46,13],[57,28]],straw);for(let i=0;i<8;i++)L([[29+i*2.3,15],[22+i*4.4,27]],.4,['#8a6230','#8a6230','#a97a37','#bb8d3e'],.4,null);
    },
    // Planta. Una rana tranquila con una torre entramada.
    ()=>{
      const skin=['#3d6236','#639044','#93bd55','#cfe58a'],roof=['#6c2b35','#9d4340','#c9644c','#ed9a68'],wall=['#a8896b','#d9c096','#f3e2b9','#fff7dc'],wood=['#3f2a2b','#5c3c33','#7b5540','#9b724e'];
      L([[2,79],[40,76],[82,70]],3,['#54382f','#7b543a','#a5794d','#cda36a'],2);
      P([[70,68],[74,58],[82,56],[79,66]],skin);
      L([[22,64],[9,60],[8,73],[17,74]],4.5,skin,3);
      E(37,62,24,14,skin);E(58,54,16,12,skin);
      E(57,61,14,5,['#a9b777','#cfd691','#eeedb5','#fbf9d6'],0,null);L([[47,59],[60,62],[73,56]],.7,['#304b2c','#304b2c','#304b2c','#304b2c'],.7,null);
      E(59,43,7,7,skin);eye(61,43,5,'#e6a93a',1);R(60,42,4,2,INK);
      L([[52,68],[56,76],[64,76]],3.4,skin,2.4);L([[31,70],[30,77],[39,78]],3.8,skin,2.4);
      for(const [x,y,r] of [[22,60,2.5],[30,68,2],[42,55,2]])E(x,y,r,r*.8,['#3d6236','#4e7a3b','#639044','#639044'],0,null);
      P([[19,46],[45,46],[42,53],[22,53]],['#6a6470','#8d8790','#b3adad','#d8d2c6']);
      P([[21,28],[43,28],[43,46],[21,46]],wall);P([[24,13],[40,13],[40,28],[24,28]],wall);
      for(const a of [[21,37,43,37],[32,28,32,46],[22,45,31,38],[42,45,33,38],[24,20,40,20],[32,14,32,28]])L([[a[0],a[1]],[a[2],a[3]]],.7,wood,.7,null);
      window_(25,31,3,4);window_(37,31,3,4);window_(27,22,3,3);window_(35,22,3,3);
      P([[17,30],[23,23],[42,23],[47,30]],roof);P([[21,15],[32,1],[43,15]],roof);
      L([[32,2],[32,-1]],.7,wood);E(20,48,5,3,skin);E(45,48,4,3,skin);
    },
    // Rayo. Un lagarto zancudo con un palacio y un pararrayos.
    ()=>{
      const skin=['#a35a1b','#dd9022','#fbc531','#fff08a'],wall=['#4c2a55','#7a3f6e','#a95a85','#dd8fa5'],stone=['#5f6d8f','#8fa1bd','#c4d2dd','#f3f7ee'],gold=['#a35a1b','#dd9022','#fbc531','#fff6ad'];
      L([[18,48],[7,56],[5,74]],3,skin,1.4);
      for(const [a,b] of [[25,20],[46,51]]){L([[a,52],[a-3,64],[b,78]],2.4,skin,1.8);L([[b,78],[b+5,79]],1.6,skin)}
      E(36,50,21,9,skin);
      for(const [a,b] of [[32,34],[54,60]]){L([[a,52],[a+3,65],[b,79]],2.8,skin,2);L([[b,79],[b+6,79]],1.8,skin)}
      L([[52,48],[60,40]],6,skin,6);
      P([[55,30],[66,29],[82,35],[80,39],[64,40]],skin);P([[56,40],[66,41],[77,45],[74,49],[58,48]],skin);P([[62,40],[79,39],[75,45],[64,43]],['#701f35','#a2303f','#cf4b49','#cf4b49'],null);
      for(let i=0;i<5;i++){put(66+i*3,40,'#fffbe0');put(66+i*2,43,'#fffbe0')}
      eye(62,32,4,'#7d2f8e',1);
      P([[21,30],[49,30],[51,46],[19,46]],wall);P([[27,12],[43,12],[43,31],[27,31]],wall);
      for(const x of [21,34,47])L([[x,31],[x,45]],1,stone,1,null);for(const x of [28,42])L([[x,13],[x,30]],1,stone,1,null);
      L([[19,30],[51,30]],1.5,stone);L([[25,13],[45,13]],1.4,stone);
      window_(26,35,4,5);window_(38,35,4,5);window_(33,18,4,6);
      E(35,9,7,6,gold);L([[35,4],[35,-1]],.8,stone);
      P([[41,7],[49,0],[47,5],[53,5],[44,13],[46,8]],['#fff06b','#fff9ae','#ffffe4','#fff'],'#a35a1b');
    },
    // Psíquico. Un caballo blanco con tres ojos y demasiadas bocas.
    ()=>{
      const coat=['#8f8ba8','#c3bfd0','#ece7e6','#fffdf4'],mane=['#4a3148','#75485f','#a56b72','#d29a86'],rim=['#1c1626','#2c2138','#3a2d49','#3a2d49'],pink=['#8b3a52','#bb5a66','#e48783','#ffb8a4'];
      L([[13,46],[4,54],[5,70]],4,mane,1.6);
      for(const [a,b] of [[20,17],[41,43]]){L([[a,58],[b,69],[b,77]],2.6,coat,2);R(b-3,76,6,3,'#4a3148')}
      E(29,51,19,12,coat);
      for(const [a,b] of [[25,25],[37,37]]){L([[a,58],[b,70],[b,78]],3.2,coat,2.4);R(b-3,77,7,3,'#4a3148')}
      L([[40,48],[53,28]],9,coat,8);
      for(let i=0;i<9;i++)L([[48-i*2.2,12+i*4],[39-i*2.3,19+i*4],[37-i*1.8,28+i*3.4]],2,mane,.8);
      P([[49,14],[45,1],[55,9]],coat);P([[62,9],[68,0],[70,14]],coat);P([[50,11],[48,5],[54,10]],pink,null);P([[65,10],[67,4],[69,13]],pink,null);
      E(59,25,15,15,coat);
      E(49,46,7,9,coat,.35);E(72,45,7,9,coat,-.35);E(60,45,9,11,coat);
      P([[53,48],[67,48],[65,63],[55,63]],['#4c1c31','#701f35','#8b2c3e','#8b2c3e']);R(56,48,9,2,'#fff7dc');R(57,60,6,2,'#f0d7b4');E(60,57,3,3,pink,0,null);
      for(const x of [48,73]){R(x-3,51,6,3,'#701f35');R(x-3,50,6,1,'#f0d7b4')}
      R(56,41,2,3,INK);R(63,41,2,3,INK);R(46,43,2,2,INK);R(74,43,2,2,INK);
      for(const [x,y] of [[50,25],[60,19],[70,25]]){E(x,y,5,6,rim);E(x,y,3,3,['#c8751c','#f3a727','#ffd34d','#fff3a0'],0,null);R(x,y-1,1,3,INK)}
    },
    // Siniestro. Una mole de lana negra con máscara de pico.
    ()=>{
      const fur=['#120f1b','#211b2f','#362e4b','#584d70'],beak=['#1a1722','#35303f','#5c5563','#96909a'],red=['#7a1c22','#b72d31','#ee5146','#ffa07c'];
      const strand=(x,y,l,w,d=0)=>L([[x,y],[x+d*.5+rnd(2)-1,y+l*.6],[x+d+rnd(3)-1.5,y+l]],w,fur,.7,'#0b0912');
      seed=4242;
      for(let r=0;r<5;r++)for(let i=0;i<6;i++){strand(9+i*4,38+r*8,11,2.4,-2);strand(55+i*4,38+r*8,11,2.4,2)}
      E(42,33,30,25,fur);
      for(let r=0;r<5;r++)for(let i=0;i<13;i++){const u=(i-6)/6.5,x=42+u*(18+r*3.2),y=9+r*8+Math.abs(u)*(11-r);strand(x,y,13,2.3,u*5)}
      for(const x of [15,66])for(let i=0;i<4;i++)L([[x-4+i*4,74],[x-5+i*4,80]],1.2,beak,.8);
      E(48,30,12,13,beak);
      P([[41,31],[57,31],[56,44],[51,66],[47,66],[42,46]],beak);
      L([[48,34],[49,63]],.8,['#96909a','#96909a','#c9c2c0','#c9c2c0'],.6,null);
      L([[42,46],[47,66]],.9,red,.6,null);L([[56,46],[51,66]],.9,red,.6,null);
      for(const x of [42,55]){E(x,28,4.6,4.6,red);E(x,28,2.6,2.6,['#fff0cf','#fff6df','#fff','#fff'],0,null);R(x,27,2,2,INK)}
      for(let i=0;i<5;i++)strand(38+i*5,14,9,2,(i-2)*1.4);
    },
    // Cielo. Una carpa de tela que nada en el viento.
    ()=>{
      const blue=['#21315f','#345a97','#5b93c9','#a8d6ea'],white=['#97a7c4','#cbd8e4','#f1f6f2','#fff'],red=['#8a2437','#c43e45','#ee6a58','#ffab88'],gold=['#8d6208','#d29b29','#f8cf55','#fff3a6'];
      L([[10,66],[22,72],[36,66],[52,74],[66,70]],1.6,red,.9);L([[8,60],[20,63],[34,58],[48,65]],1.4,white,.8);
      P([[18,47],[2,30],[8,48],[0,64],[19,56]],red);P([[14,48],[5,38],[9,49],[5,58]],white,null);
      L([[16,51],[30,44],[46,42],[60,32]],10,blue,15);
      P([[36,30],[28,14],[44,21],[52,24]],red);P([[42,56],[36,70],[52,64],[56,51]],red);
      L([[20,56],[33,52],[47,51],[58,44]],2.8,white,4,null);
      for(let r=0;r<4;r++)for(let i=0;i<5;i++){
        const k=i/5,x=20+k*31+(r%2)*3,y=45-k*8+(r-1.5)*5.2;
        E(x,y,2.8,2.8,r>2?white:blue,0,'#21315f');put(x-1,y-1,'#d7f1f4');
      }
      P([[52,17],[60,15],[63,49],[54,53],[50,36]],white);
      E(67,31,8,16,gold,.12);E(68,31,5,12,['#1c1626','#26203a','#312a4c','#312a4c'],.12,null);
      E(56,26,6,6,white);E(57,26,4,4,gold,0,null);E(58,26,2.4,2.4,[INK,INK,INK,INK],0,null);put(57,25,'#fff');
      R(53,40,6,2,'#c43e45');R(54,43,5,1,'#c43e45');
      for(const [x,y] of [[72,8],[78,22],[74,56]])L([[x-9,y],[x,y-1],[x+4,y+1]],.5,['#d7f1f4','#d7f1f4','#fff','#fff'],.5,null);
    },
    // Tierra. Una colonia de caracoles que se mueve como un solo cuerpo.
    ()=>{
      const stalk=['#4f5a2c','#77823a','#a4aa52','#d2d286'],body=['#8a6a56','#b9957a','#e0c3a0','#f8e6c6'],shells=[['#7b4a31','#b0743f','#dda75d','#ffe0a0'],['#8d6a57','#c09b7c','#eed4ae','#fff5dc'],['#5e3238','#92524a','#c98467','#f3bf95']];
      L([[40,80],[42,60],[38,40],[44,20],[42,6]],2,stalk,1);L([[41,58],[60,44],[70,30]],1.5,stalk,.8);L([[39,46],[20,34],[12,20]],1.5,stalk,.8);L([[42,68],[24,62]],1.4,stalk,.8);
      const snail=(x,y,r,k,dir,face)=>{
        L([[x-dir*r*1.1,y+r],[x+dir*r*1.3,y+r],[x+dir*r*1.9,y+r*.2]],r*.34,body,r*.3);
        if(face){for(const d of [0,3])L([[x+dir*(r*1.7+d*.6),y],[x+dir*(r*1.9+d),y-r*.75]],.7,body,.7);for(const d of [0,3]){const ex=x+dir*(r*1.9+d),ey=y-r*.8;R(ex-1,ey-1,3,3,'#fffbe9');R(ex,ey,2,2,INK)}}
        E(x,y,r,r,shells[k]);
        const pts=[];for(let i=0;i<=26;i++){const a=i*.42*dir+1,q=r*.82*(1-i/28);pts.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}
        for(const [a,b] of pts){put(a,b,shells[k][0])}
      };
      snail(20,66,7,2,-1,true);snail(60,70,7,1,1,true);snail(46,71,8,0,1);snail(34,60,7,1,-1);snail(52,57,7,2,1);
      snail(16,40,6,0,-1,true);snail(27,44,6,2,-1);snail(63,42,6,1,1);snail(40,46,8,0,1);snail(70,29,5,2,1,true);snail(12,21,4,1,-1);
      snail(39,31,6,1,-1);snail(46,17,9,0,1,true);
    },
    // 8 · Tortuga joven. Lleva un brote en una maceta de barro.
    ()=>{
      const skin=['#7a6a3a','#a8974f','#d3c578','#f3eab0'],shell=['#5b4632','#86684a','#b28f63','#dcbf8b'],leaf=['#2f5f35','#4d8f43','#83bf52','#c9ec85'];
      L([[18,66],[8,70]],3,skin,1);for(const x of [26,54])L([[x,62],[x-1,76]],5.5,skin,5.5);
      E(40,56,25,16,shell);P([[18,60],[62,60],[58,69],[22,69]],skin);
      for(const x of [29,41,53])E(x,51,5,6,['#6d543b','#9a7852','#c9a673','#ecd5a0'],0,'#5b4632');
      E(67,46,12,11,skin);L([[62,51],[69,54],[77,50]],.7,[INK,INK,INK,INK],.7,null);eye(70,43,4,'#7b4a1d',1);
      P([[33,30],[49,30],[46,42],[36,42]],['#8a4030','#b9603f','#dd8a59','#f8ba83']);L([[32,30],[50,30]],1.6,['#8a4030','#b9603f','#dd8a59','#f8ba83']);
      L([[41,29],[41,16]],1.3,leaf);P([[41,20],[28,8],[25,18],[34,23]],leaf);P([[41,17],[50,3],[58,11],[50,20]],leaf);
    },
    // 9 · Tortuga adulta. Una ciudad de adobe en ruinas y un árbol sobre roca viva.
    ()=>{
      const skin=['#5d5236','#857748','#b0a166','#dcd29a'],rock=['#4b4957','#716e7c','#9d99a0','#d3cdc6'],mud=['#8f5f3c','#c08c55','#e5bd7c','#fbe3ab'],leaf=['#234b33','#3c7741','#69a94c','#b9dd74'],wood=['#3f2a2b','#5c3c33','#7b5540','#9b724e'];
      for(const x of [18,46])L([[x,60],[x-1,74]],6.5,rock,6);
      L([[11,60],[2,68]],4,skin,1);
      P([[2,58],[8,44],[20,38],[52,38],[64,46],[68,60],[56,68],[12,68]],rock);
      for(const [x,y] of [[9,46],[60,47],[34,41]])P([[x-6,y+5],[x-1,y-9],[x+5,y+5]],rock);
      for(const a of [[14,58,24,48],[30,64,38,52],[48,63,54,52]])L([[a[0],a[1]],[a[2],a[3]]],.6,['#4b4957','#4b4957','#4b4957','#4b4957'],.6,null);
      for(const x of [27,57])L([[x,62],[x,76]],7.5,skin,7);for(const x of [27,57])for(let i=-1;i<2;i++)R(x+i*5-1,80,3,3,'#efe5c8');
      E(71,50,12,11,skin);P([[72,50],[83,53],[80,60],[70,59]],rock);P([[62,42],[70,31],[74,42]],rock);eye(72,47,3.4,'#d98a2b',1);L([[66,41],[77,45]],1.4,rock);
      P([[36,24],[56,24],[56,40],[36,40]],mud);P([[43,12],[51,12],[51,26],[43,26]],mud);for(const x of [36,41,46,51])R(x,21,3,3,'#e5bd7c');for(const x of [43,49])R(x,9,3,3,'#e5bd7c');
      P([[50,24],[56,24],[56,34]],['#17121f','#17121f','#2b2130','#2b2130'],null);
      window_(39,30,3,5);window_(46,16,2,4);R(47,32,5,8,INK);
      L([[20,42],[19,28],[23,18]],2.6,wood,1.4);E(13,20,11,8,leaf);E(29,15,11,8,leaf);E(20,10,11,8,leaf);
    },
    // 10 · Mono joven con cola de azufre.
    ()=>{
      const fur=['#8c3a1c','#c65f25','#ee9238','#ffc86d'],face=['#c08a5a','#e6b985','#f8dcae','#fff2d2'];
      L([[28,64],[13,64],[9,50],[15,40]],2.6,fur,2);flame(15,41,1.5);
      L([[36,62],[30,74],[37,78]],4,fur,3);L([[49,62],[55,74],[61,78]],4,fur,3);
      E(43,56,13,14,fur);E(45,58,8,10,face,0,null);
      L([[33,50],[24,56],[27,64]],3,fur,2.6);L([[53,50],[63,53],[67,45]],3,fur,2.6);E(67,44,3.4,3.4,face);
      E(29,29,6,7,face);E(61,29,6,7,face);E(45,29,17,16,fur);E(47,34,13,10,face,0,null);
      P([[36,16],[42,4],[46,13],[53,5],[54,17]],['#c65f25','#ee9238','#ffc86d','#fff0a8']);
      eye(41,30,4,'#7b2a1d',1);eye(55,30,4,'#7b2a1d',1);R(47,35,2,1,INK);R(50,35,2,1,INK);L([[43,39],[49,42],[56,39]],.8,['#8a2c2c','#8a2c2c','#8a2c2c','#8a2c2c'],.8,null);
      P([[38,45],[53,45],[45,53]],['#c9a21f','#efcf3c','#fff07c','#fffbd0']);
    },
    // 11 · Mono adulto. Élitros, antenas y cuatro brazos.
    ()=>{
      const fur=['#6e2719','#a8441f','#e07a2c','#ffbb5c'],plate=['#1f3b45','#2f6b6e','#4fa894','#aee8b8'],face=['#a87450','#dba878','#f5d3a2','#ffedc8'],wing=['#d98d2c','#f4bd4f','#ffe08a','#fff7cf'];
      P([[36,36],[8,14],[2,34],[14,52],[33,50]],wing);P([[34,46],[6,50],[8,66],[30,58]],wing);
      for(const a of [[34,40,6,28],[33,46,9,44],[31,50,10,58]])L([[a[0],a[1]],[a[2],a[3]]],.6,['#a8641f','#a8641f','#a8641f','#a8641f'],.6,null);
      L([[37,58],[29,68],[34,79]],4.2,fur,3);L([[49,58],[59,66],[58,79]],4.2,fur,3);for(const x of [35,60])L([[x-2,80],[x+5,80]],2,plate);
      P([[33,34],[56,34],[53,60],[38,60]],plate);for(const y of [42,49,56])L([[36,y],[53,y]],.7,['#1f3b45','#1f3b45','#1f3b45','#1f3b45'],.7,null);
      L([[53,49],[66,55],[74,49]],2.6,fur,2.2);L([[35,48],[25,54],[23,62]],2.6,fur,2.2);
      L([[54,38],[68,38],[73,26]],3.6,fur,3);flame(73,25,1.3);L([[35,38],[24,34],[21,24]],3.6,fur,3);flame(21,23,1.1);
      E(45,23,13,12,fur);E(47,26,10,8,face,0,null);
      P([[33,17],[36,5],[43,12],[48,0],[52,12],[59,6],[57,18]],['#d9481f','#f58328','#ffc145','#fff3a0']);
      L([[40,12],[31,4],[26,6]],.9,plate,.9);L([[52,12],[63,4],[68,8]],.9,plate,.9);
      E(41,24,3.6,4.4,['#8b2020','#d23c2c','#ff7a4f','#ffe0b0']);E(53,24,3.6,4.4,['#8b2020','#d23c2c','#ff7a4f','#ffe0b0']);R(41,25,2,2,INK);R(53,25,2,2,INK);
      L([[43,32],[52,32]],.8,[INK,INK,INK,INK],.8,null);R(45,31,1,2,'#fff');R(50,31,1,2,'#fff');
    },
    // 12 · Pingüino joven con una redoma por barriga.
    ()=>{
      const coat=['#223f6b','#35659e','#5b98cf','#aadcf0'],pale=['#a3b6c8','#d2e0e6','#f2f8f4','#fff'],gold=['#a8661d','#dd9a2c','#fccb4d','#fff0a0'],water=['#1d7f8f','#35b6b4','#7be6cf','#dbfff0'];
      E(34,77,7,3,gold);E(51,77,7,3,gold);L([[25,48],[16,58],[17,66]],4,coat,2.4);
      E(42,57,18,20,coat);E(45,59,13,15,pale,0,null);E(45,62,9,9,water,0,'#5f8ba0');R(42,50,7,4,'#e6f6f4');R(41,49,9,1,'#5f8ba0');for(const [x,y] of [[42,60],[48,63],[45,67]])R(x,y,2,2,'#eafff6');
      L([[59,48],[69,55],[68,63]],4,coat,2.4);
      E(43,27,17,16,coat);E(37,30,7,8,pale,0,null);E(52,30,7,8,pale,0,null);P([[36,12],[43,20],[51,11],[47,24],[40,24]],pale,null);
      eye(38,28,3.6,'#23406b',1);eye(53,28,3.6,'#23406b',1);P([[42,31],[56,34],[43,38]],gold);
    },
    // 13 · Pingüino adulto. Sudario, corona de alambique y vapor donde debería haber pies.
    ()=>{
      const coat=['#1c2a4e','#2f4a7c','#4f7bb0','#9cc6e0'],mist=['#4b5f95','#7d9bc6','#b4d6e6','#eefcf8'],copper=['#6e3322','#a85a33','#dd8f4f','#ffd394'],pale=['#8f9cba','#c4d0de','#edf3f2','#fff'],glow=['#2aa79b','#5fe0bd','#b4ffe0','#f2fff8'];
      for(let i=0;i<6;i++)L([[26+i*7,62],[22+i*8,72+i%2*4],[17+i*9,80-i%3*3]],4,mist,.9);
      P([[26,30],[14,42],[5,62],[11,71],[22,60],[30,46]],coat);P([[57,30],[69,40],[79,60],[74,70],[63,60],[54,46]],coat);
      for(const a of [[25,34,9,64],[58,34,75,64]])L([[a[0],a[1]],[a[2],a[3]]],1,copper,1,null);
      E(42,50,18,23,coat);E(45,52,11,18,pale,0,null);
      P([[39,40],[51,40],[49,46],[54,57],[50,63],[40,63],[36,57],[41,46]],glow,'#2c6c78');R(42,53,2,3,INK);R(48,53,2,3,INK);R(44,59,4,2,INK);
      E(44,22,13,12,coat);L([[34,26],[42,30],[54,26]],2.4,pale,2.4,null);
      P([[50,20],[70,25],[52,30]],copper);E(49,19,3.6,3.6,glow);R(49,18,2,3,INK);
      P([[31,14],[29,2],[36,8],[40,0],[45,7],[52,1],[54,9],[59,5],[56,15]],copper);L([[31,14],[56,14]],1.6,copper);
      L([[40,0],[58,-1],[66,6],[67,13]],1.2,copper,.9);R(66,16,2,3,'#b4ffe0');R(66,21,2,2,'#5fe0bd');
    },
    // 14 · Camello de duna. Las jorobas son arena y no paran de caer.
    ()=>{
      const sand=['#a56a35','#d59a4d','#f3c878','#fff0b8'],coat=['#6d4630','#9a6a43','#c7955f','#edc890'],cloth=['#6d2036','#a8374a','#dd6458','#ffaa7c'];
      L([[12,48],[6,60]],1.8,coat,1.4);
      for(const [a,b] of [[20,17],[52,54]])L([[a,54],[b,66],[b,78]],2.8,['#4f3326','#74503a','#9a6f4c','#b98d62'],2.4);
      E(35,48,25,12,coat);
      P([[10,42],[24,14],[37,42]],sand);P([[30,42],[45,20],[58,43]],sand);for(let i=0;i<9;i++){R(15+i*4,36-(i*7)%15,3,1,'#a56a35');put(12+i*5,45+(i*5)%9,'#f3c878')}
      P([[24,38],[44,38],[46,54],[22,54]],cloth);for(let i=0;i<4;i++){R(25+i*5,43,3,3,'#ffd98e');R(25+i*5,54,2,4,'#ffd98e')}
      for(const [a,b] of [[26,25],[48,48]])L([[a,56],[b,68],[b,79]],3.2,coat,2.8);
      L([[56,50],[68,48],[67,28]],5.5,coat,4.4);E(70,22,10,7,coat,.15);E(77,25,6,5,coat);
      P([[62,18],[58,8],[67,14]],coat);eye(70,19,3,'#4f2f1a',1);R(68,16,6,1,INK);R(80,23,1,2,INK);L([[74,29],[82,28]],.7,[INK,INK,INK,INK],.7,null);
      L([[64,18],[66,30]],1,cloth,1);
    }
  ];

  const cache=[];
  function sprite(type){
    if(cache[type])return cache[type];
    g=new Array(N*N);paint[type]();
    const edge=[];
    for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!g[y*N+x]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const k=g[(y+b)*N+x+a];return x+a>=0&&x+a<N&&k&&k!==INK}))edge.push(y*N+x);
    edge.forEach(i=>g[i]=INK);
    return cache[type]=[false,true].map(flip=>{
      const k=document.createElement('canvas');k.width=k.height=N;const p=k.getContext('2d');
      g.forEach((color,i)=>{if(color){p.fillStyle=color;const x=i%N;p.fillRect(flip?N-1-x:x,Math.floor(i/N),1,1)}});
      return k;
    });
  }
  // (x,y): centro. La criatura respira estirándose un píxel de su propia rejilla.
  function draw(ctx,type,x,y,size,t=0,flip=false){
    if(!paint[type])return;
    const k=sprite(type)[flip?1:0],u=size/N,breath=type===6||type===13?0:Math.sin(t*3)>0?u:0,lift=type===6||type===13?Math.round(Math.sin(t*2)*2)*u:0;
    ctx.save();ctx.imageSmoothingEnabled=false;
    ctx.drawImage(k,Math.round(x-size/2),Math.round(y-size/2+breath+lift),Math.round(size),Math.round(size-breath));
    ctx.restore();
  }
  // Sprites dibujados aparte (web/bichos-*.js), con vista de frente y de espaldas.
  const made={};
  function show(ctx,type,x,y,size,t=0,flip=false,back=false){
    const B=(window.BICHOS||{})[type];if(!B)return draw(ctx,type,x,y,size,t,flip);
    const rear=back&&!!B.back,id=type+(rear?'b':'f'),k=made[id]=made[id]||(rear?B.back:B.front)(),lift=Math.round(Math.sin(t*2.4)*size/96);
    ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(Math.round(x),Math.round(y));if(!rear&&!flip)ctx.scale(-1,1);
    ctx.drawImage(k,Math.round(-size/2),Math.round(-size/2+lift),Math.round(size),Math.round(size-lift));ctx.restore();
  }
  window.Creatures={draw:show};
})();
