// Empaqueta las imágenes del equipo en web/sprites.js. Uso: npm run sprites
// Deja en referencias/pokemon archivos PNG o GIF con el número de la Pokédex: 607.png (frente) y 607-back.png (espalda, opcional).
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'../referencias/pokemon'),out={},skip=[];
for(const f of fs.readdirSync(dir).sort()){
  const m=f.match(/^0*(\d+)(-back)?\.(png|gif)$/i);if(!m){if(!/\.txt$/.test(f))skip.push(f);continue}
  out[m[1]+(m[2]?'-back':'')]=`data:image/${m[3].toLowerCase()};base64,`+fs.readFileSync(path.join(dir,f)).toString('base64');
}
fs.writeFileSync(path.join(__dirname,'../web/sprites.js'),'/* Generado con: npm run sprites */\nwindow.SPRITES='+JSON.stringify(out)+';\n');
console.log(Object.keys(out).length+' imágenes.'+(skip.length?' Sin usar: '+skip.join(', '):''));
