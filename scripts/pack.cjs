// Versión de PC: una carpeta que se abre con doble clic en index.html, y su zip. Uso: npm run pc
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=path.join(__dirname,'..'),out=path.join(root,'dist/Proyecto-Pisito-PC');
fs.rmSync(out,{recursive:true,force:true});fs.cpSync(path.join(root,'web'),out,{recursive:true});
fs.renameSync(path.join(out,'index.html'),path.join(out,'JUGAR.html'));
execFileSync('powershell.exe',['-NoProfile','-Command',`Compress-Archive -Path '${out}' -DestinationPath '${out}.zip' -Force`]);
console.log('dist/Proyecto-Pisito-PC.zip',Math.round(fs.statSync(out+'.zip').size/1e5)/10+' MB');
