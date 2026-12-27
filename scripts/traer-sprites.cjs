// Baja a referencias/pokemon el frente y la espalda de todas las especies de web/dex.js y web/dex-datos.js. Uso: npm run sprites:traer
// Fuente: repositorio público PokeAPI/sprites. Son dibujos de Nintendo / Game Freak: solo para uso privado, no los publiquéis.
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'../referencias/pokemon'),B='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';
const read=f=>fs.existsSync(f)?fs.readFileSync(f,'utf8'):'';
const raw=read(path.join(__dirname,'../web/dex.js'))+'\n'+read(path.join(__dirname,'../web/dex-datos.js'));
const ids=[...new Set([...raw.matchAll(/^(?:.*`)?(\d+)\|/gm)].map(m=>+m[1]))].sort((a,b)=>a-b);
const G='versions/generation-v/black-white/',png=b=>b.length>60&&b.readUInt32BE(0)===0x89504e47;
async function get(urls){for(const u of urls)for(let k=0;k<3;k++)try{const r=await fetch(B+u);if(r.status===404)break;if(!r.ok)throw 0;const b=Buffer.from(await r.arrayBuffer());if(png(b))return b;break}catch{await new Promise(r=>setTimeout(r,350*(k+1)))}return null}
(async()=>{fs.mkdirSync(dir,{recursive:true});const q=ids.flatMap(n=>[[n,''],...(n<=649?[[n,'back/']]:[])]),miss=[];let ok=0;
await Promise.all(Array.from({length:16},async()=>{for(let j;j=q.shift();){const [n,s]=j,f=path.join(dir,n+(s?'-back':'')+'.png');if(fs.existsSync(f)){ok++;continue}
const b=await get([...(n<=649?[G+s+n+'.png']:[]),s+n+'.png']);b?(fs.writeFileSync(f,b),ok++):miss.push(n+(s?' espalda':''))}}));
console.log(ids.length+' especies, '+ok+' imágenes.'+(miss.length?' Faltan: '+miss.join(', '):''))})();
