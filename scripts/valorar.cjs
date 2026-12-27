/* Valora si nuestras criaturas parecen del mismo mundo que los sprites de referencias/pokemon.
   Uso: npm run valorar [-- 8,9,10]   ·   sale con código 1 si alguna suspende.
   MEDIDA (60 %): rasgos del píxel comparados con los sprites oficiales de 5.ª generación de tamaño parecido.
   OJO (40 %): rúbrica puntuada mirando el dibujo, guardada en docs/valoracion/ojo.json.
   Aprueba con 80 de nota final y al menos 70 en cada parte. */
const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
global.window=global;global.document={createElement:()=>createCanvas(1,1)};global.addEventListener??=()=>{};
const run=f=>(0,eval)(fs.readFileSync(path.join(R,'web',f),'utf8'));
fs.readdirSync(R+'/web').filter(f=>/^bichos-.*\.js$/.test(f)).sort().forEach(run);run('creatures.js');run('types.js');run('combate.js');if(fs.existsSync(R+'/web/dex-datos.js'))run('dex-datos.js');run('dex.js');
const PASS=80,MIN=70,N=96,REF=path.join(R,'referencias/pokemon');
const lum=(r,g,b)=>(.299*r+.587*g+.114*b)/255;
function traits(im){
  const c=createCanvas(N,N),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(im,0,0,N,N);
  const d=x.getImageData(0,0,N,N).data,on=(a,b)=>a>=0&&b>=0&&a<N&&b<N&&d[(b*N+a)*4+3]>127,key=(a,b)=>{const i=(b*N+a)*4;return d[i]<<16|d[i+1]<<8|d[i+2]};
  let area=0,x0=N,x1=0,y0=N,y1=0,edge=0,edgeL=0,edgeDark=0,dark=0,inner=0,sat=0,lone=0,same=0,pairs=0;const L=[],col=new Map(),hue=new Array(12).fill(0);let vivid=0;
  for(let b=0;b<N;b++)for(let a=0;a<N;a++)if(on(a,b)){
    const i=(b*N+a)*4,r=d[i],g=d[i+1],q=d[i+2],l=lum(r,g,q),M=Math.max(r,g,q),m=Math.min(r,g,q),s=M?(M-m)/M:0,k=key(a,b);
    area++;x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b);col.set(k,(col.get(k)||0)+1);
    const nb=[[a+1,b],[a-1,b],[a,b+1],[a,b-1]];
    if(nb.some(([u,v])=>!on(u,v))){edge++;edgeL+=l;if(l<.3)edgeDark++;continue}
    inner++;L.push(l);sat+=s*M/255;if(l<.2)dark++;
    if(s>.25&&M>60){const h=M===r?((g-q)/(M-m)+6)%6:M===g?(q-r)/(M-m)+2:(r-g)/(M-m)+4;hue[Math.floor(h*2)%12]++;vivid++}
    let eq=0;for(const [u,v] of nb){pairs++;if(key(u,v)===k){same++;eq++}}
    if(!eq&&![[1,1],[-1,1],[1,-1],[-1,-1]].some(([u,v])=>on(a+u,b+v)&&key(a+u,b+v)===k))lone++;
  }
  L.sort((a,b)=>a-b);const p=q=>L[Math.floor(q*(L.length-1))]||0;
  return {tamano:Math.max(x1-x0,y1-y0)+1,ocupacion:area/((x1-x0+1)*(y1-y0+1)),silueta:edge/Math.sqrt(area),contorno:edgeDark/edge,colores:col.size,luz:p(.5),contraste:p(.92)-p(.08),saturacion:sat/inner,lineas:dark/inner,sueltos:lone/inner,manchas:same/pairs,tonos:hue.filter(h=>h>vivid*.06).length};
}
const W={tamano:2,ocupacion:.5,silueta:1,contorno:2,colores:1.5,luz:1,contraste:1.5,saturacion:1.5,lineas:1,sueltos:1,manchas:2,tonos:1};
const sum=sp=>Battle.SPECIES[sp].b.reduce((a,b)=>a+b),band=s=>s<370?0:s<480?1:2,q=(a,p)=>{const i=p*(a.length-1),f=Math.floor(i);return a[f]+(a[Math.min(a.length-1,f+1)]-a[f])*(i-f)};
function measure(t,refs){
  let n=0,w=0;const bad=[],part={};
  for(const k in W){
    const a=refs.map(r=>r[k]).sort((x,y)=>x-y),lo=q(a,.1),hi=q(a,.9),span=Math.max((hi-lo)*.8,1e-3+(Math.abs(hi)*.12)),off=t[k]<lo?lo-t[k]:t[k]>hi?t[k]-hi:0,s=Math.max(0,1-off/span)*100;
    part[k]=Math.round(s);n+=s*W[k];w+=W[k];if(s<75)bad.push(`${k} ${+t[k].toFixed(2)} (${+lo.toFixed(2)}–${+hi.toFixed(2)})`);
  }
  return {nota:n/w,bad,part};
}
(async()=>{
  const refs={front:[],back:[]};
  for(const f of fs.readdirSync(REF)){const m=f.match(/^(\d+)(-back)?\.png$/);if(!m||+m[1]>649||!Battle.SPECIES[1000+ +m[1]])continue;refs[m[2]?'back':'front'].push({id:+m[1],b:band(sum(1000+ +m[1])),...traits(await loadImage(path.join(REF,f)))})}
  if(refs.front.length<20){console.error('Faltan referencias: npm run sprites:traer');process.exit(2)}
  const pool=(side,b,not)=>refs[side].filter(r=>r.b===b&&r.id!==not);
  const off=refs.front.map(r=>measure(r,pool('front',r.b,r.id)).nota).sort((a,b)=>a-b);
  const old=[];for(let i=0;i<8;i++){const c=createCanvas(N,N),keep=BICHOS[i];delete BICHOS[i];Creatures.draw(c.getContext('2d'),i,48,48,96,0);BICHOS[i]=keep;old.push(measure(traits(c),pool('front',band(sum(i)))).nota)}
  const eyeF=R+'/docs/valoracion/ojo.json',eye=fs.existsSync(eyeF)?JSON.parse(fs.readFileSync(eyeF,'utf8')):{};
  const want=process.argv[2]?process.argv[2].split(',').map(Number):Object.keys(BICHOS).map(Number),rows=[];
  for(const i of want){
    const b=band(sum(i)),f=measure(traits(BICHOS[i].front()),pool('front',b)),k=measure(traits(BICHOS[i].back()),pool('back',b)),med=f.nota*.65+k.nota*.35,e=eye[i],ojo=e?Object.values(e.puntos).reduce((a,x)=>a+x)/Object.keys(e.puntos).length*10:null,fin=ojo==null?null:med*.6+ojo*.4;
    rows.push({i,n:Battle.SPECIES[i].n,f,k,med,ojo,fin,ok:fin!=null&&fin>=PASS&&med>=MIN&&ojo>=MIN,nota:e?.nota});
  }
  const r=x=>x==null?'—':Math.round(x);
  console.log(`Oficiales entre sí: mediana ${r(q(off,.5))}, el 10 % más raro baja de ${r(q(off,.1))}. Dibujos geométricos antiguos: media ${r(old.reduce((a,b)=>a+b)/old.length)}.`);
  for(const x of rows)console.log(`${x.ok?'APTO ':x.fin==null?'?    ':'NO   '}${String(x.i).padStart(2)} ${x.n.padEnd(18)} medida ${r(x.med)} (frente ${r(x.f.nota)}, espalda ${r(x.k.nota)}) ojo ${r(x.ojo)} final ${r(x.fin)}${x.f.bad.length?'\n        frente: '+x.f.bad.join(' · '):''}${x.k.bad.length?'\n        espalda: '+x.k.bad.join(' · '):''}`);
  if(!process.argv[2]){
    fs.writeFileSync(R+'/docs/valoracion/INFORME.md',`# Valoración de las criaturas\n\nGenerado con \`npm run valorar\`. Aprueba con ${PASS} de nota final y al menos ${MIN} en cada parte.\n\n- **Medida (60 %).** Doce rasgos del dibujo (tamaño, contorno, número de colores, contraste, manchas, píxeles sueltos…) frente a ${refs.front.length} sprites de 5.ª generación, separados en tres grupos según la fuerza de la especie.\n- **Ojo (40 %).** Rúbrica de 0 a 10 puntuada mirando el dibujo: silueta, postura, tema, legibilidad y parentesco con la saga.\n- **Control.** Los sprites oficiales medidos entre sí sacan ${r(q(off,.5))} de mediana. Los primeros dibujos geométricos sacan ${r(old.reduce((a,b)=>a+b)/old.length)}.\n\n| Criatura | Medida | Ojo | Final | |\n|---|---:|---:|---:|---|\n${rows.map(x=>`| ${x.n} | ${r(x.med)} | ${r(x.ojo)} | ${r(x.fin)} | ${x.ok?'Apta':'Suspende'} |`).join('\n')}\n\n## Comentarios\n\n${rows.filter(x=>x.nota).map(x=>`- **${x.n}.** ${x.nota}`).join('\n')}\n`);
  }
  process.exit(rows.every(x=>x.ok)?0:1);
})();
