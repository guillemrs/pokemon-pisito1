// Personajes y emblemas del mapa. Los personajes se montan por capas paramétricas
// (piernas, falda, torso, abrigo, brazos, capa, cabeza, enseres) en un lienzo de 26×38;
// el contorno se deduce al final. Tintas planas, como en una portátil de 16 bits de color.
(() => {
  const FW=26,FH=38,CX=12,FLOOR=36;

  // --- Color: cada materia se reduce a la tinta más próxima de las cuatro de su figura
  // (dos tintas, piel y blanco); toda línea va en negro ---
  const LINE='#161326',WHITE='#f8f9fc';
  const C={
    fair:'#f6c9a0',pale:'#ecccb8',tan:'#d69a68',rosy:'#f2bd98',ink:'#2f2b40',black:'#3a374c',linen:'#ece6da',
    cream:'#e4cb9c',gold:'#eab542',leather:'#96603a',boot:'#633d2f',red:'#cf3f40',wine:'#ae2f48',teal:'#33918f',
    sage:'#64979a',blue:'#4a74b8',slate:'#72809c',navy:'#3b4870',brown:'#8b6245',umber:'#6b4738',ochre:'#b87c38',
    green:'#3e8650',plum:'#7a4e8a',grey:'#9294a6',steel:'#aab9c8',white:'#e9e8ee',yellow:'#f4c92f',cyan:'#6ff2ea',
    hairA:'#96502f',hairB:'#5f3a30',hairC:'#b05a30',hairD:'#3d3346',hairG:'#a09ca8',pink:'#e25a94',copper:'#dd7f48',line:LINE
  };
  const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
  const shadeCache=new Map();
  // Sombreado estilo NDS (5.ª generación): luz cálida arriba-izquierda y sombra fría añil abajo-derecha.
  function shade(hex,mode){
    if(hex===LINE||mode===3)return LINE;
    const k=hex+mode;
    if(!shadeCache.has(k)){
      let [r,g,b]=rgb(hex);
      if(mode===0){r=Math.min(255,Math.round(r+(255-r)*.26));g=Math.min(255,Math.round(g+(252-g)*.24));b=Math.min(255,Math.round(b+(235-b)*.16))}
      else if(mode===2){r=Math.max(0,Math.round(r*.72));g=Math.max(0,Math.round(g*.74));b=Math.min(255,Math.round(b*.84+10))}
      shadeCache.set(k,'#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join(''));
    }
    return shadeCache.get(k);
  }

  // --- Cabezas: 15 columnas (centro en la 7); fila 4 = coronilla, 13 = mentón ---
  // h pelo, a tocado, b adorno, w barba, k tinta; A/B claros; j, q, v, c oscuros. Cada vista empieza por su fila.
  const face={
    front:[[4,-3,3],[5,-4,4],[6,-4,4],[7,-4,4],[8,-4,4],[9,-4,4],[10,-4,4],[11,-3,3],[12,-3,3],[13,-2,2]],
    side:[[4,-3,3],[5,-4,4],[6,-4,4],[7,-4,4],[8,-4,4],[9,-4,4],[10,-4,5],[11,-3,4],[12,-3,4],[13,-1,3]]
  };
  const crown=['....hhhhhhh....','...hhhhhhhhh...','...hhhhhhhhh...'];
  const nape=[...crown,'...hhhhhhhhh...','...hhhhhhhhh...','...hhhhhhhhh...','...hhhhhhhhh...','....hhhhhhh....','.....hhhhh.....'];
  const heads={
    short:{
      d:[4,...crown,'...hhh.hhh.h...','...h.......h...'],
      r:[4,...crown,'...hhhhhh.hh...','...hhhhh.......','...hhh.........','...hhh.........','....hh.........'],
      u:[4,...nape]},
    messy:{
      d:[3,'....h..hh.h....','...hhhhhhhhh...','..hhhhhhhhhhh..','...hhhhhhhhh...','...hh.hh.hhh...','..hh.......h...','...h.......hh..','...h.......h...'],
      r:[3,'...h..hh.h.....','...hhhhhhhh....','..hhhhhhhhhh...','...hhhhhhhhh...','..hhhhhhh.h....','...hhhhh.......','..hhhh.........','...hhh.........','...hhh.........'],
      u:[3,'....h..hh.h....','...hhhhhhhhh...','..hhhhhhhhhhh..','...hhhhhhhhh...','...hhhhhhhhhh..','..hhhhhhhhhh...','...hhhhhhhhh...','...hhhhhhhhhh..','....hhhhhhh....','.....h.hhh.....']},
    bob:{
      d:[4,...crown,'...hhhhh.hhh...','...hh.....hh...','...h.......h...','...h.......h...','...hh.....hh...','...hh.....hh...'],
      r:[4,...crown,'...hhhhhhhhh...','...hhhhhh..h...','...hhhhh.......','...hhhhh.......','...hhhhh.......','...hhhh........'],
      u:[4,...nape.slice(0,7),'...hhhhhhhhh...','...hhhhhhhhh...','....hhhhhhh....']},
    tail:{
      r:[8,'.hh............','.hhh...........','.hhh...........','.hh............','..h............'],
      u:[9,'......bbb......','......hHj......','......hhj......','......hhj......','......hhj......','.......h.......']},
    long:{
      d:[4,...crown,'...hhhh.hhhh...','...hh.....hh...','...h.......h...','...h.......h...','...hh.....hh...','...hh.....hh...','...hh.....hh...','...hh.....hh...','....h.....h....'],
      r:[4,...crown,'...hhhhhhhhh...','...hhhhhh......','...hhhhh.......','...hhhhh.......','...hhhhh.......','...hhhhh.......','...hhhh........','...hhhh........','....hh.........'],
      u:[4,...nape.slice(0,7),'...hhhhhhhhh...','...hhhhhhhhh...','...hhhhhhhhh...','...hhhhhhhhh...','....hhhhhhh....']},
    curls:{
      d:[3,'.....hhhhh.....','...hhhhjhhhh...','..hhhhhjhhhhh..','..hhhh...hhhh..','..hhh.....hhh..','..hh.......hh..','..hh.......hh..','..hh.......hh..','..hhh.....hhh..','..hhh.....hhh..','..hhh.....hhh..','...hh.....hh...'],
      r:[3,'....hhhhhh.....','...hhhhhhhh....','..hhhhhhhhhh...','..hhhhhhhhhh...','..hhhhhhh......','..hhhhhh.......','..hhhhhh.......','..hhhhhh.......','..hhhhhh.......','..hhhhhh.......','..hhhhh........','...hhh.........'],
      u:[3,'.....hhhhh.....','...hhhhhhhhh...','..hhhhhhhhhhh..','..hhhhhhhhhhh..','..hhhhhhhhhhh..','..hhhhjhhhhhh..','..hhhhhhhhjhh..','..hhhhhhhhhhh..','..hhjhhhhhhhh..','..hhhhhhjhhhh..','..hhhhhhhhhhh..','...hhjhhhjhh...']},
    parted:{
      d:[4,'....hhhjhhh....','...hhhhjhhhh...','...hhhj.jhhh...','...hh.....hh...','...hh.....hh...','...h.......h...','...h.......h...','...hh.....hh...'],
      r:[4,...crown,'...hhhhhhh.....','...hhhhhh......','...hhhhh.......','...hhhhh.......','...hhhhh.......','....hhh........'],
      u:[4,...nape]},
    bun:{
      d:[2,'.....hhhhh.....','.....hhhhh.....','....hhhjhhh....','...hhhhjhhhh...','...hhhj.jhhh...','...hh.....hh...','...h.......h...'],
      r:[4,'....hhhhhhh....','..hhhhhhhhhh...','.hhhhhhhhhhh...','.hhhhhhhh......','.hhhhhhh.......','..hhhhh........','...hhh.........','....hh.........'],
      u:[2,'.....hhhhh.....','.....hhhhj.....','....hjjjjjh....',...nape.slice(1)]},
    tonsure:{
      d:[7,'...hhhhhhhhh...','...hh.h.h.hh...','...h.......h...'],
      r:[7,'...hhhhhhhhh...','...hhhhhhh.....','...hhhh........','...hhhh........','....hh.........'],
      u:[7,...nape.slice(3,8),'.....hhhhh.....']},
    fringe:{
      d:[6,'...hhhhhhhhh...','...hhhh.hhhh...','...hh.....hh...'],
      r:[6,'...hhhhhhhhh...','...hhhhhhhh....','...hhhhh.......'],
      u:[6,...nape.slice(2)]},
    receding:{
      d:[5,'...hh.....hh...','...hh......h...','..hhh.....hhh..','..hh.......hh..','...h.......h...'],
      r:[4,'....hhhhh......','...hhhhhh......','...hhhhh.......','..hhhhhh.......','..hhhhh........','...hhhh........','...hhh.........','...hhh.........'],
      u:[4,...nape]},
    wig:{
      d:[3,'.....hhhhh.....','...hhhhhhhhh...','...hhhhhhhhh...','...hhhhhhhhh...','...hh.....hh...','...h.......h...','..hhh.....hhh..','..jjj.....jjj..','..hhh.....hhh..'],
      r:[3,'.....hhhhh.....','...hhhhhhhhh...','...hhhhhhhhh...','...hhhhhhhhh...','...hhhhhh......','...hhhhh.......','...hhhhhh......','...hhjjjj......','...hhhhhh......','..bbh..........','..bb...........','..hh...........','..hh...........'],
      u:[3,'.....hhhhh.....',...nape.slice(1,6),'..hhhhhhhhhhh..','..jhhhhhhhhhj..','..hhhhhhhhhhh..','....hhbbbhh....','.....bbbbb.....','......hhj......','......hhj......','......hhj......']},
    beard:{
      d:[10,'....w.....w....','....wwwwwww....','....wwcccww....','....wwwwwww....','.....wwwww.....','......www......'],
      r:[9,'......w........','......ww.......','......wwwww....','.......wwcww...','.......wwwww...','........www....']},
    longbeard:{
      d:[10,'....w.....w....','....wwwwwww....','....wwcccww....','....wwwwwww....','....wwwwwww....','.....wwwww.....','.....wwwww.....','......www......','.......w.......'],
      r:[9,'......w........','......ww.......','......wwwww....','.......wwcww...','.......wwwww...','.......wwwww...','........wwww...','........www....','.........w.....']},
    hugebeard:{
      d:[9,'...w.......w...','...ww.....ww...','...wwcccccww...','..wwwwcccwwww..','..wwwwwwwwwww..','...wwwwwwwww...','....wwwwwww....','.....wwwww.....'],
      r:[8,'....ww.........','....www........','....wwww.......','....wwwwcccc...','.....wwwwccww..','.....wwwwwwww..','.....wwwwwww...','......wwwww....','.......www.....']},
    stubble:{d:[11,'....w.....w....','....wwwwwww....','.....wwwww.....'],r:[11,'......wwwww....','.......wwww....','.......www.....']},
    tache:{d:[11,'.....wwwww.....'],r:[11,'.........www...']},
    burns:{d:[9,'...h.......h...','...hh.....hh...','....h.....h....'],r:[9,'.....hh........','.....hhh.......','......hh.......']},
    glasses:{d:[9,'....kEkkkEk....','....kkk.kkk....'],r:[9,'......kkkEk....','........kkk....']},
    shades:{d:[9,'...kkkkkkkkk...','....kKk.kKk....'],r:[9,'....kkkkkkkk...','........kKkk...']},
    band:{d:[6,'...bbbbBbbbb...'],r:[6,'...bbbbbbbbb...'],u:[6,'...bbbbbbbbb...']},
    coif:{
      d:[3,'.....aaaaa.....','...aaaaaaaaa...','...aaaaaaaaa...','...aaahhhaaa...','...aahh.hhaa...','...aa.....aa...','...aa.....aa...','...aa.....aa...','...aa.....aa...','....aa...aa....','....aaaaaaa....','...aaaaaaaaa...'],
      r:[3,'.....aaaaa.....','...aaaaaaaa....','..aaaaaaaaaa...','..aaaaaaaahh...','..aaaaaaahh....','..aaaaaaa......','..aaaaaaa......','..aaaaaa.......','...aaaaa.......','...aaaaaa......','....aaaaaaa....','....aaaaaa.....'],
      u:[3,'.....aaaaa.....','...aaaaaaaaa...','...aaaaaaaaa...','...aaaaaaaaa...','...aaaaaaaaa...','...aaaaaaaaa...','...aaaaaaaaa...','...aaaaqaaaa...','...aaaaqaaaa...','...aaaaqaaaa...','...aaaaqaaaa...','....aaaaaaa....']},
    // Velo echado atrás, con la frente despejada.
    veil:{
      d:[3,'.....aaaaa.....','...aaaaaaaaa...','..aaahhhhhaaa..','..aahhh.hhhaa..','..aah.....haa..','..aa.......aa..','..aa.......aa..','..aa.......aa..','..aaa.....aaa..','..aaa.....aaa..','..aaa.....aaa..','..aaa.....aaa..','..aaa.....aaa..','...aa.....aa...'],
      r:[3,'.....aaaaa.....','...aaaaaaahh...','..aaaaaaahhh...','..aaaaaaahh....','..aaaaaahh.....','..aaaaaa.......','..aaaaaa.......','..aaaaaa.......','.aaaaaaa.......','.aaaaaa........','.aaaaaa........','.aaaaaa........','.aaaaa.........','..aaa..........'],
      u:[3,'.....aaaaa.....','...aaaaaaaaa...','..aaaaaaaaaaa..','..aaaaaaaaaaa..','..aaaaaaaaaaa..','..aaaaaaaaaaa..','..aaaaaaaaaaa..','..aaaaaqaaaaa..','..aaaaaqaaaaa..','..aaaaaqaaaaa..','..aaqaaqaaqaa..','..aaqaaqaaqaa..','..aaqaaqaaqaa..','...aaaaaaaaa...']},
    // Velo negro sobre toca blanca.
    nun:{
      d:[3,'.....aaaaa.....','...aaaaaaaaa...','..aaaaaaaaaaa..','..aabbbbbbbaa..','..aabb...bbaa..','..aab.....baa..','..aab.....baa..','..aab.....baa..','..aab.....baa..','..aabb...bbaa..','..aabbbbbbbaa..','..aabbbbbbbaa..','..aaabbbbbaaa..','...aa.....aa...'],
      r:[3,'.....aaaaa.....','...aaaaaaaa....','..aaaaaaaaaa...','..aaaaaaaabb...','..aaaaaaabb....','..aaaaaabb.....','..aaaaaabb.....','..aaaaaabb.....','.aaaaaaabbb....','.aaaaaaabbbb...','.aaaaaabbbb....','.aaaaaabbbb....','.aaaaaaabb.....','..aaaa.........'],
      u:[3,'.....aaaaa.....','...aaaaaaaaa...','..aaaaaaaaaaa..','..aaaaaaaaaaa..','..aaaaaaaaaaa..','..aaaaaaaaaaa..','..aaaaaaaaaaa..','..aaaaaaaaaaa..','..aaaaaqaaaaa..','..aaaaaqaaaaa..','..aaqaaqaaqaa..','..aaqaaqaaqaa..','..aaqaaqaaqaa..','...aaaaaaaaa...']},
    hood:{
      d:[2,'......aaa......','....aaaaaaa....','...aaaaaaaaa...','..aaaaaaaaaaa..','..aaaqqqqqaaa..','..aaq.....qaa..','..aa.......aa..','..aa.......aa..','..aa.......aa..','..aaa.....aaa..','..aaa.....aaa..','...aaa...aaa...','...aaaaaaaaa...'],
      r:[2,'....aaaaa......','...aaaaaaaa....','..aaaaaaaaaa...','..aaaaaaaaaa...','.aaaaaaaaqqa...','.aaaaaaaq......','.aaaaaaa.......','.aaaaaaa.......','..aaaaaa.......','..aaaaaaa......','..aaaaaaa......','...aaaaaaa.....','...aaaaaaaa....'],
      u:[2,'......aaa......','....aaaaaaa....','...aaaaaaaaa...','..aaaaaaaaaaa..','..aaaaaaaaaaa..','..aaaaaaaaaaa..','..aaaaaaaaaaa..','..aaaaaqaaaaa..','..aaaaaqaaaaa..','..aaaaaqaaaaa..','..aaaaaqaaaaa..','...aaaaaaaaa...','...aaaaaaaaa...']},
    turban:{
      d:[1,'.....aaaaa.....','...aaaAqaaaa...','..aaAqqaaAqaa..','..aqqaabbaaqq..','..aaaAqqqAaaa..','...qqqaaaqqq...','...h.......h...','...h.......h...'],
      r:[1,'.....aaaaa.....','...aaaAqaaaa...','..aaAqqaaaaaa..','..aqqaaAqqaaa..','..aaaAqqaaaqq..','...qqqaaaqqq...','..aahhh........','..aahh.........','..aa...........','..aq...........','..aa...........','..aa...........','...a...........'],
      u:[1,'.....aaaaa.....','...aaaAqaaaa...','..aaAqqaaAqaa..','..aqqaaAqqaaa..','..aaaqqaaaqqa..','...qqaaaaaqq...','...hhhaaqhhh...','...hhhaaqhhh...','...hhhaaqhhh...','....hhaaqhh....','.....haaqh.....','......aaq......','......aaq......']},
    beret:{
      d:[2,'.....aaaaaa....','...aaaaaaaaaa..','..aaaaaaaaaaaa.','..aaaaaaaaaaa..','...qqqqqqqqq...'],
      r:[2,'....aaaaaa.....','..aaaaaaaaa....','.aaaaaaaaaaa...','.aaaaaaaaaaa...','...qqqqqqqqq...'],
      u:[2,'....aaaaaa.....','..aaaaaaaaaa...','.aaaaaaaaaaaa..','..aaaaaaaaaaa..','...qqqqqqqqq...']},
    fedora:{
      d:[1,'.....aaqaa.....','....aaaqaaa....','....aaaaaaa....','....bbbbbbb....','.aaaaaaaaaaaaa.','..qqqqqqqqqqq..'],
      r:[1,'.....aaaaa.....','....aaaaaaa....','....aaaaaaa....','....bbbbbbb....','..aaaaaaaaaaaa.','...qqqqqqqqqqa.'],
      u:[1,'.....aaaaa.....','....aaaaaaa....','....aaaaaaa....','....bbbbbbb....','.aaaaaaaaaaaaa.','..qqqqqqqqqqq..']},
    // Chambergo de viaje: ala ancha y copa baja.
    broad:{
      d:[1,'.....aaaaa.....','....aaaaaaa....','....aaaaaaa....','.aaabbbbbbbaaa.','aaaaaaaaaaaaaaa','..qqqqqqqqqqq..'],
      r:[1,'.....aaaaa.....','....aaaaaaa....','....aaaaaaa....','.aaabbbbbbbaaa.','aaaaaaaaaaaaaaa','..qqqqqqqqqqq..'],
      u:[1,'.....aaaaa.....','....aaaaaaa....','....aaaaaaa....','.aaabbbbbbbaaa.','aaaaaaaaaaaaaaa','..qqqqqqqqqqq..']},
    mobcap:{
      d:[2,'.....aaaaa.....','....aaaaaaa....','...aaaaaaaaa...','...bbbbbbbbb...','..aqaaqaaqaaq..'],
      r:[2,'.....aaaaa.....','...aaaaaaaa....','..aaaaaaaaaa...','..abbbbbbbbb...','..aaqaaqaaqaa..'],
      u:[2,'.....aaaaa.....','....aaaaaaa....','...aaaaaaaaa...','...aaaaaaaaa...','...bbbbbbbbb...','..aqaaqaaqaaq..']},
    bandana:{
      d:[3,'....aaaaaaa....','...aaaaaaaaa...','...aaBaaBaaa...','...aaaaaaaaa...','...qqqqqqqqq...'],
      r:[3,'....aaaaaaa....','...aaaaaaaaa...','...aaBaaBaaa...','...aaaaaaaaa...','.aaqqqqqqqqq...','.aa............','..a............'],
      u:[3,'....aaaaaaa....','...aaaaaaaaa...','...aaBaaBaaa...','...aaaaaaaaa...','...aaaaaaaaa...','....aaaaaaa....','.....aaqaa.....','.....a...a.....']},
    helmet:{
      d:[3,'.....aaaaa.....','...aaaaAaaaa...','...aaaaAaaaa...','...aaaaaaaaa...','...qqqqqqqqq...','...qkkkkkkkq...','...qbbBBBbbq...','...akkkkkkka...','...aa.....aa...'],
      r:[3,'....aaaaaa.....','...aaaaaaaaa...','...aaaaaaaaa...','...aaaaaaaaa...','...aaaqqqqqq...','...aaaqkkkkk...','...aaaqbbbBB...','...aaaakkkkk...','...aaaaa.......'],
      u:[3,'.....aaaaa.....','...aaaaAaaaa...','...aaaaAaaaa...','...aaaaaaaaa...','...aaaaaaaaa...','...aaaaaaaaa...','...aqqqqqqqa...','...aaaaaaaaa...','....aaaaaaa....']}
  };

  // --- Vestuario ---
  // arms: brazos izquierdo y derecho vistos de frente (s suelto, c recogido, o sosteniendo un asta).
  // low: robe (hasta el tobillo), skirt (largo dado por hem) o pants; tunic: faldón sobre las calzas.
  // extra(k): enseres y detalles; k.view es d (frente), u (espalda) o r (perfil derecho).
  const roles={
    hero:{inks:['#108088','#e03828'],glint:'#108088',pin:{leather:'b',boot:'k',cream:'w',navy:'a',hairA:'k',gold:'w'},skin:C.fair,hair:C.hairA,acc:C.red,head:['bob','tail'],top:C.cream,low:'pants',legs:C.navy,shoe:C.leather,boots:4,tunic:29,belt:C.leather,cape:{c:C.teal,to:22},
      extra(k){ // pañuelo y morral
        if(k.view==='d'){
          k.strap(C.leather);k.P(C.red,[[15,-3,3],[16,-3,3],[17,-1,2]]);k.dot(C.red,0,1,18);k.dot(C.red,2,2,18);
          k.box(C.leather,[[24,2,6],[25,2,6],[26,2,6],[27,2,6],[28,3,5]]);k.dot(C.gold,0,4,26);
        }else if(k.view==='u'){
          k.P(C.red,[[15,-3,3],[16,-2,2]]);k.box(C.leather,[[24,-6,-3],[25,-6,-3],[26,-6,-3],[27,-6,-3]]);
        }else{
          k.P(C.red,[[15,-3,2],[16,-3,3],[17,-5,-3],[18,-6,-4]]);
          k.box(C.leather,[[24,-4,0],[25,-4,0],[26,-4,0],[27,-4,0],[28,-3,-1]]);k.dot(C.gold,0,-2,26);
        }
      }},
    teresa:{inks:['#c04820','#3058c8'],pin:{red:'a',linen:'w',hairB:'a',gold:'w',boot:'k'},child:1,skin:C.fair,hair:C.hairB,acc:C.gold,head:['long','band'],top:C.red,sleeve:C.linen,low:'skirt',hem:32,flare:5,legs:C.linen,skirt:C.blue,trim:C.gold,shoe:C.boot,waist:2,
      extra(k){if(k.view==='d'){k.dot(C.gold,0,0,18);k.dot(C.gold,1,0,20);for(const u of[-1,0,1])k.dot(C.linen,1,u,16)}}},
    elvira:{inks:['#c01838','#f0a820'],pin:{hairC:'b',boot:'k'},skin:C.fair,hair:C.hairC,hat:C.linen,head:['coif'],top:C.wine,low:'robe',trim:C.gold,belt:C.gold,cuff:C.gold,shoe:C.boot,waist:2,arms:'cc',
      extra(k){if(k.view==='d'){k.dot(C.gold,0,0,17);k.dot(C.gold,1,0,18);k.dot(C.gold,1,0,25);k.dot(C.gold,1,0,26)}}},
    llull:{inks:['#985020','#2868c8'],pin:{gold:'w',ochre:'a'},skin:C.rosy,hair:C.linen,beard:C.linen,hat:C.brown,head:['hood','longbeard'],top:C.brown,low:'robe',belt:C.gold,shoe:C.rosy,arms:'oc',
      extra(k){ // bordón y rueda combinatoria
        const x=k.view==='r'?6:k.view==='u'?7:-7;
        k.B(C.ochre,x,5,FLOOR);k.P(C.gold,[[3,x-1,x+1],[4,x-1,x+1]]);k.dot(C.rosy,0,x,21);k.dot(C.rosy,1,x,22);
        if(k.view==='d')k.wheel(3,23);if(k.view==='r')k.wheel(1,24);
      }},
    herbalist:{inks:['#208090','#d84020'],pin:{hairC:'b',green:'a',yellow:'w',umber:'k',boot:'k'},skin:C.fair,hair:C.hairC,hat:C.linen,head:['veil'],top:C.sage,low:'robe',trim:C.linen,shoe:C.boot,waist:2,belt:C.umber,arms:'cc',
      extra(k){
        if(k.view==='u')return;
        const x=k.view==='r'?4:0;
        k.box(C.green,[[17,x-1,x+1],[18,x-2,x+2],[19,x-3,x+3],[20,x-2,x+2],[21,x-1,x+1]]);
        [[C.red,-2,19],[C.yellow,0,17],[C.red,1,18],[C.yellow,2,19],[C.linen,-1,18],[C.red,0,20]].forEach(([c,u,v])=>k.dot(c,1,x+u,v));
        k.dot(C.fair,0,x-1,22);k.dot(C.fair,1,x,22);k.dot(C.fair,2,x+1,22);k.dot(C.green,2,x,23);k.dot(C.green,1,x-1,24);k.dot(C.green,2,x+1,24);
      }},
    ibn:{inks:['#188038','#f0b020'],flesh:'#d08850',pin:{hairD:'k',red:'b',cream:'w',boot:'k'},skin:C.tan,hair:C.hairD,beard:C.hairD,hat:C.linen,acc:C.red,head:['turban','beard'],top:C.green,low:'robe',trim:C.gold,cuff:C.gold,shoe:C.boot,arms:'sc',
      extra(k){ // bandas de tiraz, fajín y pliego
        k.P(C.red,[[24,-3,k.view==='r'?2:3]]);
        if(k.view==='r'){for(const u of[-2,-1,0,1])k.dot(C.gold,1,u,19);k.box(C.cream,[[21,4,6],[22,4,6],[23,4,6]])}
        else for(const s of[-1,1]){k.dot(C.gold,1,4*s,19);k.dot(C.gold,1,5*s,19);k.dot(C.red,1,4*s,20);k.dot(C.red,1,5*s,20)}
        if(k.view==='d'){k.L(C.gold,0,25,32,1);k.box(C.cream,[[20,1,3],[21,1,3],[22,1,3],[23,1,3]]);k.dot(C.cream,2,2,21);k.dot(C.cream,2,2,22);k.dot(C.tan,1,1,22)}
        k.S(C.gold,31);
      }},
    'nuño':{inks:['#d08020','#5078b0'],pin:{steel:'w',leather:'a',umber:'k',boot:'k',hairB:'k',gold:'w'},skin:C.rosy,hair:C.hairB,beard:C.hairB,hat:C.slate,head:['hood','stubble'],top:C.ochre,low:'pants',legs:C.slate,tunic:30,shoe:C.boot,boots:4,belt:C.umber,cape:{c:C.slate,to:19,close:1},arms:'so',
      extra(k){
        const x=k.view==='r'?6:k.view==='u'?-7:7;
        k.B(C.leather,x,12,29);k.P(C.leather,[[11,x-1,x+1]]);k.box(C.steel,[[29,x-1,x+1],[30,x-2,x+1],[31,x-2,x+1],[32,x-2,x+1],[33,x-1,x+1],[34,x,x]]);
        k.dot(C.rosy,0,x,21);k.dot(C.rosy,1,x,22);if(k.view==='d')k.dot(C.gold,0,0,24);
      }},
    tomas:{inks:['#404068','#d82828'],pin:{ink:'a',hairB:'k',gold:'w',boot:'k'},skin:C.rosy,hair:C.hairB,head:['tonsure'],top:C.linen,low:'robe',shoe:C.boot,arms:'cc',wide:1,cape:{c:C.ink,to:34},
      extra(k){
        k.P(C.linen,k.view==='r'?[[15,-2,2]]:[[15,-3,3]]);
        if(k.view==='u'){k.P(C.ink,[[16,-2,2],[17,-1,1]]);return}
        const x=k.view==='r'?5:0;
        if(!x){k.L(C.linen,-2,24,33,2);k.L(C.linen,2,24,33,2);k.dot(C.rosy,2,3,22)}
        k.box(C.red,[20,21,22,23].map(v=>[v,x-2,x+2]));k.dot(C.gold,0,x,20);k.dot(C.gold,0,x-1,21);k.dot(C.gold,0,x,21);k.dot(C.gold,1,x+1,21);k.dot(C.gold,1,x,22);k.dot(C.rosy,1,x-3,22);
      }},
    monja:{inks:['#884820','#383850'],pin:{ink:'b',brown:'a',umber:'k',gold:'w',boot:'k'},skin:C.fair,hair:C.hairB,hat:C.ink,acc:C.linen,head:['nun'],top:C.brown,low:'robe',shoe:C.boot,arms:'cc',cape:{c:C.linen,to:33},
      extra(k){if(k.view==='d'){k.L(C.brown,-2,25,33,2);k.L(C.brown,2,25,33,2);k.L(C.umber,0,25,27,2);k.dot(C.gold,1,0,28);k.dot(C.gold,1,0,29)}}},
    spinoza:{inks:['#404060','#7898b8'],flesh:'#e0a070',pin:{hairD:'k',black:'a',grey:'b',ink:'k'},skin:C.tan,hair:C.hairD,head:['curls'],top:C.black,low:'pants',legs:C.black,stock:C.grey,shoe:C.ink,coat:{c:C.black,to:29,shut:1},cuff:C.linen,
      extra(k){
        if(k.view==='u')return;
        k.P(C.linen,k.view==='r'?[[15,-1,3],[16,-1,3],[17,1,3]]:[[15,-3,3],[16,-4,4],[17,-3,-1],[17,1,3]]);
        if(k.view==='d')for(const v of[19,21,23])k.dot(C.grey,1,0,v);
      }},
    kant:{inks:['#885028','#e8b030'],pin:{umber:'a',ink:'k',boot:'a',gold:'b'},skin:C.pale,hair:C.white,acc:C.ink,head:['wig'],top:C.gold,low:'pants',legs:C.umber,stock:C.linen,shoe:C.ink,coat:{c:C.umber,to:30},cuff:C.linen,arms:'so',
      extra(k){
        if(k.view==='d'){k.P(C.linen,[[15,-1,1],[16,-1,1],[17,-1,1],[18,0,0]]);k.dot(C.umber,2,0,20);k.dot(C.umber,2,0,22)}
        const x=k.view==='r'?6:k.view==='u'?-7:7;k.B(C.boot,x,22,FLOOR);k.P(C.gold,[[20,x,x],[21,x,x]]);k.dot(C.pale,1,x,22);
      }},
    hegel:{inks:['#985828','#404060'],pin:{hairG:'w',ink:'b',brown:'a',umber:'b',boot:'k'},skin:C.pale,hair:C.hairG,hat:C.ink,head:['short','burns','beret'],top:C.linen,low:'pants',legs:C.ink,shoe:C.boot,coat:{c:C.brown,to:34},
      extra(k){ // cuello de piel
        const f=C.umber;
        if(k.view==='d'){for(const s of[-1,1])k.box(f,[[16,2,5],[17,2,5],[18,2,4],[19,2,3],[20,2,3],[21,2,3]].map(([v,a,b])=>s<0?[v,-b,-a]:[v,a,b]));k.P(C.ink,[[15,-1,1],[16,0,0]])}
        else k.box(f,k.view==='u'?[[15,-3,3],[16,-5,5],[17,-5,5],[18,-3,3]]:[[15,-3,1],[16,-3,3],[17,-3,3],[18,1,3],[19,2,3],[20,2,3]]);
      }},
    marx:{inks:['#404058','#a0a0b8'],flesh:'#e0a070',pin:{hairG:'b',grey:'b',hairD:'k',gold:'b',ink:'a'},skin:C.tan,hair:C.hairG,beard:C.linen,beardDark:C.hairD,head:['curls','hugebeard'],top:C.linen,low:'pants',legs:C.grey,shoe:C.ink,wide:1,coat:{c:C.ink,to:31},
      extra(k){if(k.view==='d'){k.dot(C.gold,0,1,24);k.dot(C.gold,1,0,25)}}},
    faraday:{inks:['#2848a0','#e08030'],pin:{ink:'k',grey:'w',gold:'w',copper:'b',linen:'w'},skin:C.rosy,hair:C.white,head:['parted','burns'],top:C.gold,low:'pants',legs:C.grey,shoe:C.ink,coat:{c:C.navy,to:30,tails:1},arms:'cc',
      extra(k){ // pajarita y anillo de inducción
        if(k.view==='d'){k.P(C.linen,[[15,-2,2],[16,-1,1],[17,0,0]]);k.P(C.ink,[[16,-2,2]])}
        if(k.view!=='u')k.ring(C.copper,k.view==='r'?5:0,20);
      }},
    marta:{inks:['#e03028','#985828'],flesh:'#e0a070',pin:{hairD:'k',slate:'b',boot:'k',grey:'w',leather:'b',ochre:'b',gold:'w'},skin:C.tan,hair:C.hairD,hat:C.red,acc:C.linen,head:['fringe','bandana'],top:C.linen,low:'pants',legs:C.slate,shoe:C.boot,boots:5,gloves:C.leather,arms:'so',
      extra(k){ // mandil de cuero y pala de carbón
        if(k.view==='d'){
          k.box(C.leather,[[18,-2,2],[19,-2,2],[20,-2,2],[21,-3,3],[22,-3,3],[23,-3,3],[24,-3,3],[25,-3,3],[26,-4,4],[27,-4,4],[28,-4,4],[29,-3,3]]);
          k.dot(C.leather,1,-2,17);k.dot(C.leather,2,2,17);k.P(C.boot,[[23,-3,3]]);k.dot(C.gold,0,0,23);k.dot(C.ink,0,-3,11);
        }else if(k.view==='u'){k.L(C.leather,-2,16,22,1);k.L(C.leather,2,16,22,2);k.P(C.boot,[[23,-3,3]])}
        else k.box(C.leather,[[18,1,2],[19,1,2],[20,1,2],[26,0,3],[27,0,3],[28,0,3]]);
        const x=k.view==='r'?6:k.view==='u'?-7:7;
        k.B(C.ochre,x,15,30);k.P(C.ochre,[[14,x-1,x+1]]);k.box(C.grey,[30,31,32,33].map(v=>[v,x-2,x+1]));k.dot(C.leather,0,x,21);k.dot(C.leather,1,x,22);
      }},
    goethe:{inks:['#8a5a28','#5070a8'],pin:{red:'a',cream:'w',ochre:'b',hairB:'k',grey:'b',slate:'k',ink:'k',gold:'w'},skin:C.rosy,hair:C.hairB,hat:C.grey,acc:C.slate,head:['bob','broad'],top:C.red,low:'pants',legs:C.ochre,stock:C.linen,shoe:C.ink,cape:{c:C.cream,to:32},
      extra(k){if(k.view==='d'){k.P(C.linen,[[15,-2,2],[16,-1,1],[17,-1,0]]);k.dot(C.gold,1,0,20);k.dot(C.gold,1,0,22)}}},
    criada:{inks:['#304890','#b05820'],pin:{ink:'a',black:'a',hairA:'b',boot:'k'},skin:C.fair,hair:C.hairA,hat:C.linen,acc:C.ink,head:['fringe','mobcap'],top:C.black,low:'robe',flare:5,hem:32,shoe:C.boot,waist:2,cuff:C.linen,arms:'cc',
      extra(k){
        if(k.view==='d'){
          k.P(C.linen,[[15,-2,2],[17,-2,-2],[17,2,2],[18,-1,1],[19,-1,1],[20,-1,1]]);k.box(C.linen,[[24,-2,2],[25,-3,3],[26,-3,3],[27,-3,3],[28,-3,3],[29,-3,3],[30,-2,2]]);
        }else if(k.view==='u'){k.P(C.linen,[[22,-2,2],[23,-3,-1],[23,1,3],[24,-3,-2],[24,1,2],[25,-3,-3],[25,2,2],[26,-3,-3],[26,2,2]]);k.dot(C.linen,2,0,23)}
        else{k.P(C.linen,[[15,-1,2],[23,-3,2],[24,-5,-3],[25,-5,-4]]);k.box(C.linen,[[24,1,3],[25,1,3],[26,1,3],[27,1,3],[28,1,3],[29,1,3]])}
      }},
    freud:{inks:['#607090','#c04020'],pin:{ink:'k',umber:'b',gold:'w',red:'b',wine:'b'},skin:C.fair,hair:C.white,beard:C.white,head:['receding','beard','glasses'],top:C.slate,low:'pants',legs:C.slate,shoe:C.ink,coat:{c:C.slate,to:27},arms:'cs',
      extra(k){
        if(k.view==='d'){k.P(C.linen,[[16,-1,1],[17,0,0]]);k.dot(C.wine,1,0,17);k.dot(C.wine,1,0,18);k.dot(C.gold,0,1,24);k.cigar(-1,20,-3)}
        if(k.view==='r')k.cigar(5,20,7);
      }},
    spielrein:{inks:['#8038a0','#20a090'],pin:{ink:'k',hairD:'k',boot:'k',gold:'b'},skin:C.fair,hair:C.hairD,head:['bun'],top:C.linen,low:'robe',skirt:C.plum,shoe:C.boot,waist:2,belt:C.ink,arms:'sc',
      extra(k){
        if(k.view==='d'){k.P(C.linen,[[15,-1,1]]);k.dot(C.plum,1,0,16);k.dot(C.gold,0,0,17)}
        if(k.view!=='u'){const x=k.view==='r'?4:1;k.box(C.teal,[19,20,21,22,23].map(v=>[v,x-1,x+2]));k.dot(C.linen,1,x,20);k.dot(C.linen,1,x+1,20);k.dot(C.fair,1,x-1,22)}
      }},
    jung:{inks:['#c08030','#288048'],pin:{hairG:'w',umber:'b',boot:'k'},skin:C.rosy,hair:C.hairG,beard:C.hairG,head:['short','tache','glasses'],top:C.linen,low:'pants',legs:C.umber,shoe:C.boot,wide:1,coat:{c:C.ochre,to:27},
      extra(k){ // corbata y pipa
        if(k.view==='d'){k.P(C.linen,[[15,-2,2]]);k.L(C.green,0,16,21,1);k.dot(C.linen,0,3,19)}
        const p=k.view==='r'?[[5,12],[6,12],[6,11]]:k.view==='d'?[[2,12],[3,13],[4,13],[4,12]]:[];p.forEach(([u,v])=>k.dot(C.boot,1,u,v));
      }},
    deleuze:{inks:['#e0b060','#d03030'],pin:{cream:'a',hairG:'k',umber:'a',ink:'k',navy:'k',boot:'k'},skin:C.pale,hair:C.hairG,hat:C.umber,acc:C.ink,head:['bob','fedora'],top:C.ink,low:'pants',legs:C.navy,shoe:C.boot,coat:{c:C.cream,to:33},
      extra(k){
        if(k.view==='d'){k.P(C.red,[[15,-3,3],[16,-2,2]]);k.L(C.red,1,17,22,1);k.L(C.red,2,17,21,2)}
        else k.P(C.red,k.view==='r'?[[15,-2,3],[16,-2,3],[17,2,3],[18,2,3],[19,2,3]]:[[15,-3,3]]);
      }},
    guattari:{inks:['#b05020','#3868c0'],flesh:'#e0a070',pin:{hairD:'k',umber:'a',wine:'w',blue:'b',boot:'k'},skin:C.tan,hair:C.hairD,head:['messy','glasses'],top:C.wine,low:'pants',legs:C.blue,shoe:C.boot,coat:{c:C.umber,to:25},
      extra(k){k.P(C.wine,k.view==='r'?[[15,-1,2]]:[[15,-2,2]])}},
    land:{inks:['#484068','#20d8d8'],flesh:'#f0d0c0',pin:{hairD:'k',black:'a',ink:'k',cyan:'b'},skin:C.pale,hair:C.hairD,head:['messy','shades'],top:C.ink,low:'pants',legs:C.ink,shoe:C.ink,coat:{c:C.black,to:34,hemw:6},
      extra(k){ // cuello alzado y ribete encendido
        if(k.view==='d'){
          for(const s of[-1,1])k.box(C.black,[[13,4,5],[14,3,5],[15,3,5],[16,2,4],[17,2,3]].map(([v,a,b])=>s<0?[v,-b,-a]:[v,a,b]));
          k.L(C.cyan,-2,22,33,2);k.dot(C.cyan,1,-2,20);k.dot(C.cyan,1,0,18);
        }else if(k.view==='u'){k.box(C.black,[[13,-4,4],[14,-5,5],[15,-5,5],[16,-4,4]]);k.L(C.cyan,0,24,33,2)}
        else{k.box(C.black,[[13,-5,-2],[14,-5,-1],[15,-4,0],[16,-3,1]]);k.L(C.cyan,3,26,33,2)}
      }},
    repartidora:{inks:['#f8c810','#20c8e0'],flesh:'#e0a070',pin:{ink:'k',pink:'b',grey:'k',cyan:'b'},skin:C.tan,hair:C.pink,hat:C.yellow,head:['fringe','hood'],top:C.yellow,low:'pants',tunic:29,flare:5,legs:C.ink,shoe:C.white,cuff:C.grey,pack:1,
      extra(k){
        const cols=(a,b)=>[15,16,17,18,19,20,21,22,23,24,25].map(v=>[v,v===25||v===15?a+1:a,v===25||v===15?b-1:b]);
        if(k.view==='d'){k.L(C.yellow,0,17,28,2);for(const u of[-3,-2,2,3])k.dot(C.cyan,1,u,24);k.L(C.ink,-3,16,20,1);k.L(C.ink,3,16,20,1)}
        else{
          const [a,b]=k.view==='u'?[-5,5]:[-9,-3];
          k.box(C.ink,cols(a,b));k.P(C.cyan,[[17,a+2,b-2],[23,a+2,b-2]]);k.L(C.cyan,a+2,18,22,1);k.L(C.cyan,b-2,18,22,2);
          if(k.view==='u')for(const u of[-1,0,1])for(const v of[19,20,21])if(!u||v===20)k.dot(C.cyan,0,u,v);
        }
      }},
    vigilante:{inks:['#3050a0','#f03030'],pin:{ink:'k',slate:'w',steel:'w',navy:'a',gold:'w'},skin:C.rosy,hair:C.hairD,hat:C.navy,acc:C.red,head:['helmet'],top:C.navy,low:'pants',legs:C.navy,shoe:C.ink,boots:4,gloves:C.ink,belt:C.ink,wide:1,
      extra(k){ // hombreras, peto y porra
        if(k.view==='r')k.box(C.slate,[[16,-2,1],[17,-2,1],[18,-2,1]]);
        else{k.box(C.slate,[[17,-2,2],[18,-2,2],[19,-2,2],[20,-1,1]]);for(const s of[-5,5])k.box(C.slate,[16,17,18].map(v=>[v,s-1,s+1]))}
        if(k.view==='d'){k.dot(C.red,0,1,18);k.dot(C.gold,0,0,24)}
        const x=k.view==='r'?-3:k.view==='u'?-6:6;k.L(C.steel,x,27,29,2);k.L(C.red,x,30,33,0);
      }}
  };

  // Variantes: misma construcción, otra ropa y otra cabeza.
  Object.assign(roles,{
    hildegarda:{...roles.monja,inks:['#404860','#c8a040'],extra(k){if(k.view==='d')for(const [u,v] of [[0,20],[0,21],[-1,21],[1,21],[0,22],[0,23]])k.dot(C.gold,1,u,v)}},
    simon:{...roles['nuño'],inks:['#885028','#a83828'],head:['messy','stubble'],top:C.wine,cape:undefined,belt:C.leather,extra(k){const x=k.view==='r'?5:k.view==='u'?-6:6;k.L(C.leather,x,22,27,2);k.box(C.steel,[[20,x-2,x+2],[21,x-2,x+2]])}},
    maria:{...roles.herbalist,inks:['#903048','#e0a838'],extra(){}},
    hipatia:{...roles.herbalist,inks:['#4868a8','#d8b050'],head:['bun'],hair:C.hairB,extra(){}},
    paracelso:{...roles.tomas,inks:['#803028','#c8a040'],head:['curls','broad'],hat:C.wine,cape:{c:C.wine,to:32},extra(){}},
    boecio:{...roles.tomas,inks:['#486878','#a83048'],head:['short','beard'],beard:C.hairG,hair:C.hairG,cape:{c:C.wine,to:30},extra(){}}
  });

  // --- Montaje de un fotograma ---
  function compose(role,dir,step){
    const o=roles[role],flip=dir==='left',view=dir==='down'?'d':dir==='up'?'u':'r',side=view==='r';
    const cell=Array(FW*FH).fill(null),bob=step?1:0,up=bob+(o.child?4:0);
    const X=u=>CX+(flip?-u:u),inside=(x,y)=>x>=0&&y>=0&&x<FW&&y<FH;
    const at=(x,y)=>inside(x,y)?cell[y*FW+x]:null,set=(x,y,m,t)=>{if(inside(x,y))cell[y*FW+x]=[m,t]};
    // Tramos [fila, desde, hasta]. edge repasa lo que ya hubiera alrededor: separa piezas sin dejar huecos (2: solo debajo; 3: detrás y debajo).
    function layer(m,spans,{edge=0}={}){
      const mine=new Set(),todo=[];
      for(const [v,a,b] of spans){
        const p=Math.min(X(a),X(b)),q=Math.max(X(a),X(b));
        for(let x=p;x<=q;x++){
          mine.add(v*FW+x);todo.push([x,v,m,1]);
        }
      }
      if(edge)for(const [x,y] of todo)for(const [dx,dy] of edge===2?[[0,1]]:edge===3?[[flip?1:-1,0],[0,1]]:[[1,0],[-1,0],[0,1]]){
        const c=at(x+dx,y+dy);if(c&&!mine.has((y+dy)*FW+x+dx))set(x+dx,y+dy,c[0],3);
      }
      todo.forEach(p=>set(...p));
    }
    const rows=(a,b,f)=>{const r=[];for(let v=a;v<=b;v++)r.push([v,...f(v)]);return r};
    const lift=s=>s.map(([v,a,b])=>[v+up,a,b]);
    const sh=16+up,hip=(o.child?28:26)+bob,wide=o.wide?1:0,waist=o.waist||3,sleeve=o.sleeve||(o.coat?o.coat.c:o.top);

    // Piernas
    function leg(a,b,top,end,far,lean=0){
      const boots=o.boots||2;
      for(let v=top;v<=end;v++){
        const d=Math.round(lean*(v-top)/(end-top)),shoe=v>end-boots;
        layer(shoe?o.shoe:o.stock&&v>end-boots-5?o.stock:o.legs||o.skirt||o.top,[[v,a+d,b+d+(side&&v===end?1:0)]],{edge:side&&!far?1:0});
      }
    }
    if(!side)for(const s of[-1,1]){const raised=step&&(step===1)===(s===1);leg(s<0?-3:1,s<0?-1:3,hip-1,raised?FLOOR-2:FLOOR,raised)}
    else if(!step)leg(-2,1,hip-1,FLOOR,0);
    else{const near=step===1?3:-3;leg(-2,0,hip-1,near<0?FLOOR:FLOOR-1,1,-near);leg(-1,1,hip-1,near>0?FLOOR:FLOOR-1,0,near)}

    // Falda, hábito o faldón
    let hemAt=()=>[0,0];
    if(o.low!=='pants'||o.tunic){
      const long=o.low!=='pants',m=o.skirt||o.top,end=o.low==='robe'?o.hem||34:o.low==='skirt'?o.hem:o.tunic+bob,top=hip-4,flare=o.flare||(o.low==='robe'?5:4);
      hemAt=v=>{
        const t=Math.min(1,(v-top)/(long?(end-top)*.75:5)),w=Math.round(waist+(flare-waist)*t),g=step&&v>end-5?1:0;
        return side?[-Math.max(3,w-1)-g,Math.max(2,w-2)+g]:[-w,w];
      };
      layer(m,rows(top,end,hemAt),{edge:2});
      if(long)for(const u of side?[-1,2]:[-2,2])for(let v=hip+3;v<=end;v++){const x=X(u+(v>end-4?Math.sign(u):0)),c=at(x,v);if(c)set(x,v,m,3)}
      if(o.trim)layer(o.trim,[[end,...hemAt(end)]]);
    }

    // Torso y cinto
    layer(o.top,rows(sh-1,hip-1,side?v=>v===sh-1?[-1,1]:v===sh?[-2,1]:[-3,v<sh+6?2:waist<3?1:2]
      :v=>v===sh-1?[-1,1]:v===sh?[-4,4]:v>sh+4&&v<sh+8?[-waist,waist]:[-3,3]));
    if(o.belt)layer(o.belt,[[sh+8,...(side?[-3,2]:[-3,3])]]);

    // Abrigo
    if(o.coat){
      const {c,to,shut,tails,hemw=5}=o.coat,end=Math.min(34,to+bob);
      const w=v=>v===sh?4:v<hip-2?3:Math.min(hemw,3+Math.round((v-hip+3)/3));
      if(side)layer(c,rows(sh,end,v=>v===sh?[-2,1]:v<hip-2?[-3,shut?2:1]:[-w(v)-(step&&v>hip+3?1:0),tails&&v>hip?-1:shut?2:Math.min(3,w(v)-1)]),{edge:1});
      else if(view==='u'||shut){layer(c,rows(sh,end,v=>[-w(v),w(v)]),{edge:2});for(let v=view==='u'?hip:sh+2;v<=end;v++)set(CX,v,c,3)}
      else for(const s of[-1,1])layer(c,rows(sh,end,v=>{const inn=v<sh+3?1:v<hip?2:tails?4:2,out=Math.max(w(v),inn);return s<0?[-out,-inn]:[inn,out]}),{edge:1});
    }
    if(o.pack&&view==='d')for(const s of[-1,1])layer(C.ink,rows(sh-2,sh+5,()=>s<0?[-6,-5]:[5,6]));

    // Brazos
    const hand=o.gloves||o.skin,arms=o.arms||'ss';
    function arm(spans,h){layer(sleeve,spans,{edge:side?3:1});if(o.cuff)layer(o.cuff,spans.slice(-1));if(h)layer(hand,h)}
    if(side){
      if(arms==='ss'){
        const sw=step===1?-3:step===2?3:0,d=v=>Math.round(sw*(v-sh-1)/8),e=d(sh+9);
        arm(rows(sh+1,sh+8,v=>[-1+d(v),1+d(v)]),[[sh+9,e+(sw<0?-1:0),e+(sw<0?0:1)],[sh+10,e+(sw<0?-1:0),e+(sw<0?0:1)]]);
      }else{const g=arms.includes('o')?5:4;arm([[sh+1,-1,1],[sh+2,-1,1],[sh+3,-1,1],[sh+4,-1,1],[sh+5,-1,3],[sh+6,0,3]],[[sh+5,4,g],[sh+6,4,g]])}
    }else [-1,1].forEach((s,i)=>{
      const mode=arms[view==='u'?1-i:i],fwd=step&&(step===1)===(s===-1)?1:0,R=(v,a,b)=>s<0?[v,-b,-a]:[v,a,b],e=sh+8-fwd;
      if(mode==='s')arm(rows(sh+1,e,v=>R(v,4,v===sh+1?5:5+wide).slice(1)),[R(e+1,4+wide,5+wide),R(e+2,4+wide,5+wide)]);
      else if(mode==='o')arm([R(sh+1,4,5),R(sh+2,4,5),R(sh+3,4,6),R(sh+4,5,6),R(sh+5,5,6)],[R(sh+5,7,7),R(sh+6,6,7)]);
      else if(view==='u')arm([R(sh+1,4,5),R(sh+2,4,5+wide),R(sh+3,4,5+wide),R(sh+4,4,5+wide),R(sh+5,4,5+wide),R(sh+6,4,5)]);
      else arm([R(sh+1,4,5),R(sh+2,4,5+wide),R(sh+3,4,5+wide),R(sh+4,4,5+wide),R(sh+5,3,5+wide),R(sh+6,2,5)],[R(sh+6,0,1)]);
    });

    // Capa
    if(o.cape){
      const {c,to,close}=o.cape,long=to>30,end=long?to:to+up;
      const w=v=>v===sh?4:v===sh+1?5:long?Math.min(6,5+Math.floor((v-sh)/7)):close?5:6;
      if(side)layer(c,rows(sh,end,v=>v===sh?[-3,2]:[-(long?Math.min(5,3+Math.floor((v-sh)/5)):4)-(step&&v>end-5?1:0),long?v<sh+4?1:v<sh+9?-1:0:close?3:2]),{edge:1});
      else if(view==='u'||close){
        layer(c,rows(sh,end,v=>[-w(v),w(v)]),{edge:2});
        if(view==='u'&&!close)for(const u of long?[-3,0,3]:[-2,2])for(let v=sh+(long?8:3);v<=end;v++)set(CX+u,v,c,3);
      }else for(const s of[-1,1])layer(c,rows(sh,end,v=>{const inn=long?v<sh+2?2:v<sh+4?3:v<sh+9?4:3:v<sh+2?1:v<sh+4?2:3;return s<0?[-w(v),-inn]:[inn,w(v)]}),{edge:1});
    }

    // Cabeza, con la línea del mentón sobre el cuello
    const hv=2+up;
    for(let u=side?-1:-2;u<=(side?3:2);u++)set(X(u),14+hv,o.skin,3);
    for(const [r,a,b] of side?face.side:face.front)for(let u=a;u<=b;u++)set(X(u),r+hv,o.skin,1);
    if(view!=='u')for(const u of side?[2]:[-2,2]){set(X(u),9+hv,C.line,3);set(X(u),10+hv,C.line,3)}
    const mats={h:o.hair,j:o.hair,a:o.hat,q:o.hat,b:o.acc,w:o.beard||o.hair,c:o.beardDark||o.beard||o.hair,k:C.line,e:WHITE};
    for(const name of o.head){
      const t=heads[name][view];if(!t)continue;
      const painted=[],own=new Set();
      t.slice(1).forEach((line,i)=>[...line].forEach((ch,j)=>{
        const m=ch==='K'?C.cyan:mats[ch.toLowerCase()];if(!m)return;
        const r=t[0]+i,x=X(j-7),y=r+hv;
        const tone='kjqc'.includes(ch)?3:1;
        painted.push([x,y,m,tone]);own.add(y*FW+x);
      }));
      // línea bajo el pelo o tocado que cae sobre la ropa
      for(const [x,y] of painted){const c=at(x,y+1);if(c&&y>hv+12&&!own.has((y+1)*FW+x))set(x,y+1,c[0],3)}
      painted.forEach(p=>set(...p));
    }

    // Brillo plano sobre las melenas negras
    if(o.pin&&Object.keys(o.pin).some(n=>o.pin[n]==='k'&&C[n]===o.hair))for(const [dx,r] of[[-2,5],[-1,5],[-3,6],[-2,6]]){
      const c=at(CX+dx,r+hv);if(c&&c[0]===o.hair)set(CX+dx,r+hv,o.glint||o.inks[1],1);
    }

    // Enseres
    if(o.extra)o.extra({
      view,P:(m,s)=>layer(m,lift(s)),box:(m,s)=>layer(m,lift(s),{edge:1}),dot:(m,t,u,v)=>set(X(u),v+up,m,t===3?3:1),
      L:(m,u,a,b,t)=>{for(let v=a+up;v<=(b>30?b:b+up);v++)set(X(u),v,m,1)},
      B:(m,u,a,b)=>{for(let v=a+up;v<=b+(b<FLOOR?up:0);v++)set(X(u),v,m,1)},
      S:(m,v)=>layer(m,[[v,...hemAt(v)]]),
      strap:m=>{for(let i=0;i<7;i++)set(X(-3+i),17+up+i,m,1)},
      wheel:(u,v)=>{
        layer(C.blue,lift([[v-2,u-1,u+1],[v-1,u-2,u+2],[v,u-2,u+2],[v+1,u-2,u+2],[v+2,u-1,u+1]]),{edge:1});
        for(const [a,b] of[[0,-1],[-1,0],[1,0],[0,1]])set(X(u+a),v+b+up,C.gold,a+b<0?0:1);set(X(u),v+up,C.linen,0);
      },
      ring:(m,u,v)=>{
        layer(m,lift([[v-1,u-1,u+1],[v,u-2,u+2],[v+1,u-2,u+2],[v+2,u-1,u+1]]),{edge:1});
        set(X(u),v+up,m,3);set(X(u),v+1+up,m,3);
      },
      cigar:(a,v,b)=>{const d=Math.sign(b-a);for(let u=a;u!==b;u+=d)set(X(u),v+up,C.umber,1);set(X(b),v+up,C.red,0)}
    });

    // Contorno
    const out=cell.slice();
    for(let y=0;y<FH;y++)for(let x=0;x<FW;x++)if(!at(x,y)){
      const c=at(x,y+1)||at(x+1,y)||at(x-1,y)||at(x,y-1);if(c)out[y*FW+x]=[c[0],3];
    }
    return out;
  }

  // Emblemas de 22×22: viñeta con orla de oro; la figura ocupa los 18×18 interiores.
  const emblemInk={k:'#17131a',w:'#fff5dc',W:'#cdbd9d',g:'#e6b344',G:'#8c5b20',r:'#b63a30',b:'#3f7296',l:'#7d9a4c',o:'#fff0b0',n:'#e3c274'};
  const emblems=[
    {field:'#c0943d',speck:'#d9b159',rows:[
      '......kkkkkk......',
      '.......kwnk.......',
      '.......kwnk.......',
      '.......kwnk.......',
      '.....kkkwnkkk.....',
      '...kknnnnnnnnkk...',
      '..knwnnnnkkknnnk..',
      '..kwnnnnkkokkknk..',
      '.kwnnnnnkkknnknnk.',
      '.kwknnnkkkknnnnnk.',
      '.knkkkkkkkkknnnnk.',
      '.knnkkkkkkkknnnnk.',
      '.knnnkkkkkkknnnnk.',
      '.knkkkkkkkknnnnGk.',
      '..kkknnkkknnnnGk..',
      '..knnnnknknnnnGk..',
      '...kkGGGGGGGGkk...',
      '.....kkkkkkkk.....'
    ]},
    {field:'#2f5b79',speck:'#4d7f9b',rows:[
      '......w..w.w..w...',
      '......w.ww.w.ww...',
      '.......www.www....',
      '.........w.w......',
      '........wwwww.....',
      '.........wwkwww...',
      '.........wwwwwwk..',
      '.........wwW......',
      '.w......wwwW......',
      '.wwwwwwwwwwW......',
      '..wwwwwwwwwww.....',
      '..wwwwwwwwwwwwww..',
      '..wwwwwWWwwwW..ww.',
      '..wwWW...wwW...k..',
      '.wwW.....wwW......',
      '..ww..g...w...l...',
      '..ww.lgl..w..lgl..',
      '..kk..l...k...l...'
    ]},
    {field:'#c48a35',speck:'#dba950',rows:[
      '.kkk..............',
      'kk.kk......k..k...',
      'k...k......kk.kk..',
      '....k......kkkkk..',
      '...kk.....kkkokkkk',
      '..kk......kkkkkkkk',
      '..k......kkkkkwkw.',
      '..kk.kkkkkkkkkrr..',
      '...kkkkkkkkkkkkkk.',
      '...kkkkkkkkkkkk...',
      '...kkkkkkkkkkkkk..',
      '...kkkkkkkkkkk.kkk',
      '..kkkkk...kkkk..kk',
      '..kkk......kkk..w.',
      '.kkk...r...kk.....',
      '..kk..brb..kk..b..',
      '..kkk..b...kkk.bb.',
      '..w.w..b...w.w.b..'
    ]}
  ];

  const cache=new Map();
  function raster(width,height,paint){
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    const c=canvas.getContext('2d');
    paint((x,y,color)=>{c.fillStyle=color;c.fillRect(x,y,1,1)});
    return canvas;
  }
  function stamp(rows,colors,pixel){
    rows.forEach((row,y)=>{for(let x=0;x<row.length;x++){const color=colors[row[x]];if(color)pixel(x,y,color)}});
  }
  const has=role=>Object.hasOwn(roles,role);
  function figure(role,dir,step){
    const key=role+'|'+dir+'|'+step;
    if(!cache.has(key))cache.set(key,raster(FW,FH,pixel=>{
      const grid=compose(role,dir,step);
      const cell=(x,y)=>x>=0&&x<FW&&y>=0&&y<FH?grid[y*FW+x]:null;
      for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){
        const c=grid[y*FW+x];if(!c)continue;
        if(c[1]===3){pixel(x,y,LINE);continue}
        if(c[1]===0){pixel(x,y,shade(c[0],0));continue}
        const up=cell(x,y-1),lf=cell(x-1,y),dn=cell(x,y+1),rt=cell(x+1,y);
        const lit=(!up||up[1]===3)&&(!lf||lf[1]===3||lf[0]!==c[0]);
        const shd=(!dn||dn[1]===3)||(rt&&rt[1]===3);
        pixel(x,y,shade(c[0],lit?0:shd?2:1));
      }
    }));
    return cache.get(key);
  }
  // (x,y): punto de apoyo entre los pies. phase 0: quieto; entre 0 y 1: zancada, paso, zancada, paso.
  function draw(ctx,role,x,y,dir='down',phase=0){
    if(!has(role))return;
    if(dir!=='up'&&dir!=='left'&&dir!=='right')dir='down';
    x=Math.round(x);y=Math.round(y);
    const p=phase-Math.floor(phase),step=p?[1,0,2,0][Math.floor(p*4)]:0;
    ctx.save();ctx.imageSmoothingEnabled=false;
    // Sombra suave de contacto bajo los pies, estilo NDS / Pokémon Añil.
    ctx.fillStyle='rgba(12,18,38,0.34)';
    ctx.beginPath();ctx.ellipse(x,y,7.5,2.6,0,0,Math.PI*2);ctx.fill();
    ctx.drawImage(figure(role,dir,step),x-CX,y-FH+1);
    ctx.restore();
  }
  function bust(ctx,role,w,h){
    if(!has(role))return false;
    const im=figure(role,'down',0);
    ctx.save();ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,w,h);
    // Encuadra cabeza y hombros a escala entera nítida.
    const sc=Math.floor(w/22)||3,dw=FW*sc,dh=FH*sc;
    ctx.drawImage(im,Math.round((w-dw)/2),Math.round(-3*sc),dw,dh);
    ctx.restore();return true;
  }
  function emblem(type){
    if(!cache.has(type))cache.set(type,raster(22,22,pixel=>{
      const {field,speck,rows}=emblems[type];
      for(let y=0;y<22;y++)for(let x=0;x<22;x++){
        const dx=Math.min(x,21-x),dy=Math.min(y,21-y),edge=Math.min(dx,dy,dx+dy-2);
        if(edge<0)continue;
        pixel(x,y,edge===0?emblemInk.k:edge===1?(x+y<21?emblemInk.o:emblemInk.g):(x*7+y*11)%23===0?speck:field);
      }
      stamp(rows,emblemInk,(x,y,color)=>pixel(x+2,y+2,color));
    }));
    return cache.get(type);
  }
  // (x,y): centro del emblema; size es su lado.
  function mark(ctx,type,x,y,size=22){
    if(!emblems[type])return;
    ctx.save();ctx.imageSmoothingEnabled=false;
    ctx.drawImage(emblem(type),Math.round(x-size/2),Math.round(y-size/2),size,size);
    ctx.restore();
  }
  window.Figures={draw,mark,has,bust};
})();
