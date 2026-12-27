/* Four hand-laid 24 px overworlds. All coordinates in the plans are tile centers.
   Structures use a centered footprint, with their door on the last row. */
(() => {
  "use strict";
  const S = 24, W = 36, H = 26, BW = S*W, BH = S*H;
  const plans = [
    {
      // Puerto Bronce. Two islands, a tidal channel and the southern wharf.
      start: [17,13],
      people: [[16,12],[21,13],[12,12],[30,5,5],[5,18]],
      runes: [[6,6],[31,17],[16,21]],
      wild: [[10,15,3],[20,6,4],[8,9,0],[24,18,4],[29,11,3],[10,21,0]],
      islands: [[2,3,23,19,3],[4,2,20,20,2],[5,17,20,22,2],[26,2,33,20,2],[27,14,32,22,2],[22,17,28,18]],
      water: [[2,13,6,15],[19,19,27,19],[19,20,27,23],[21,2,23,4]],
      streets: [
        [5,8,7,8,7,11,10,11,10,13,22,13,22,9,28,9,28,6,30,6],
        [13,13,13,16,10,16,10,18,6,18],[17,9,17,20,14,20,14,21,10,21],
        [21,13,21,17,27,17,27,18,31,18,31,13,28,13,28,9],
        [11,11,11,7,8,7],[20,13,20,10,22,10,22,5]
      ],
      squares: [[14,11,19,15,1],[28,4,32,7,1],[7,17,9,19,1]],
      bridges: [[23,9,26,10],[23,16,26,17],[12,23,14,24],[3,12,4,15,1]],
      buildings: [[16,9,5,4,'works'],[8,5,4,3,'house'],[8,20,3,2,'house'],
        [30,16,4,3,'works'],[30,10,3,3,'tower'],[5,11,3,2,'tower']],
      groves: [[4,4],[5,3],[7,3],[11,4],[12,5],[13,3],[17,3],[18,3],[18,4],[19,3],[19,4],
        [3,7],[4,8],[12,9],[7,14],[8,14],[8,15],[9,14],[11,17],[12,18],[13,18],
        [5,20],[6,21],[18,19],[19,18],[20,18],[18,21],[21,15],[22,15],[22,7],
        [27,3],[28,3],[31,3],[32,3],[27,11],[27,12],[28,12],[33,12],[32,13],[27,20],[31,21],[30,21]],
      props: {
        lamp:[[13,10],[19,10],[15,16],[19,16],[23,8],[23,11],[26,8],[26,11],[8,12],[28,5],[32,6],[28,16],[16,19],[9,17]],
        boxes:[[10,6],[3,9],[5,12],[6,12],[11,19],[12,20],[12,22],[14,22],[22,18],[29,19],[30,19],[26,15],[27,14]],
        flowers:[[5,6],[8,8],[13,9],[20,9],[21,9],[10,12],[11,12],[14,16],[20,16],[13,19],[18,20],[27,8],[32,10],[28,19]],
        flag:[[28,4],[31,4],[12,8],[21,11],[15,21],[7,6]]
      }
    },
    {
      // Neon canals. A covered market on the west bank, towers on the east.
      start:[16,14],
      people:[[17,13],[12,15],[21,13],[29,6,8],[5,4]],
      runes:[[6,19],[18,5],[30,20]],
      wild:[[4,10,6],[10,7,7],[20,10,1],[12,21,6],[23,19,1],[32,13,7]],
      islands:[[2,2,8,22,1],[11,2,23,23,1],[26,2,33,23,1]],
      water:[[10,9,13,10],[10,18,12,19],[20,17,23,18],[27,11,33,11]],
      streets:[
        [5,3,5,20,7,20,7,16,14,16,14,13,23,13,23,14,29,14,29,21,32,21],
        [5,7,15,7,15,5,20,5,20,8,22,8,22,6,32,6],
        [18,6,18,20,15,20,15,22],[8,12,7,12,7,8],[6,18,3,18],
        [22,13,22,10,27,10,27,6],[18,21,28,21],[31,12,31,15]
      ],
      squares:[[14,12,19,16,0],[28,5,31,7,0],[3,18,7,20,1]],
      bridges:[[8,7,11,8],[8,15,11,16],[23,6,26,7],[23,13,26,14],[23,20,26,21]],
      buildings:[[17,11,4,3,'tower'],[12,6,3,3,'market'],[5,15,4,3,'market'],[3,7,2,3,'tower'],
        [21,4,4,3,'tower'],[15,19,3,2,'market'],[22,22,3,2,'tower'],[30,4,4,3,'tower'],
        [31,10,4,3,'market'],[32,18,3,3,'tower'],[27,19,3,3,'market']],
      groves:[[3,3],[7,4],[7,5],[3,12],[3,20],[7,21],[11,11],[11,12],[13,12],[11,22],[13,22],
        [17,22],[19,22],[20,15],[21,16],[22,16],[15,3],[15,2],[26,3],[26,4],[33,5],[33,6],[26,9],[27,15],[30,22],[31,22]],
      props:{
        lamp:[[5,11],[8,6],[8,14],[11,8],[11,17],[13,14],[14,11],[19,12],[19,17],[21,9],[22,5],[26,5],[23,12],[27,11],[19,21],[26,22],[29,12],[33,19]],
        boxes:[[3,16],[4,16],[6,9],[12,19],[13,3],[22,11],[22,15],[26,10],[32,8],[32,19],[28,22]],
        flowers:[[6,3],[7,9],[4,21],[13,13],[18,3],[13,21],[22,9],[20,19],[27,12],[28,12],[31,19]],
        flag:[[4,19],[8,18],[16,4],[18,4],[30,5],[29,20],[31,20]]
      }
    },
    {
      // The alchemist's forest is divided by a meandering blue river.
      start:[17,12],
      people:[[18,11],[13,12],[21,10],[29,5,11],[31,21]],
      runes:[[6,8],[12,21],[30,15]],
      wild:[[10,6,9],[5,14,2],[12,8,10],[19,18,9],[25,8,1],[27,20,1]],
      islands:[[1,2,33,23,4],[4,1,31,23,4]],
      water:[[7,0,9,9],[8,7,10,13],[8,12,12,15],[13,15,16,17],[5,15,9,16],
        [0,14,5,16],[15,16,17,25],[22,0,23,11],[23,10,24,14],[24,13,25,25],[31,9,34,11]],
      streets:[
        [4,9,6,9,6,11,13,11,13,13,18,13,18,9,20,9,20,5,26,5,26,6,29,6],
        [5,12,5,19,11,19,11,21,14,21],[16,10,16,14,20,14,20,20,22,20,22,22],
        [21,12,27,12,27,15,29,15,29,20,31,20],[25,6,25,10,27,10,27,13],
        [20,19,28,19],[4,7,4,5],[13,10,13,5,17,5]
      ],
      squares:[[14,10,19,13,2],[27,5,31,7,1]],
      bridges:[[7,10,11,11],[5,14,6,17,1],[14,20,18,21],[21,5,24,6],[22,12,25,13],[23,18,26,19]],
      buildings:[[16,8,5,4,'castle'],[5,6,3,3,'house'],[10,18,4,2,'house'],[21,18,3,2,'house'],
        [29,4,5,3,'castle'],[30,14,4,2,'house']],
      groves:[[4,3],[6,2],[5,2],[5,3],[6,3],[3,6],[2,8],[3,10],[4,12],[5,13],[2,12],[10,3],[11,3],[11,5],[12,3],
        [14,3],[15,3],[18,3],[19,4],[20,3],[21,3],[11,9],[12,10],[14,9],[19,8],[21,8],[21,9],
        [3,18],[4,18],[3,20],[5,21],[7,21],[8,22],[9,22],[10,22],[13,18],[14,18],[19,15],[18,16],[19,21],[20,22],[21,22],
        [24,3],[25,3],[25,4],[27,8],[28,8],[28,9],[30,8],[31,6],[33,7],[32,12],[31,16],[32,16],[32,17],[27,16],[27,17],
        [27,22],[28,22],[29,22],[30,22]],
      props:{
        lamp:[[4,8],[7,9],[11,12],[6,18],[11,19],[15,9],[17,9],[14,14],[18,14],[21,6],[24,7],[26,11],[26,14],[23,17],[26,20],[31,15]],
        flowers:[[5,8],[4,10],[12,6],[13,8],[13,9],[19,9],[19,10],[20,10],[19,19],[20,15],[7,20],[10,21],[14,19],[18,22],[24,8],[29,10],[27,14],[30,19]],
        flag:[[28,5],[30,5],[11,21],[13,21],[29,14],[13,6],[18,19]]
      }
    },
    {
      // Nine suspended sanctuaries and their narrow causeways.
      start:[17,13],
      people:[[16,12],[20,13],[14,11],[18,4,12],[5,13]],
      runes:[[6,5],[30,6],[18,22]],
      wild:[[9,12,1],[8,19,4],[14,5,10],[26,13,6],[29,21,9],[20,16,7]],
      islands:[[2,2,9,7,2],[12,1,23,7,2],[27,3,33,8,2],[3,10,9,15,2],[12,9,23,16,2],
        [26,11,32,16,2],[5,18,11,23,2],[14,19,21,24,2],[25,18,32,23,2]],
      streets:[[4,5,14,5,14,4,21,4,21,6,31,6],[6,5,6,13,17,13,17,5],[17,14,17,21,29,21,29,6],
        [19,12,22,12,22,14,29,14],[8,14,8,20,17,20],[20,15,20,18,22,18]],
      squares:[[15,3,20,5,1],[15,11,20,14,1],[28,5,31,7,1],[16,20,19,23,1],[5,4,7,6,1]],
      bridges:[[9,5,12,6],[23,5,27,6],[5,7,6,10,1],[18,7,19,9,1],[29,8,30,11,1],[9,12,12,13],
        [23,13,26,14],[7,15,8,18,1],[17,16,18,19,1],[28,16,29,18,1],[11,20,14,21],[21,20,25,21],[21,16,21,19,1]],
      buildings:[[18,3,5,3,'temple'],[6,4,3,3,'temple'],[30,5,4,3,'temple'],[17,11,3,2,'temple'],
        [18,21,3,2,'temple'],[30,20,3,2,'temple']],
      groves:[[4,4],[8,3],[13,3],[14,1],[21,1],[22,3],[22,4],[28,4],[33,6],
        [4,11],[7,11],[8,11],[4,15],[14,10],[21,10],[22,10],[12,14],[14,15],[21,15],[22,13],
        [27,12],[31,12],[29,15],[6,20],[7,21],[9,22],[10,22],[15,19],[20,19],[26,22],[27,21]],
      props:{
        lamp:[[4,5],[8,5],[15,4],[20,4],[28,6],[32,7],[5,12],[7,14],[15,12],[20,12],[15,15],[19,15],[27,13],[31,14],[10,21],[16,22],[20,21],[29,19]],
        flowers:[[6,6],[14,6],[20,6],[30,7],[5,11],[13,12],[14,14],[21,11],[21,14],[28,14],[9,21],[15,22],[19,23],[28,20],[30,22]],
        flag:[[16,4],[19,4],[6,19],[9,19],[27,19],[31,19]]
      }
    }
  ];
  const key = (x,y) => y*W+x;
  function makeMap(plan) {
    const cells = Array(W*H).fill(' '), blocked = new Set(), pieces = [];
    const tile = (x,y) => x>=0 && y>=0 && x<W && y<H ? cells[key(x,y)] : ' ';
    const rect = ([x0,y0,x1,y1,r=0],code) => {
      for(let y=y0; y<=y1; y++) for(let x=x0; x<=x1; x++) {
        if(Math.min(x-x0,x1-x)+Math.min(y-y0,y1-y)<r) continue;
        if(code==='r' && tile(x,y)===' ') continue;
        cells[key(x,y)] = code;
      }
    };
    plan.islands.forEach(box=>rect(box,'g'));
    (plan.water||[]).forEach(box=>rect(box,' '));
    plan.streets.forEach(road=>{
      for(let i=2;i<road.length;i+=2){
        let [a,b,x,y]=road.slice(i-2,i+2);
        rect([Math.min(a,x),Math.min(b,y),Math.max(a,x),Math.max(b,y)],'r');
      }
    });
    plan.squares.forEach(box=>rect(box,'r'));
    plan.bridges.forEach(([a,b,x,y,v])=>rect([a,b,x,y],v?'v':'b'));
    const objects = [];
    const object=(kind,[x,y,id])=>{
      objects.push({kind,x,y,id});
      blocked.add(key(x,y));
      if(tile(x,y)===' ') cells[key(x,y)]='g';
    };
    plan.people.forEach((v,i)=>object(['guide','heal','gate','boss','chest'][i],v));
    plan.runes.forEach((v,i)=>object('rune',[...v,i]));
    plan.wild.forEach(v=>object('wild',v));
    for(const [x,y,w,h,type] of plan.buildings){
      const left = x-Math.floor(w/2);
      for(let j=0;j<h;j++) for(let i=0;i<w;i++){
        const p=key(left+i,y-j);
        if(cells[p]===' ') cells[p]='g';
        blocked.add(p);
      }
      pieces.push({x:left*S+w*S/2,y:(y+1)*S,w:w*S,h:h*S,type});
    }
    const add = (kind,[x,y])=>{
      if(blocked.has(key(x,y)) || tile(x,y)===' ') return;
      if(kind!=='flowers') blocked.add(key(x,y));
      pieces.push({x:x*S+12,y:y*S+22,type:kind});
    };
    plan.groves.forEach(v=>add('tree',v));
    for(const [kind,list] of Object.entries(plan.props)) list.forEach(v=>add(kind,v));
    pieces.sort((a,b)=>a.y-b.y);
    return {
      width:W,height:H,start:plan.start,objects,pieces,tile,
      walk:(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&tile(x,y)!==' '&&!blocked.has(key(x,y))
    };
  }
  const maps=plans.map(makeMap);

  // Pixel primitives. Integer scan lines keep the silhouettes sharp even when
  // a phone upscales the scene by a fractional factor.
  let c, zone, P, seed, motion;
  const rnd = n => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0) / 4294967296*n)|0;
  const choose = a => a[rnd(a.length)];
  function box(x,y,w,h,color) {
    c.fillStyle=color;
    c.fillRect(Math.floor(x),Math.floor(y),Math.floor(w),Math.floor(h));
  }
  function frame(x,y,w,h,a,b,r=1) {
    box(x,y,w,h,a); box(x+r,y+r,w-r*2,h-r*2,b);
  }
  function oval(x,y,w,h,color) {
    w=Math.round(w); h=Math.round(h);
    for(let i=-h;i<=h;i++){
      const n=Math.round(w*Math.sqrt(1-i*i/((h+0.25)*(h+0.25))));
      box(x-n,y+i,n*2+1,1,color);
    }
  }
  function line(x1,y1,x2,y2,color,d=1){
    const steps=Math.max(Math.abs(x2-x1),Math.abs(y2-y1),1);
    for(let i=0;i<=steps;i++)box(Math.round(x1+(x2-x1)*i/steps),Math.round(y1+(y2-y1)*i/steps),d,d,color);
  }
  function diamond(x,y,w,h,color){
    for(let i=-h;i<=h;i++){
      const n=Math.round(w*(1-Math.abs(i/h)));
      box(x-n,y+i,2*n+1,1,color);
    }
  }
  function mist(x,y,r,color) {
    const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
    box(x-r,y-r,2*r,2*r,g);
  }
  const shade='#14213d44', ink='#28243f', cream='#fff1bc', brass='#e4973d', gold='#ffd772';
  const palettes=[
    {water:['#1877a6','#24adbf','#39c6c2','#217fa6','#8ffbe1'],
     grass:['#91cf6b','#85c463','#9dd871','#5da963','#c9ea78','#377961'],
     road:['#dfb47a','#f7d794','#e6bf83','#ffe7aa','#b88057','#9b6a51'],
     rocks:['#3b5663','#6d6660','#97795a','#caa066','#f1cd83'],bricks:['#653744','#a45738','#d77c42','#f5b755','#ffe189']},
    {water:['#111334','#202459','#263679','#40215d','#67bafb'],
     grass:['#445180','#404b78','#535d8a','#303863','#6f77a3','#262747'],
     road:['#292f52','#393c63','#32385c','#57648b','#54d7dd','#ab648f'],
     rocks:['#13142e','#242342','#4d4772','#66628c','#7dd5d9'],bricks:['#111530','#242142','#453465','#834f82','#ff70b0']},
    {water:['#2c72ba','#3e92dc','#5cb4f0','#3080cc','#ccf2ff'],
     grass:['#78dc72','#68ce66','#90e886','#46a852','#b8f698','#2e7e46'],
     road:['#a4b2c2','#c2ceda','#90a0b2','#e0e8f2','#748294','#627082'],
     rocks:['#3b4658','#5c6678','#7c889a','#9eaab8','#c8d4e0'],bricks:['#2e2438','#564258','#7c5c6c','#a67c84','#d4aa9c']},
    {water:['#4d74c8','#719de6','#89c7f7','#a8e1ff','#fcf8df'],
     grass:['#88d3bc','#83ceb6','#a5e3bf','#60afaa','#d9f9b8','#4b8fa6'],
     road:['#c5c6cf','#f6ebd3','#e6e1d3','#fff9de','#ce9e58','#a78052'],
     rocks:['#4f528a','#747fb4','#999dcc','#d5c7d3','#ffead9'],bricks:['#524675','#83698a','#bc7e6a','#f0b267','#ffedac']}
  ];
  function backdrop(){
    const water=P.water,g=c.createLinearGradient(0,0,0,BH);
    g.addColorStop(0,water[0]);g.addColorStop(0.58,water[1]);g.addColorStop(1,zone===3?water[2]:water[0]);
    box(0,0,BW,BH,g);
    if(zone===3) {
      // A low bank of clouds seen through the causeways.
      for(let i=0;i<64;i++){
        const x=rnd(BW+60)-30,y=rnd(BH+45),f=rnd(2);
        for(let j=0;j<5;j++){
          const a=x+j*19,b=y-rnd(9),r=9+rnd(19);
          oval(a,b,24,r,f?'#9bc7f4':'#81a9e3');
          oval(a,b-5,24,r-1,f?'#d4ecfa':'#b8dafa');
          oval(a-2,b-9,21,r-3,f?'#fff5ea':'#d7efff');
        }
        box(x-12,y+7,105,4,f?'#d4ecfa':'#b8dafa');
        box(x+rnd(26),y+15,79,2,'#d7efff');
      }
    } else {
      for(let i=0;i<3800;i++){
        const x=rnd(BW),y=rnd(BH);
        box(x,y,2+rnd(16),1+rnd(3),choose([water[3]+'44',water[2]+'66',water[1]+'55']));
        if(!rnd(7)) box(x+3,y-2,3+rnd(5),1,water[4]+'88');
      }
      if(zone===1) for(let j=0;j<50;j++){
        const x=rnd(BW),y=rnd(BH),color=choose(['#ff409d55','#678fff55','#4afffe66']);
        for(let k=0;k<16;k++)box(x+rnd(12)-8,y+k*3,3+rnd(18),1+rnd(2),color);
      }
    }
    if(zone===0){
      for(const [x,y] of [[56,95],[587,517],[656,591],[198,604],[840,340]]){
        // The small sailing skiffs are moored outside the walkable quay.
        oval(x,y+5,23,4,'#224c6466');
        for(let i=0;i<7;i++){
          box(x-21+i,y-4+i,42-2*i,1,ink);
          box(x-20+i,y-4+i,40-2*i,1,i<3?brass:'#a8573d');
        }
        box(x-23,y-5,46,2,ink);box(x-22,y-5,44,1,cream);
        box(x-2,y-39,2,34,ink);
        for(let i=0;i<21;i++){
          const w=Math.ceil(i*.8);
          box(x-w-3,y-31+i,w,1,i>16?'#ddaf85':'#fff2c4');
          box(x+1,y-29+i,w,1,i>15?'#ee713d':'#fff2c4');
        }
        box(x-2,y-39,11,4,'#f8684c');box(x-2,y-39,8,1,gold);
        for(let i=0;i<6;i++)box(x-13+rnd(26),y+5+rnd(6),8+rnd(16),1,'#93f5dc');
      }
    }
    if(zone===2 || zone===0){
      // Teal shallows follow the coastline. Tiles drawn above hide the inner edge.
      for(let j=0;j<H;j++)for(let i=0;i<W;i++){
        if(maps[zone].tile(i,j)!==' ')continue;
        const x=i*S+S/2,y=j*S+S/2;
        let shore=false;
        for(const [dx,dy] of [[0,1],[1,0],[0,-1],[-1,0]]){
          if(!['r','g'].includes(maps[zone].tile(i+dx,j+dy)))continue;
          shore=true;
          oval(x+dx*15,y+dy*15,19,17,zone===2?'#87937012':'#7ffce91c');
          oval(x+dx*15,y+dy*15,15,14,zone===2?'#7f8a641c':'#72fce428');
        }
        if(!shore || zone!==2 || rnd(3))continue;
        if(rnd(2)){reeds(x,y);continue;}
        for(let k=0;k<4;k++){
          const a=x-9+rnd(17),b=y-8+rnd(16),r=2+rnd(4);
          oval(a,b+1,r,2,'#213a3d');oval(a,b,r,2,'#566c45');box(a-r+1,b-1,r+1,1,'#84905a');
          box(a,b,r,1,'#3d5540');
          if(k===1&&!rnd(3)){diamond(a,b-2,2,1,'#c9c4ab');box(a,b-3,1,1,'#c5a559');}
        }
      }
    }
    for(let j=0;j<210;j++){
      const x=rnd(BW),y=rnd(BH);
      if(maps[zone].tile(Math.floor(x/S),Math.floor(y/S))===' ') motion.push(['wave',x,y,rnd(62)]);
    }
  }
  function ground(x,y,k){
    if(zone===2&&(k==='g'||k==='r')){marsh(x,y,k);return;}
    const {grass:a,road:b}=P;
    const px=x*S,py=y*S;
    if(k===' '||k==='b'||k==='v')return;
    if(k==='r'){
      box(px,py,S,S,b[0]);
      const rows=zone===1?2:zone===3?3:4;
      for(let j=0;j<rows;j++){
        let dx=j%2?6:0;
        if(dx) box(px,py+j*S/rows,5,S/rows-1,b[1]);
        for(;dx<S;dx+=12){
          const w=Math.min(S-dx,12)-1;
          box(px+dx,py+j*S/rows,w,S/rows-1,choose([b[2],b[1],b[1],b[2],b[2]]));
          if(!rnd(3))box(px+dx+1,py+j*S/rows,w-2,1,b[3]);
        }
      }
      if(zone===1 && !rnd(4)) {
        for(let i=0;i<4;i++)box(px+5+i*4,py+5,2,14,'#5d6187');
      }
    } else if(zone===1) {
      box(px,py,S,S,a[3]);
      frame(px,py,23,23,a[4],choose([a[0],a[1]]));
      box(px,py+22,23,1,a[5]);
      for(let i=0;i<2;i++) for(let j=0;j<2;j++)box(px+2+18*i,py+2+18*j,1,1,a[3]);
      if(!rnd(8)) for(let j=0;j<5;j++)box(px+6,py+6+2*j,11,1,a[3]);
    } else {
      box(px,py,S,S,a[0]);
      for(let i=0;i<24;i++){
        const u=rnd(21),v=rnd(22);
        box(px+u,py+v,1+rnd(4),1+rnd(2),choose([a[1],a[1],a[2]]));
      }
      for(let i=0;i<3;i++){
        const u=px+2+rnd(18),v=py+3+rnd(20);
        box(u,v,3,1,a[3]);box(u+1,v-1,1,1,a[3]);box(u-1,v-2,1,2,a[2]);box(u+3,v-2,1,2,a[4]);
      }
      if(!rnd(5)) {
        const color=choose([cream,'#fff6f1','#ffe566',zone===2?'#fe9978':'#f9bee5']);
        for(let j=0;j<3;j++){
          const u=px+3+rnd(18),v=py+4+rnd(18);
          box(u-1,v,2,2,a[3]);box(u+1,v,1,1,a[5]);box(u,v-2,2,2,color);
        }
      }
    }
  }
  function edge(x,y,code){
    const map=maps[zone],px=x*S,py=y*S;
    if(code!=='g' && code!=='r')return;
    const {rocks:a,grass:b,road:d,water:w}=P;
    for(const [dx,dy] of [[0,-1],[-1,0],[1,0],[0,1]]) {
      const k=map.tile(x+dx,y+dy);
      if(k===' '){
        if(dy===1){
          const h=zone===3?25:zone===1?11:12;
          box(px,py+23,S,h+2,a[0]);
          for(let j=0;j<4;j++) {
            const m=px+j*6,drop=rnd(h-5);
            box(m,py+24,6,drop+5,a[1]);box(m,py+24,5,drop+3,a[2]);
            box(m,py+23,4,3,a[3]);
            if(zone===2 && !rnd(4)){
              const n=2+rnd(6);
              box(m,py+20,4,n,b[5]);box(m+1,py+20,2,n+2,b[3]);box(m,py+20,3,2,b[2]);
            }
            if(zone===3) {
              const len=2+rnd(17);
              box(m,py+30,5,len,a[1]);box(m+1,py+30,3,len+3,a[2]);
              if(!rnd(4))box(m,py+37,3,len+7,a[3]);
            }
          }
          box(px,py+21,S,2,a[3]);box(px,py+20,S,1,a[4]);
          if(zone===1) box(px,py+26,S,2,'#48dcfd');
          if(zone!==3) {
            box(px,py+h+25,S,2,w[2]);box(px+2,py+h+25,8+rnd(13),1,w[4]);
          }
        } else if(dx) {
          const u=px+(dx>0?22:0);
          box(u,py,2,S,a[2]);box(u+(dx>0?-1:2),py,1,S,a[4]);
          if(zone!==3){
            box(u+(dx<0?-2:2),py,2,S,w[2]);
            for(let j=0;j<4;j++)box(u+(dx<0?-2:2),py+rnd(20),2,rnd(5)+1,w[4]);
          }
          for(let j=0;j<3;j++)box(u,py+1+8*j,2,1,a[1]);
        } else {
          box(px,py,S,2,a[2]);box(px,py+2,S,1,a[4]);
          if(zone!==3)box(px,py-2,S,2,w[2]);
        }
      }
      if(k==='r' && code==='g'){
        const m=px+(dx>0?21:0),n=py+(dy>0?21:0);
        box(m,n,dx?3:S,dy?3:S,zone===1?d[3]:b[3]);
        for(let i=0;i<4;i++){
          const u=m+6*i*Math.abs(dy),v=n+6*i*Math.abs(dx);
          const length=zone===1?2:1+rnd(3);
          box(u+(dx>0?3-length:0),v+(dy>0?3-length:0),dx?length:6,dy?length:6,zone===1?d[4]:d[0]);
          if(zone===1) box(u,v,dx?3:1,dy?3:1,d[5]);
          else box(u+(dx?dx*2:0),v+(dy?dy*2:0),dx?2:5,dy?2:5,d[1]);
        }
      }
    }
  }
  function bridge([x,y,s,t,v]){
    const x0=x*S,y0=y*S,w=(s-x+1)*S,h=(t-y+1)*S;
    const cols=[
      ['#764548','#a4613d','#cb8350','#da9054','#f8bc73'],
      ['#171b3a','#333660','#46476d','#626b9d','#e75bad'],
      ['#3d3230','#615046','#8b7460','#9a826a','#c2a885'],
      ['#ad8989','#b99d9c','#e4caa2','#f9e3ba','#fffad5']
    ][zone];
    const [a,b,d,e,f]=cols;
    box(x0,y0+5,w,h,shade);box(x0,y0,w,h,a);
    for(let i=0;i<(v?h:w);i+=8){
      const u=x0+(v?0:i),n=y0+(v?i:0);
      box(u,n,v?w:7,v?7:h,choose([d,d,e]));
      box(u,n,v?w:1,v?1:h,zone===1?d:f);
      if(v)box(u+rnd(w/2),n+3,4+rnd(w/3),1,b);
      else box(u+3,n+rnd(h/2),1,4+rnd(h/3),b);
    }
    if(zone===2)for(let i=0;i<w*h/190;i++)
      box(x0+rnd(w-6),y0+3+rnd(h-8),2+rnd(4),1,choose([MOSS[1],MOSS[2],'#625043']));
    for(const side of [0,1]){
      const u=x0+side*(w-4),n=y0+side*(h-4);
      if(v){
        box(u,y0,4,h,a);box(u+1,y0,2,h,b);box(u+1,y0,1,h,f);
      }else{
        box(x0,n-2,w,6,a);box(x0,n-1,w,3,b);box(x0,n-2,w,1,f);
      }
      for(let j=2;j<(v?h:w);j+=24){
        const m=v?u:x0+j,o=v?y0+j:n;
        frame(m-1,o-6,6,10,a,b);box(m,o-5,4,3,e);box(m-1,o-6,6,2,f);
      }
    }
  }
  function pavement(x,y,r){
    if(zone===2){setts(x,y,r);return;}
    const b=P.road;
    oval(x,y,r,r*.65,b[4]);oval(x,y,r-2,r*.65-2,b[3]);oval(x,y,r-4,r*.65-4,b[0]);
    oval(x,y,r-7,r*.65-6,b[2]);
    for(let i=0;i<8;i++){
      const u=Math.cos(i*Math.PI/4),v=Math.sin(i*Math.PI/4),a=i%2?.63:.9;
      line(x,y,x+Math.round(r*u*a),y+Math.round(r*v*a*.65),b[1],3);
      diamond(x+Math.round((r-5)*u),y+Math.round((r-5)*v*.65),4,3,b[4]);
    }
    diamond(x,y,18,14,b[4]);diamond(x,y,15,12,b[3]);diamond(x,y,12,10,b[1]);
    diamond(x,y,5,4,b[5]);
  }
  function pane(x,y,w,h,style=0){
    const dark=['#4b383d','#13132e','#442c38','#675585'][zone];
    const colors=[
      ['#31425a','#518298','#a8f4ec','#f5faf1'],
      ['#994133','#ed7b40','#ffe475','#ffffc3'],
      ['#7441a0','#b56de5','#fbb9f9','#fff0ff']
    ][style];
    const [a,b,d,e]=colors;
    box(x+1,y+2,w,h,shade);frame(x,y,w,h,dark,a);
    box(x+1,y+2,w-2,h-3,b);box(x+1,y+2,w-2,h-6,d);
    box(x+2,y+2,2,h-7,e);box(x+w-4,y+2,1,3,e);
    box(x+Math.floor(w/2),y,1,h,dark);box(x,y+5,w,1,dark);
    box(x-1,y+h,w+2,2,dark);box(x-1,y+h-1,w+2,1,cream);
  }
  function archedDoor(x,y,w,h){
    const [a,b,d,e,f]=P.bricks;
    const top=y-h,u=x-w/2;
    oval(x,top+3,w*.5+3,8,a);box(u-3,top+4,w+7,h-4,a);
    oval(x,top+3,w*.5+1,6,e);box(u-1,top+4,w+3,h-4,e);
    oval(x,top+3,w*.5,5,ink);box(u,top+3,w+1,h-3,ink);
    box(u+1,top+3,w-1,h-4,b);
    for(let i=2;i<w;i+=3)box(u+i,top+4,1,h-5,d);
    box(u+1,top,w-1,2,f);box(x,top,1,h,a);
    box(u,top+6,w,2,a);box(u,top+h-5,w,2,a);
    box(x-3,top+10,2,2,gold);box(x+2,top+10,2,2,gold);
    box(u-4,y-2,w+9,3,a);box(u-3,y-3,w+7,2,f);
  }
  function chimney(x,y,h,width=10){
    const w=width,left=x-w/2,top=y-h;
    frame(left,top,w,h,ink,'#6a4142');
    box(left+2,top+1,w*.4,h-1,'#c4673b');box(left+3,top+1,1,h-1,gold);
    for(let j=0;j<h;j+=11){
      frame(left-1,top+j,w+2,4,ink,'#a05137');
      box(left+1,top+j+1,w-2,1,'#ffb75a');
    }
    box(left-2,top-2,w+4,4,ink);box(left-1,top-1,w+2,1,brass);
    motion.push(['smoke',x,top-2,rnd(50)*.1]);
  }
  function clockwork(x,y,r,clock){
    for(let i=0;i<12;i++){
      const n=i*Math.PI/6;
      frame(x+Math.round(Math.cos(n)*r)-2,y+Math.round(Math.sin(n)*r)-2,5,5,ink,brass);
    }
    oval(x,y,r,r,ink);oval(x,y,r-1,r-1,'#8e4838');oval(x,y-1,r-2,r-2,gold);
    oval(x,y,r-3,r-3,'#905245');oval(x,y,r-4,r-4,clock?'#ffe9a0':'#315162');
    if(clock) {
      for(let i=0;i<12;i++){
        const n=i*Math.PI/6;
        box(x+Math.round(Math.cos(n)*(r-6))-1,y+Math.round(Math.sin(n)*(r-6))-1,2,2,ink);
      }
      line(x,y,x-5,y-3,ink,2);line(x,y,x+2,y-7,ink,2);
    } else {
      for(let i=0;i<6;i++){
        const n=i*Math.PI/3;
        line(x,y,x+Math.round(Math.cos(n)*(r-4)),y+Math.round(Math.sin(n)*(r-4)),brass,2);
      }
    }
    oval(x,y,2,2,'#763c35');box(x,y-1,1,1,cream);
  }
  const roofColors=[
    ['#2b3348','#225364','#338489','#57b5ab','#96dfc5'],
    ['#49283d','#913148','#bd4740','#ec713f','#ffd568'],
    ['#2b2843','#3d4063','#576890','#7398b4','#bde3ce'],
    ['#56405b','#984b40','#cb7350','#efaa62','#ffda7c'],
    ['#393366','#434c98','#497bcc','#67b0e6','#adebfb']
  ];
  // Eaves broaden towards the viewer. Each row has its own shingle overlap.
  function roof(x,y,w,h,pitch,colors){
    const [a,b,d,e,f]=colors;
    for(let j=0;j<=h;j++){
      const q=Math.floor(w/2-pitch*(1-j/h)),s=x-q;
      box(s-2,y+j,2*q+4,1,a);
      box(s,y+j,2*q,1,j%5===4?b:j%5===0?e:d);
      if(j%5!==4) {
        box(s,y+j,2,1,f);box(s+q*2-3,y+j,3,1,b);
        for(let i=7;i<q*2-3;i+=8){
          box(s+i,y+j,1,1, j%5===0?d:b);
          if(j%5===1)box(s+i+2,y+j,4,1,e);
        }
      }
    }
    const l=x-w/2;
    box(l-2,y+h,w+4,5,a);box(l-1,y+h+1,w+2,2,b);box(l,y+h,w,1,f);
    frame(l+pitch-2,y-3,w-2*pitch+4,5,a,b);box(l+pitch-1,y-2,w-2*pitch+2,1,f);
  }
  function workshop({x,y,w,h,type}){
    if(type==='tower') {
      // Striped lighthouse.
      const k=y-h+19;
      for(let j=0;j<h-20;j++){
        const r=11+Math.floor(j/9);
        box(x-r,k+j,2*r+1,1,ink);
        box(x-r+1,k+j,r,1,Math.floor(j/13)%2?'#a84439':'#e0ad73');
        box(x+1,k+j,r-1,1,Math.floor(j/13)%2?'#e4653c':'#fbeaa6');
        box(x-r+3,k+j,4,1,Math.floor(j/13)%2?'#e4653c':'#fff4c9');
      }
      frame(x-15,k-12,31,16,ink,'#45647b');box(x-12,k-11,25,11,'#ffd658');
      for(let i=-13;i<14;i+=6)box(x+i,k-12,2,13,ink);
      box(x-18,k,37,5,ink);box(x-17,k+1,35,2,gold);
      roof(x,k-22,31,8,11,roofColors[1]);box(x-1,k-30,3,8,ink);diamond(x,k-30,2,3,gold);
      pane(x-4,k+10,9,10);archedDoor(x,y-2,12,16);motion.push(['shine',x,k-6,1]);
      return;
    }
    const large=type==='works',left=x-w/2+5,span=w-10,base=y-5;
    const body=large?35:28,top=base-body,rh=large?25:18;
    const roofTop=top-rh-2;
    if(large){
      chimney(left+12,roofTop+5,28,12);chimney(left+25,roofTop+3,21,8);
      chimney(left+span-17,roofTop+3,24,10);
    } else chimney(left+span-15,roofTop+5,16,8);
    frame(left,top,span,body,ink,'#b56041',2);
    box(left+3,top+3,span-7,body-8,'#e39756');
    for(let i=0;i<110;i++){
      const u=left+4+rnd(span-12),v=top+4+rnd(body-11);
      box(u,v,4+rnd(4),2,choose(['#dda05e','#efa55d','#ce7c49']));
    }
    box(left+1,top,span-2,9,'#85433a');box(left+1,top+9,span-2,3,'#b55d3b');
    box(left-1,base-5,span+2,5,'#553b41');box(left,base-5,span,2,'#ffc471');
    for(let i=0;i<2;i++){
      const s=left+i*(span-6);
      frame(s-1,top,8,body-1,ink,'#a85139');box(s,top,2,body-3,'#f3a448');
      for(let j=4;j<body;j+=11)box(s-1,top+j,8,2,'#634047');
      pane(left+10+i*(span-34),base-20,14,13,1);
      if(large) {
        const u=s+(i?-9:9);
        frame(u-4,top+3,9,5,ink,brass);
      }
    }
    archedDoor(x,base,16,19);
    roof(x,roofTop,w-2,rh,large?12:9,roofColors[large?0:1]);
    if(large){
      const cy=roofTop+8;
      frame(x-17,cy-15,35,38,ink,'#845946',2);
      roof(x,cy-22,35,9,13,roofColors[3]);
      clockwork(x,cy,16,true);
      for(const s of [-1,1]){
        clockwork(x+s*24,cy+11,8,false);
        frame(x+s*(w/2-9)-3,top+7,7,9,ink,brass);box(x+s*(w/2-9)-2,top+8,4,5,cream);
      }
    } else {
      pane(x-6,roofTop+3,13,10);
    }
  }
  function neonSign(x,y,w,h,col){
    frame(x,y,w,h,'#101735','#3e1d51',2);
    frame(x+2,y+2,w-4,h-4,col,'#221b40');
    for(let j=0;j<3;j++){
      const ty=y+7+j*10;
      box(x+5,ty-1,w-10,1,col);box(x+6,ty+2,w-12,1,cream);
      if(j===0)box(x+8,ty-3,1,10,col);
      if(j===1){box(x+5,ty,1,5,col);box(x+w-6,ty,1,5,col);}
      if(j===2)line(x+w-6,ty,x+5,ty+5,col);
    }
    mist(x+w/2,y+h/2,30,col+'44');
  }
  function district({x,y,w,h,type}){
    const l=x-w/2+3,u=w-6,top=y-h,sgn=x%5>1?'#ff58a6':'#4df7ed';
    const facade=(Math.floor(x/(2*S))+Math.floor(y/S)+1)%3;
    const night='#141533';
    if(type==='tower'){
      const origin=top-6;
      frame(l+6,origin-9,u-12,h+8,night,'#3b3d77',2);
      box(l+9,origin-7,u-19,4,'#7489c4');
      for(let i=0;i<2;i++) {
        const a=l+12+i*11;
        box(a,origin-17-i*7,2,14+i*7,night);box(a,origin-19-i*7,2,2,'#ff427b');
      }
      frame(l,origin+4,u,h-2,night,'#26255a',2);
      box(l+1,origin+5,u-2,3,'#7257a3');
      box(l+2,origin+10,u-4,2,sgn);
      for(let j=15;j<h-25;j+=10){
        box(l+2,origin+j,u-4,9,night);
        for(let i=4;i<u-7;i+=7){
          const color=choose(['#2661a4','#45498e','#676ccb','#fd72b2','#50e7ee','#fece8f']);
          box(l+i,origin+j+1,5,5,color);box(l+i,origin+j+1,5,1,'#ecdbff77');
          box(l+i,origin+j+5,5,1,'#29205355');
        }
      }
      for(const a of [l+2,l+u-7]){
        box(a,origin+13,5,h-22,'#68629b');box(a,origin+13,2,h-22,'#23244c');
      }
      frame(x-15,y-30,31,23,night,'#22639e',2);
      for(let i=-12;i<=8;i+=7){
        box(x+i,y-26,5,16,'#4ba7d5');box(x+i,y-26,5,8,'#74fdf3');
      }
      box(x-18,y-25,37,3,night);box(x-18,y-25,37,1,sgn);
      frame(x-24,y-37,48,11,night,'#3d2862');box(x-22,y-35,44,2,'#fa5ca8');
      for(let i=0;i<8;i++)box(x-20+i*5,y-31,3,2,i%2?sgn:cream);
      if(w>60){
        neonSign(l-3,y-53,17,38,sgn);
        neonSign(l+u-13,y-48,17,38,sgn==='#ff58a6'?'#65f7ff':'#ff699f');
      }
      box(l+6,y-9,u-12,4,night);box(l+7,y-8,u-14,1,'#53f5ff');
      mist(x,y-13,27,'#61e4fc55');
      if(w>80) {
        const nx=x, ny=origin+20;
        frame(nx-17,ny-10,35,25,night,'#331a55',2);
        if(facade===0){
          // A neon fox above the arcade.
          for(const s of [-1,1]){
            line(nx+s*11,ny-5,nx+s*3,ny,sgn,2);line(nx+s*11,ny-5,nx+s*11,ny+3,sgn,2);
            line(nx+s*11,ny+3,nx,ny+10,sgn,2);box(nx+s*5,ny+3,2,3,cream);
          }
          box(nx-1,ny+7,4,2,gold);
        }else if(facade===1){
          // An artificial sunset across a skyline.
          oval(nx,ny+2,9,9,'#fe6c78');box(nx-10,ny+1,21,2,'#331a55');
          for(let i=0;i<9;i++){
            const r=rnd(8)+2;
            box(nx-13+i*3,ny+10-r,3,r,'#181444');
            box(nx-13+i*3,ny+10-r,2,1,'#82eaff');
          }
        }else{
          oval(nx,ny+2,8,8,sgn);oval(nx,ny+2,6,6,'#67377f');
          line(nx-12,ny+6,nx+12,ny-2,cream,2);
          diamond(nx+10,ny-4,2,3,sgn);diamond(nx-10,ny,1,2,cream);
        }
        mist(x,ny,29,sgn+'55');
      }
    } else {
      frame(l,top+8,u,h-10,night,'#542969',2);
      frame(l+4,y-34,u-8,20,night,'#fc8344',2);
      box(l+6,y-31,u-12,8,'#ffdc84');box(l+6,y-15,u-12,2,gold);
      for(let i=10;i<u-9;i+=12)box(l+i,y-30,2,14,'#923355');
      roof(x,y-48,w-1,15,9,roofColors[[2,1,0][facade]]);
      frame(x-20,y-52,40,14,night,'#c02a65',2);
      for(let j=0;j<4;j++) frame(x-15+j*8,y-48,6,6,'#ffd38e','#e0516b');
      box(l,y-33,u,2,'#f57aba');box(l,y-13,u,2,'#23143c');
      for(let i=5;i<u-5;i+=14){
        oval(l+i,y-26,4,6,'#cd2158');box(l+i-2,y-31,4,9,'#ff6a62');box(l+i-1,y-30,2,7,'#ffdb85');
      }
      mist(x,y-23,36,'#ff703d66');
    }
  }
  function sanctuary(x,y,w,h){
    const r=w/2-4,base=y-5,top=y-Math.min(h-3,60);
    const a='#524773',b='#938ab4',d='#ecd3aa',e='#fff6d8',f='#66dae6';
    const span=r-6;
    frame(x-r,top,2*r,base-top,a,b,2);
    frame(x-r+4,top+4,2*r-8,base-top-5,a,'#4760ad',2);
    oval(x,base-14,10,14,a);oval(x,base-14,8,12,'#567bdf');
    box(x-8,base-15,17,14,'#567bdf');
    diamond(x,base-12,7,10,'#78e0ef');diamond(x,base-12,5,8,cream);
    diamond(x,base-12,2,5,'#fffefa');mist(x,base-12,24,'#95fffd77');
    for(let i=0;i<4;i++){
      const u=x-span+Math.round((span*2/3)*i);
      frame(u-4,top,9,base-top,a,d);box(u-2,top+1,3,base-top-2,e);
      box(u+3,top+1,1,base-top-2,b);
      frame(u-6,base-7,13,7,a,d);box(u-4,base-6,9,2,e);
      frame(u-6,top+1,13,6,a,gold);box(u-4,top+2,9,1,e);
      if(i===0||i===3){
        const tx=u+(i===0?6:-6);
        frame(tx-2,top+4,5,14,a,f);
        diamond(tx,top+17,3,5,a);diamond(tx,top+17,2,4,gold);
      }
    }
    for(let i=0;i<3;i++){
      box(x-r-i,base+i*2-2,r*2+i*2,2,b);box(x-r-i,base+i*2-2,r*2+i*2,1,e);
    }
    const ry=top-8;
    oval(x,ry,span,17,a);oval(x,ry,span-2,16,'#3f79c9');oval(x-3,ry,span-7,15,'#68b7ed');
    oval(x-6,ry,span-15,14,'#a1f2eb');
    for(let j=0;j<15;j++){
      const t=Math.floor(span*.7*Math.sqrt(1-j*j/225));
      box(x-t,ry-j,2,2,gold);box(x+t,ry-j,2,2,gold);box(x,ry-j,2,2,gold);
    }
    frame(x-r-2,ry,2*r+4,10,a,d);box(x-r-1,ry+1,2*r+2,2,e);
    for(let j=-r+3;j<r-2;j+=5)box(x+j,ry+5,3,3,'#b58672');
    diamond(x,ry-15,5,9,a);diamond(x,ry-15,4,8,gold);diamond(x,ry-15,2,6,e);
  }
  function palace({x,y,w,h,type}){
    const sky=zone===3,house=type==='house',u=w-12,l=x-u/2;
    if(sky&&w<100){sanctuary(x,y,w,h);return;}
    const [a,b,d,e,f]=P.bricks,R=roofColors[sky?4:house?(x%7===0?0:3):2];
    const top=y-34;
    if(!house){
      const z=top-(sky?27:33);
      frame(x-u*.34,z-5,u*.68,32,a,sky?'#fff5d5':'#e3bf89',2);
      roof(x,z-12,u*.76,13,Math.floor(u*.22),R);
      for(const s of [-1,1]) {
        pane(x+s*Math.floor(u*.2)-4,z+3,9,11,sky?0:1);
        box(x+s*Math.floor(u*.295),z+2,3,13,b);
      }
      if(w>=100) {
        for(const s of [-1,1]){
          const tx=x+Math.floor(u*.397)*s;
          frame(tx-10,z+1,21,35,a,'#f1d4a0',2);
          roof(tx,z-18,26,20,12,R);
          box(tx-1,z-26,2,8,b);diamond(tx,z-26,3,4,gold);
          for(let j=0;j<10;j++)box(tx+1+j,z-26,1,6-Math.floor(j*.5),sky?f:'#bd364e');
          pane(tx-4,z+9,9,9,sky?0:1);
        }
      }
      diamond(x,z-14,4,9,a);diamond(x,z-14,2,8,gold);
    }
    frame(l,top,u,30,a,sky?'#fff8dd':'#e6c286',2);
    box(l+2,top+2,u-4,7,sky?'#cab1bc':'#b98966');
    for(const s of [-1,1]){
      const tx=x+s*(u/2-4);
      frame(tx-3,top+4,7,25,a,sky?'#e4cfc5':b);
      box(tx-1,top+6,2,21,sky?'#fffcea':e);
      box(tx-4,top+3,9,3,d);box(tx-4,top+24,9,3,e);
      if(!sky)line(tx+s*-2,top+18,tx-s*14,top+5,b,3);
      pane(x+s*Math.floor(u*.28)-5,y-22,11,12,sky?0:1);
    }
    roof(x,top-18,w-1,19,12,R);
    archedDoor(x,y-5,16,21);
    if(!house){
      diamond(x,top-5,11,14,a);diamond(x,top-6,9,12,gold);
      diamond(x,top-6,7,9,sky?'#569bdf':'#8d4665');diamond(x,top-7,4,6,sky?'#acf8f1':'#fc8c60');
      box(x-1,top-11,2,4,cream);
    } else {
      chimney(l+u-12,top-16,13,7);
      box(x-9,top-2,18,3,gold);
    }
    for(let i=0;i<2;i++){
      frame(x-13-i*4,y-6+i*3,27+i*8,3,a,sky?'#e0d4c3':'#ab8270');
      box(x-12-i*4,y-6+i*3,25+i*8,1,f);
    }
  }
  // ---------------------------------------------------------------------------
  // Valdálamo: weathered timber framing, lime plaster, fieldstone and mossy tile.
  // Light falls from the upper left; every material keeps that direction.
  const WOOD=['#291f1e','#49372f','#6a513f','#947456'],
    LIME=['#928570','#bcad8f','#d7c8a5','#eedfba'],
    STONE=['#424346','#6e6d67','#949083','#b5ae98','#d7cdaf'],
    BRICK=['#432327','#78342f','#9d4639','#ba5846','#d57558'],
    MOSS=['#348448','#50aa5c','#76cc6c','#aaf08a'],
    TILES=[
      ['#2c1c5c','#4a3296','#6646c6','#8262e8','#ac94ff'],
      ['#1c465c','#2a6c88','#3c92b0','#54b4d0','#8ad8ee'],
      ['#482438','#703850','#924a62','#b4647a','#dc8ea4']
    ];
  const noise=(x,y)=>{
    const n=Math.imul(x*374761+y*668265,1274126177)^(x*7919+y*104729);
    return ((n^(n>>>13))>>>0)%1000/1000;
  };
  function marsh(x,y,k){
    const px=x*S,py=y*S,a=P.grass,b=P.road;
    if(k==='r'){
      // Uneven river cobbles set in damp earth, no two alike.
      box(px,py,S,S,b[5]);
      for(let j=0;j<4;j++){
        let u=-rnd(4);
        while(u<S){
          const w=4+rnd(6),l=Math.max(0,u),r=Math.min(S,u+w-1),n=py+j*6+(rnd(4)?0:1);
          if(r-l>1){
            const tone=choose([b[0],b[0],b[2],b[2],b[1],b[4]]);
            box(px+l,n+1,r-l,3,b[4]);box(px+l+1,n,Math.max(1,r-l-2),5,b[4]);
            box(px+l,n+1,r-l-1,2,tone);box(px+l+1,n,Math.max(1,r-l-2),4,tone);
            box(px+l+1,n,Math.max(1,r-l-3),1,tone===b[4]?b[0]:b[3]);
            if(!rnd(5))box(px+l+1,n+2,2,1,b[4]);
          }
          u+=w;
        }
      }
      for(let i=0;i<5;i++)if(!rnd(2)){
        const u=px+rnd(19),n=py+4+6*rnd(4);
        box(u,n,2+rnd(4),1,choose([MOSS[1],MOSS[2]]));if(!rnd(3))box(u+1,n-1,2,1,MOSS[2]);
      }
      if(!rnd(14)){
        // Rain left standing between the setts.
        const u=px+9+rnd(7),n=py+5+rnd(14);
        oval(u,n,8,3,b[5]);oval(u,n,7,2,'#586668');box(u-4,n-1,6,1,'#94a29d');box(u+1,n+1,4,1,'#404e53');
      }
      return;
    }
    box(px,py,S,S,a[0]);
    for(let i=0;i<26;i++)box(px+rnd(21),py+rnd(22),1+rnd(4),1+rnd(2),choose([a[1],a[1],a[2],a[0]]));
    if(!rnd(7)){
      const u=px+9+rnd(6),n=py+5+rnd(14),q=2+rnd(5);oval(u,n,q+3,3,a[1]);oval(u-1,n,q,1,'#776d50');box(u-2,n+1,q,1,'#625c45');
    }
    for(let i=0;i<5;i++){
      const u=px+2+rnd(19),v=py+4+rnd(18);
      box(u,v,3,1,a[3]);box(u+1,v-2,1,2,a[3]);box(u-1,v-2,1,2,a[2]);box(u+3,v-3,1,3,rnd(3)?a[2]:a[4]);
    }
    if(!rnd(3))for(let j=0;j<3;j++)box(px+2+rnd(20),py+2+rnd(20),2,1,choose(['#8c5b36','#a57a42','#6d4a35']));
    if(!rnd(9)){
      const u=px+4+rnd(14),v=py+7+rnd(12);
      oval(u,v,4,2,STONE[0]);oval(u,v-1,3,2,STONE[2]);box(u-2,v-3,3,1,MOSS[2]);
    }
  }
  function setts(x,y,r){
    // Concentric worn setts around an inlaid seal of the great work.
    const q=.65,b=P.road;
    oval(x,y,r,r*q,b[5]);
    for(let d=r-2;d>16;d-=6){
      const n=Math.round(d*1.05),off=d%4*.1;
      for(let i=0;i<n;i++){
        const z=i*Math.PI*2/n+off,u=x+Math.round(Math.cos(z)*d),v=y+Math.round(Math.sin(z)*d*q);
        box(u-2,v-1,4,3,b[4]);box(u-2,v-1,4,2,choose([b[0],b[2],b[1],b[4]]));box(u-2,v-1,2,1,b[3]);
      }
    }
    oval(x,y,16,11,STONE[0]);oval(x,y,15,10,STONE[3]);oval(x,y,13,8,STONE[1]);oval(x,y,12,7,STONE[2]);
    line(x,y-7,x-10,y+4,STONE[0]);line(x,y-7,x+10,y+4,STONE[0]);line(x-10,y+4,x+10,y+4,STONE[0]);
    oval(x,y,4,3,STONE[0]);oval(x,y,3,2,'#a68c55');box(x-1,y-1,2,1,'#d2bd80');
    for(let i=0;i<13;i++)box(x-r+7+rnd(2*r-14),y-10+rnd(20),2+rnd(3),1,MOSS[1+rnd(2)]);
  }
  function masonry(x,y,w,h){
    box(x,y,w,h,STONE[0]);
    for(let j=0,row=0;j<h;row++){
      const g=Math.min(h-j,4+row%2);
      let u=row%2?-3:0;
      while(u<w){
        const n=5+rnd(5),l=Math.max(0,u),r=Math.min(w,u+n-1);
        if(r>l&&g>1){
          const t=1+rnd(3)+(u<w*.25?1:0);
          box(x+l,y+j,r-l,g-1,STONE[Math.min(3,t)]);
          box(x+l,y+j,Math.max(1,r-l-1),1,STONE[Math.min(4,t+1)]);
          if(!rnd(8))box(x+l,y+j+1,Math.min(3,r-l),g-2,choose(['#6b5c4c','#6a6d4b']));
        }
        u+=n;
      }
      j+=g;
    }
    for(let i=0;i<w;i+=2)if(!rnd(3))box(x+i,y+h-1-rnd(4),2,2,MOSS[rnd(3)]);
  }
  function plaster(x,y,w,h){
    box(x,y,w,h,LIME[2]);
    for(let i=0;i<w*h/20;i++){
      const u=rnd(w),v=rnd(h);
      box(x+u,y+v,Math.min(w-u,2+rnd(6)),1,choose([LIME[1],LIME[3],LIME[3],LIME[2]]));
    }
    for(let i=0;i<w/6;i++)box(x+rnd(w),y,1,Math.min(h,3+rnd(h)),LIME[1]);
    box(x,y,w,2,LIME[0]);
    if(h>9&&w>20){
      // One bare patch shows the wattle beneath.
      const u=x+3+rnd(w-14),v=y+h-7;
      box(u,v,6,4,LIME[0]);box(u+1,v+1,4,2,'#776048');box(u+1,v+2,4,1,'#594536');
    }
  }
  function beam(x1,y1,x2,y2,d=3){
    // A hewn timber: dark arris, warm face, one broken line of highlight.
    const n=Math.max(Math.abs(x2-x1),Math.abs(y2-y1),1),flat=Math.abs(x2-x1)>=Math.abs(y2-y1);
    for(let i=0;i<=n;i++){
      const x=Math.round(x1+(x2-x1)*i/n),y=Math.round(y1+(y2-y1)*i/n);
      if(flat){
        box(x,y,1,d,WOOD[1]);box(x,y+d-1,1,1,WOOD[0]);
        if(d>2)box(x,y,1,1,noise(x>>2,y1)<.6?WOOD[3]:WOOD[2]);
      }else{
        box(x,y,d,1,WOOD[1]);box(x+d-1,y,1,1,WOOD[0]);
        if(d>2)box(x,y,1,1,noise(x1,y>>2)<.6?WOOD[3]:WOOD[2]);
      }
    }
  }
  function saltire(x,y,w,h){
    beam(x,y,x+w-2,y+h-1,2);beam(x+w-2,y,x,y+h-1,2);
    box(x+Math.floor(w/2)-1,y+Math.floor(h/2)-1,2,2,WOOD[3]);
  }
  // Bays: 0 open, 1 saltire, 2 and 4 single braces.
  function storey(x,y,w,h,bays){
    plaster(x,y,w,h);
    const step=(w-3)/bays.length;
    bays.forEach((k,i)=>{
      const l=x+Math.round(i*step)+3,r=x+Math.round((i+1)*step);
      if(k===1)saltire(l,y+3,r-l,h-6);
      if(k===2)beam(l,y+h-4,r-2,y+3,2);
      if(k===4)beam(l,y+3,r-2,y+h-4,2);
    });
    for(let i=0;i<=bays.length;i++)beam(x+Math.round(i*step),y,x+Math.round(i*step),y+h-1);
    beam(x,y,x+w-1,y);beam(x-1,y+h-3,x+w,y+h-3);
    box(x-1,y+h,w+2,2,'#231d2080');
  }
  function lattice(cx,cy,w,h,shutters=false,stone=false){
    const x=cx-Math.floor(w/2),y=cy-Math.floor(h/2);
    if(shutters)for(const s of [-1,1]){
      const u=s<0?x-6:x+w+2;
      box(u-1,y-1,6,h+3,WOOD[0]);box(u,y,4,h+1,'#4b5647');box(u,y,1,h+1,'#74806a');box(u+2,y,1,h+1,'#37413a');
      box(u,y+2,4,1,WOOD[0]);box(u,y+h-2,4,1,WOOD[0]);
    }
    if(stone){box(x-2,y-2,w+4,h+4,STONE[0]);box(x-2,y-2,w+3,h+3,STONE[4]);}
    box(x-1,y-1,w+2,h+2,WOOD[0]);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const p=(i+j)%4===0||(i-j+40)%4===0,mid=Math.abs(i-w/2)+Math.abs(j-h*.6);
      box(x+i,y+j,1,1,p?'#6d4a2c':mid<w*.42?'#eec071':mid<w*.75?'#cd9147':'#99642f');
    }
    box(x+Math.floor(w/2),y,1,h,WOOD[1]);
    box(x-2,y+h,w+4,2,stone?STONE[3]:WOOD[2]);box(x-2,y+h+2,w+4,1,WOOD[0]);
  }
  // Rows of a pointed arch: calls paint(row, halfWidth).
  function ogive(hw,h,paint){
    const R=hw*1.6,p=Math.sqrt(R*R-(R-hw)*(R-hw));
    for(let j=0;j<h;j++){
      const v=Math.max(0,p-j);
      paint(j,Math.max(0,Math.round(Math.sqrt(R*R-v*v)-(R-hw))));
    }
  }
  function pointed(x,top,hw,h,color){ogive(hw,h,(j,n)=>box(x-n,top+j,n*2+1,1,color));}
  function stained(x,top,hw,h){
    pointed(x,top-2,hw+2,h+3,STONE[0]);pointed(x,top-1,hw+1,h+1,STONE[3]);
    const cols=['#a3473c','#3f6c78','#c9923e','#6f7c43','#6d4a70'];
    ogive(hw,h,(j,n)=>{
      box(x-n,top+j,n*2+1,1,'#241d24');
      for(let i=-n;i<=n;i++)if(i&&j%4!==3){
        const k=cols[Math.floor(noise((x+i)>>1,(top+j)>>2)*5)];
        box(x+i,top+j,1,1,Math.abs(i)<hw*.6&&j%4===1?'#e4b75f':k);
      }
    });
    box(x-hw-2,top+h,hw*2+5,2,STONE[4]);box(x-hw-2,top+h+2,hw*2+5,1,STONE[0]);
  }
  function oakDoor(x,base,hw,h,brick=false){
    const m=brick?BRICK:STONE;
    pointed(x,base-h-3,hw+4,h+3,m[0]);pointed(x,base-h-2,hw+3,h+2,m[3]);
    ogive(hw+3,h+2,(j,n)=>{
      if(j%4===3){box(x-n,base-h-2+j,3,1,m[1]);box(x+n-2,base-h-2+j,3,1,m[1]);}
      else if(j%4===0)box(x-n,base-h-2+j,2,1,m[4]);
    });
    pointed(x,base-h,hw,h,WOOD[0]);
    ogive(hw-1,h-1,(j,n)=>{
      for(let i=-n;i<=n;i++)box(x+i,base-h+1+j,1,1,WOOD[[0,3,2][(i+30)%3]]);
    });
    for(const v of [Math.floor(h*.42),h-5]){
      box(x-hw+1,base-h+v,hw*2-1,2,'#29272b');box(x-hw+2,base-h+v,3,1,'#666361');
    }
    box(x+hw-4,base-Math.floor(h*.42),2,2,'#c2a05a');
    box(x-hw-4,base,hw*2+9,3,STONE[0]);box(x-hw-3,base,hw*2+7,2,STONE[3]);box(x-hw-3,base,hw+2,1,STONE[4]);
  }
  // Hand-made tiles, a tired ridge and colonies of moss. (x,y) is the ridge left.
  function mossRoof(x,y,w,h,slope=4,set=0,lush=5){
    const t=TILES[set],patches=[];
    for(let i=0;i<lush;i++)patches.push([rnd(w),rnd(h+4),5+rnd(w/6),3+rnd(h/3)]);
    const sag=u=>Math.round(Math.sin(Math.PI*u/w)*1.4);
    for(let j=-2;j<=h+2;j++){
      const o=Math.round(slope*(1-Math.max(0,j)/h));
      box(x+o-1,y+j+1,w-2*o+2,1,WOOD[0]);
    }
    for(let v=0,row=0;v<h;v+=4,row++){
      const o=Math.round(slope*(1-v/h));
      for(let u=o-(row%2?3:0);u<w-o;u+=5){
        const l=Math.max(o,u),r=Math.min(w-o,u+5),g=Math.min(4,h-v);
        if(r<=l)continue;
        const m=patches.some(([a,b,p,q])=>((u-a)/p)**2+((v-b)/q)**2<.55+rnd(5)*.12);
        const n=1+rnd(3),yy=y+v+(v<h/2?sag(u):0);
        box(x+l,yy,r-l,g,m?MOSS[1+rnd(2)]:t[n]);
        box(x+l,yy,Math.max(1,r-l-1),1,m?MOSS[2+rnd(2)]:t[n+1]);
        box(x+l,yy+g-1,r-l,1,m?MOSS[0]:t[0]);box(x+r-1,yy+1,1,g-1,m?MOSS[0]:t[1]);
        if(!m&&!rnd(12))box(x+l+1,yy+1,2,1,'#a59b7c');
      }
    }
    // The right-hand end loses the light.
    for(let j=0;j<h;j++){const o=Math.round(slope*(1-j/h));box(x+w-o-5,y+j,5,1,'#1d1a2038');}
    for(let u=slope;u<w-slope;u+=4){
      const n=y-2+sag(u),m=!rnd(3);
      box(x+u,n-1,4,4,WOOD[0]);box(x+u,n-1,3,3,m?MOSS[1]:t[3]);box(x+u,n-1,3,1,m?MOSS[3]:t[4]);
    }
    box(x-1,y+h,w+2,1,t[4]);box(x-1,y+h+1,w+2,2,WOOD[0]);
    for(let u=0;u<w-2;u+=3)if(!rnd(3)){
      box(x+u,y+h-1,3,2,MOSS[1+rnd(2)]);if(!rnd(3))box(x+u+1,y+h+1,1,2+rnd(3),MOSS[1]);
    }
  }
  // Gable end facing the lane. Narrow roof planes frame a timbered triangle.
  function gable(x,y,hw,h,set=0,plane=6){
    const t=TILES[set];
    for(let j=0;j<=h;j++){
      const n=Math.round(hw*j/h);
      box(x-n,y+j,n*2+1,1,j<5?LIME[0]:LIME[2]);
      if(j%3===0&&n>6)box(x-n+4+Math.floor(noise(y+j,x)*n),y+j,4,1,choose([LIME[1],LIME[3]]));
    }
    const half=Math.round(hw*.52),mid=y+Math.round(h*.55);
    beam(x-1,y+4,x-1,y+h-2);beam(x-half,mid,x+half,mid);
    if(h>17){
      beam(x-3,y+h-3,x-Math.round(hw*.6),mid+4,2);beam(x+2,y+h-3,x+Math.round(hw*.6),mid+4,2);
    }
    beam(x-hw,y+h-2,x+hw,y+h-2);
    for(let j=-3;j<=h+2;j++){
      const n=Math.max(0,Math.round(hw*j/h)),v=j+3,m=noise((j>>2)+x,set)<.42;
      for(const s of [-1,1]){
        const u=s<0?x-n-plane:x+n+1,course=v%4===3?0:v%4===0?1:2;
        box(u-(s<0?1:0),y+j,plane+1,1,WOOD[0]);
        box(u,y+j,plane,1,m?MOSS[[0,s<0?3:2,s<0?2:1][course]]:t[[0,s<0?4:3,s<0?3:2][course]]);
        // Barge board along the inside edge.
        if(j>2)box(s<0?x-n:x+n,y+j,1,1,s<0?WOOD[3]:WOOD[1]);
      }
    }
    box(x-plane+1,y-4,plane*2-1,2,WOOD[0]);box(x-plane+2,y-4,plane*2-4,1,MOSS[2]);
    box(x-1,y-8,3,5,WOOD[0]);box(x,y-8,1,4,WOOD[3]);
  }
  function stack(x,y,h){
    masonry(x-5,y-h,10,h);box(x-6,y-h,1,h,STONE[0]);box(x+4,y-h,1,h,STONE[0]);
    box(x-7,y-h-3,13,4,STONE[0]);box(x-6,y-h-3,11,2,STONE[3]);
    for(const u of [-4,1]){box(x+u,y-h-7,4,5,BRICK[0]);box(x+u,y-h-6,2,4,BRICK[3]);}
    motion.push(['smoke',x,y-h-7,rnd(50)*.1]);
  }
  function ivy(x,y,w,h){
    // Each stem climbs from the soil, thinning as it reaches the light.
    for(let k=0;k<w/3;k++){
      let u=x+rnd(w);const top=Math.floor(h*(.45+rnd(55)/100));
      for(let j=0;j<top;j+=2){
        u=Math.max(x,Math.min(x+w-3,u+rnd(3)-1));const v=y-j;
        box(u-1,v-1,4,3,'#29372a');box(u,v-1,2+rnd(2),2,choose([MOSS[1],'#476038','#5c7541']));
        if(!rnd(3))box(u,v-1,1,1,'#8ea05a');
      }
    }
  }
  function barrel(x,y){
    box(x-5,y-11,10,11,WOOD[0]);box(x-4,y-11,8,10,WOOD[2]);box(x-4,y-11,2,10,WOOD[3]);box(x+2,y-11,2,10,WOOD[1]);
    box(x-5,y-9,10,1,'#6e6b64');box(x-5,y-4,10,1,'#6e6b64');box(x-4,y-12,8,2,WOOD[0]);box(x-3,y-12,6,1,'#5d747a');
  }
  function logs(x,y){
    for(let j=0;j<3;j++)for(let i=0;i<4-j;i++){
      const u=x+i*5+j*2,v=y-5-j*4;
      box(u,v,5,5,WOOD[0]);box(u+1,v,3,4,'#8d7050');box(u+1,v+1,2,2,'#ab8c62');box(u+2,v+2,1,1,WOOD[1]);
    }
  }
  const RAVEN=[
    '......####...','.....######..','....###o####.','....########.','...######.###',
    '..#######...#','.########....','.#######.....','########.....','#######......',
    '######.......','###..#.#.....','##..##.##....'];
  function ravenSeal(x,y,r){
    oval(x,y,r+2,r+2,STONE[0]);oval(x,y,r+1,r+1,STONE[2]);oval(x-1,y-1,r,r,STONE[4]);
    oval(x,y,r-1,r-1,'#4a3b22');oval(x,y,r-2,r-2,'#c9a95d');oval(x-1,y-1,r-3,r-3,'#dcc686');
    RAVEN.forEach((row,j)=>[...row].forEach((v,i)=>{
      if(v!=='.')box(x-6+i,y-6+j,1,1,v==='o'?'#e8ddb4':i<4&&j>5&&(i+j)%3===0?'#4b5061':'#17161e');
    }));
  }
  function tribunal(x,y){
    const base=y-6;
    // High wing on the west side, council hall on the east.
    stack(x+45,y-84,17);
    masonry(x-10,y-39,67,34);
    storey(x-11,y-66,69,28,[0,0,0,1]);
    for(const u of [27])stained(x+u,y-60,5,15);
    mossRoof(x-14,y-93,75,28,5,1,8);
    storey(x+17,y-84,16,14,[0]);gable(x+25,y-94,7,11,1,4);lattice(x+25,y-76,6,6);
    masonry(x-54,y-39,46,34);
    storey(x-56,y-62,49,24,[1,0,1]);
    storey(x-55,y-84,47,23,[4,0,2]);
    stained(x-32,y-79,4,13);
    lattice(x-32,y-50,8,10);
    gable(x-31,y-115,25,31,1,5);
    // Oculus high in the wing's gable.
    oval(x-31,y-95,6,6,WOOD[0]);oval(x-31,y-95,5,5,STONE[3]);oval(x-31,y-95,3,3,'#c98f45');
    box(x-31,y-98,1,7,WOOD[0]);box(x-34,y-95,7,1,WOOD[0]);
    // Buttresses carry the jetty.
    for(const u of [-57,51]){
      masonry(x+u,y-31,7,27);box(x+u-1,y-32,9,3,STONE[0]);box(x+u-1,y-33,8,2,STONE[4]);
      masonry(x+u-1,y-14,9,10);box(x+u-1,y-15,8,1,STONE[4]);
    }
    lattice(x-31,y-19,11,14,false,true);lattice(x+31,y-19,11,14,false,true);
    for(const u of [-43,-19,19,43])beam(x+u,y-29,x+u+(u<0?-3:3),y-38,2);
    // Frontispiece, carved around the seal of the raven.
    masonry(x-14,y-58,29,54);
    box(x-15,y-58,1,54,STONE[0]);box(x+15,y-58,1,54,STONE[0]);
    for(let j=0;j<16;j++){
      const n=Math.round(j*1.12);
      box(x-n-2,y-74+j,n*2+5,1,STONE[0]);box(x-n-1,y-74+j,n*2+3,1,STONE[4]);
      if(j>3)box(x-n+2,y-74+j,n*2-3,1,j%4===3?STONE[1]:STONE[2]);
    }
    box(x-17,y-59,35,3,STONE[0]);box(x-17,y-60,34,2,STONE[4]);
    box(x-1,y-79,3,6,STONE[0]);box(x,y-79,1,5,STONE[4]);box(x-2,y-77,5,1,STONE[3]);
    ravenSeal(x,y-46,10);
    oakDoor(x,base,8,24);
    for(let i=0;i<2;i++){
      box(x-15-i*4,y-5+i*3,31+i*8,3,STONE[0]);box(x-14-i*4,y-5+i*3,29+i*8,2,STONE[3]);
      box(x-14-i*4,y-5+i*3,16,1,STONE[4]);
    }
    ivy(x+44,y-5,11,49);ivy(x-55,y-5,6,27);
  }
  function brickwork(x,y,w,h,lit=0,small=false){
    box(x,y,w,h,BRICK[0]);
    for(let j=0;j<h;j+=3)for(let u=(j/3)%2?-2:0;u<w;u+=small?4:6){
      const l=Math.max(0,u),r=Math.min(w,u+(small?3:5));
      if(r<=l)continue;
      const n=Math.max(1,Math.min(4,2+lit+(rnd(4)===0?1:0)-(rnd(5)===0?1:0)));
      box(x+l,y+j,r-l,Math.min(2,h-j),BRICK[n]);
      if(!rnd(3))box(x+l,y+j,Math.max(1,r-l-1),1,BRICK[Math.min(4,n+1)]);
    }
  }
  function belltower(x,y){
    // Rows are measured from the top of the map: nothing is allowed above it.
    const Y=v=>y-120+v;
    for(const s of [-1,1]){
      const l=s<0?x-57:x+20;
      masonry(l,Y(91),37,24);
      storey(l,Y(82),37,13,[1,1]);
      mossRoof(l-3,Y(62),43,20,3,0,6);
      lattice(x+s*32,Y(103),8,11,false,true);
      if(s<0)logs(l-1,Y(116));else barrel(l+34,Y(116));
    }
    // An octagonal shaft: lit cant, broad face, shadowed cant.
    brickwork(x-23,Y(34),8,82,1,true);brickwork(x+16,Y(34),8,82,-1,true);brickwork(x-15,Y(34),31,82);
    box(x-24,Y(34),1,82,BRICK[0]);box(x+24,Y(34),1,82,BRICK[0]);
    for(const u of [-15,15]){
      box(x+u,Y(34),1,82,BRICK[0]);box(x+u-(u>0?2:-1),Y(34),2,82,u<0?BRICK[4]:BRICK[1]);
    }
    // Old limewash, faded to bone and verdigris around the bell arch.
    for(let j=62;j<89;j+=3)for(let u=-13+(j%2)*2;u<11;u+=6){
      if(!rnd(5))continue;
      box(x+u,Y(j),Math.min(5,13-u),2,choose(j<78?['#b8ab8d','#a99b80','#c5b999','#9b826b']:['#829587','#96a18c','#6e8a80','#a1a48b']));
      if(!rnd(3))box(x+u,Y(j),2,1,'#cdc4a6');
    }
    // Rosette, eight stone petals in a double brick ring.
    const ry=Y(46);
    oval(x,ry,10,10,BRICK[0]);oval(x,ry,9,9,BRICK[4]);
    for(let i=0;i<20;i++){
      const a=i*Math.PI/10;box(x+Math.round(Math.cos(a)*8),ry+Math.round(Math.sin(a)*8),1,1,BRICK[1]);
    }
    oval(x,ry,7,7,BRICK[0]);oval(x,ry,6,6,'#211b22');
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      line(x,ry,x+Math.round(Math.cos(a+.39)*6),ry+Math.round(Math.sin(a+.39)*6),'#a99c84');
      box(x+Math.round(Math.cos(a)*4),ry+Math.round(Math.sin(a)*4),1,1,'#d89a4b');
    }
    oval(x,ry,1,1,'#d2c5a6');
    // Pierced stone frieze.
    box(x-24,Y(57),49,2,BRICK[0]);box(x-23,Y(56),47,1,BRICK[4]);
    for(let i=-14;i<=10;i+=6){
      box(x+i,Y(58),5,1,'#d1c6a8');box(x+i,Y(59),1,3,'#b5a98d');box(x+i+4,Y(59),1,3,'#8c826f');
      box(x+i+2,Y(56),1,2,'#d1c6a8');box(x+i+1,Y(59),3,2,'#3c2a29');
    }
    // Bell opening.
    const by=Y(63);
    pointed(x,by-3,11,30,'#334642');pointed(x,by-2,10,28,'#8fa093');pointed(x,by-1,9,27,'#5b7168');
    pointed(x,by,8,25,'#1a171e');
    box(x-7,by+7,15,2,WOOD[1]);box(x-7,by+7,15,1,WOOD[3]);
    box(x-1,by+5,3,5,'#80602f');
    [1,3,3,4,4,4,4,5,5,6,7,7].forEach((n,j)=>{
      box(x-n,by+10+j,n*2+1,1,'#51331f');box(x-n+1,by+10+j,n*2-1,1,j>9?'#e4b54e':'#c88b30');
      box(x-n+1,by+10+j,Math.max(1,Math.floor(n*.55)),1,'#f6dd86');box(x+n-1,by+10+j,1,1,'#89552a');
    });
    box(x-5,by+19,11,1,'#89552a');box(x-1,by+22,3,2,'#c88b30');
    box(x-11,by+25,23,2,'#334642');box(x-11,by+24,22,2,'#a4ad98');
    motion.push(['shine',x-3,by+14,1]);
    // Corbel table and parapet.
    box(x-24,Y(33),49,2,BRICK[0]);
    for(let i=-24;i<24;i+=6){
      box(x+i,Y(30),5,5,BRICK[3]);box(x+i+1,Y(32),3,4,BRICK[0]);box(x+i,Y(30),4,1,BRICK[4]);
    }
    box(x-27,Y(26),55,5,BRICK[0]);box(x-26,Y(26),53,3,BRICK[3]);box(x-26,Y(26),40,1,BRICK[4]);
    brickwork(x-24,Y(20),49,6);
    // Self-sown tree: grey boughs and sparse wet leaves.
    for(const [u,v,d] of [[-13,7,2],[-7,3,2],[0,2,2],[8,4,2],[14,8,2],[-18,13,1],[19,12,1]])
      line(x+Math.round(u/2.5),Y(23),x+u,Y(v),'#5c4d3f',d>1&&u%2===0?2:1);
    for(const [u,v,r] of [[-15,11,5],[-8,7,5],[0,6,5],[8,8,5],[15,12,4],[-10,16,5],[0,14,6],[10,17,5]]){
      for(let i=0;i<20;i++){
        const a=rnd(63)/10,q=r*Math.sqrt(rnd(100)/100);
        const m=x+u+Math.round(Math.cos(a)*q*1.25),n=Math.max(Y(2),Y(v)+Math.round(Math.sin(a)*q));
        box(m,n,2,2,'#2f3f2b');box(m,n,2,1,choose(['#4d6638','#627d43','#7d934f','#9ba95d']));
      }
    }
    // Broken corner pinnacles stand in front of the foliage.
    for(const [u,t,w] of [[-24,9,6],[-13,16,4],[10,17,4],[19,11,6]]){
      brickwork(x+u,Y(t),w,28-t,u<0?1:0,true);box(x+u-1,Y(t),1,28-t,BRICK[0]);box(x+u+w,Y(t),1,28-t,BRICK[0]);
      box(x+u-1,Y(t+6),w+2,2,BRICK[0]);box(x+u-1,Y(t+6),w+1,1,BRICK[4]);
      box(x+u,Y(t-2),w-2,2,BRICK[3]);box(x+u,Y(t-2),2,1,MOSS[2]);
    }
    for(let i=-22;i<22;i+=3)if(!rnd(2)){
      const n=2+rnd(8);box(x+i,Y(25),2,n,'#34472f');box(x+i,Y(25),1,n-1,MOSS[2]);
    }
    // Lower stage and south door.
    box(x-24,Y(90),49,2,BRICK[0]);box(x-23,Y(89),47,1,BRICK[4]);
    masonry(x-25,Y(109),51,8);
    oakDoor(x,Y(115),6,20,true);
    ivy(x-24,Y(115),10,55);ivy(x+15,Y(115),9,34);
  }
  function townhouse(x,y){
    // Every floor leans a little farther over the street.
    stack(x+24,y-61,22);
    masonry(x-29,y-32,58,27);
    storey(x-31,y-50,62,20,[1,0,1]);
    lattice(x,y-42,8,9);
    mossRoof(x-35,y-67,70,18,5,0,7);
    storey(x-19,y-60,38,11,[0]);
    gable(x,y-86,21,27,0,6);lattice(x,y-64,8,7);
    lattice(x-19,y-19,8,12);lattice(x+19,y-19,8,12);
    oakDoor(x,y-6,6,20);
    ivy(x-30,y-5,6,44);barrel(x+32,y-3);
  }
  function judgeHouse(x,y){
    // An L-shaped house with a gable towards the lane.
    stack(x+34,y-55,14);
    masonry(x-43,y-31,87,26);
    storey(x-45,y-46,91,16,[1,1,0,1,1]);
    mossRoof(x-48,y-66,96,20,6,2,10);
    storey(x-41,y-48,40,18,[1,0,1]);
    gable(x-21,y-69,20,22,2,5);lattice(x-21,y-41,7,8);
    storey(x+15,y-57,16,11,[0]);gable(x+23,y-66,7,9,2,4);lattice(x+23,y-51,6,5);
    for(const s of [-1,1])lattice(x+s*21,y-19,10,11,true);
    for(const u of [-41,40])beam(x+u,y-22,x+u+(u<0?-3:3),y-30,2);
    oakDoor(x,y-6,6,20);
    logs(x+28,y-3);ivy(x-43,y-5,7,32);
  }
  function cottage(x,y){
    // Low herbalist's cottage, half sunk beneath its enormous mossy roof.
    stack(x-33,y-49,17);
    storey(x-42,y-31,84,26,[1,0,0,0,1]);
    masonry(x-42,y-12,84,8);
    mossRoof(x-47,y-60,94,30,9,0,17);
    for(const s of [-1,1]){
      storey(x+s*22-8,y-48,16,12,[0]);gable(x+s*22,y-56,8,10,0,4);lattice(x+s*22,y-41,7,6);
    }
    for(const s of [-1,1])lattice(x+s*21,y-18,9,10,true);
    oakDoor(x,y-6,6,20);
    ivy(x+32,y-5,10,38);barrel(x-38,y-3);
    // Bundles of drying herbs under the eave.
    for(const u of [-35,-31,31,35]){box(x+u,y-28,1,3,WOOD[3]);box(x+u-1,y-25,3,5,MOSS[1]);box(x+u-1,y-25,1,4,MOSS[3]);}
  }
  function mill(x,y){
    stack(x-24,y-58,13);
    masonry(x-33,y-34,67,30);
    // Quoins of brick and pale stone, as on the old river mill.
    for(const u of [-33,29])for(let j=0;j<27;j+=5){
      box(x+u,y-33+j,5,4,j%2?BRICK[2]:STONE[3]);box(x+u,y-33+j,4,1,j%2?BRICK[4]:STONE[4]);
    }
    brickwork(x-34,y-35,69,3);
    storey(x-34,y-52,69,18,[1,1,0,1,1]);
    lattice(x,y-43,8,8);
    mossRoof(x-37,y-74,74,22,3,0,14);
    storey(x-9,y-66,18,12,[0]);gable(x,y-75,9,11,0,4);lattice(x,y-59,7,6);
    for(const s of [-1,1]){
      const u=x+s*19;
      pointed(u,y-31,8,18,BRICK[0]);pointed(u,y-30,7,17,BRICK[4]);
      ogive(7,17,(j,n)=>{if(j%3===2)box(u-n,y-30+j,n*2+1,1,BRICK[1]);});
      lattice(u,y-17,8,11);
    }
    oakDoor(x,y-6,6,20,true);
    // Flour sacks beside the door.
    for(const [u,v] of [[25,0],[31,-1]]){
      box(x+u-3,y-12+v,7,9,WOOD[0]);box(x+u-2,y-11+v,5,7,LIME[2]);box(x+u-2,y-11+v,2,6,LIME[3]);
      box(x+u-1,y-13+v,3,2,LIME[1]);
    }
    ivy(x-33,y-5,6,30);
  }
  function millrace(){
    // Axle and launder cross behind the lamp to a wheel wholly over the river.
    const x=594,y=411;
    masonry(573,394,7,38);box(572,393,1,39,STONE[0]);box(580,393,1,39,STONE[0]);
    box(572,391,9,3,STONE[0]);box(572,391,8,2,STONE[4]);
    masonry(609,404,7,28);box(608,402,9,3,STONE[0]);box(608,402,8,2,STONE[4]);
    beam(550,409,x+17,409,4);
    beam(554,392,554,428,3);
    beam(548,387,586,389,4);box(549,387,37,1,'#8ca6a4');box(549,388,37,1,'#4d6e70');
    motion.push(['wheel',x,y,0]);
  }
  function waterwheel(x,y,t){
    const r=17,spin=t*.7;
    const dot=(a,q,w,color)=>box(x+Math.round(Math.cos(a)*q),y+Math.round(Math.sin(a)*q),w,w,color);
    oval(x,y,r-3,r-3,'#17212570');
    for(let i=0;i<12;i++){
      const a=spin+i*Math.PI/6,u=Math.cos(a),v=Math.sin(a);
      const x1=x+Math.round(u*(r-3)),y1=y+Math.round(v*(r-3)),x2=x+Math.round(u*(r+1)),y2=y+Math.round(v*(r+1));
      line(x1,y1,x2,y2,WOOD[0],3);line(x1,y1,x2,y2,WOOD[3]);
      if(i%2===0)line(x,y,x1,y1,WOOD[2],2);
    }
    for(let i=0;i<96;i++){const a=i*Math.PI/48;dot(a,r-1,2,WOOD[0]);dot(a,r-4,1,WOOD[0]);}
    for(let i=0;i<96;i++){
      const a=i*Math.PI/48;dot(a,r-2,1,i<50?WOOD[2]:WOOD[3]);dot(a,r-3,1,i%8?WOOD[2]:'#6f716b');
    }
    oval(x,y,3,3,WOOD[0]);oval(x,y,2,2,'#77736a');box(x-1,y-1,1,1,'#b2ab99');
    // Falling water and the churn at the foot.
    for(let i=0;i<9;i++){
      const q=(t*1.9+i/9)%1,f=(t*.8+i*.37)%1;
      box(x-7-Math.round(q*12),y-21+Math.round(q*q*36),2,3,i%2?'#a9c0ba':'#6f9695');
      box(x-15+i*4+Math.round(Math.sin(t*3+i)*2),y+17+i%3-Math.round(f*2),3,1,f<.6?'#c3d1c6':'#7c9c98');
    }
  }
  function village({x,y,type}){
    if(type==='castle')(y===120?belltower:tribunal)(x,y);
    else if(y===168)townhouse(x,y);
    else if(y===360)cottage(x,y);
    else (x>400?mill:judgeHouse)(x,y);
  }
  function well(x,y,t){
    // Fieldstone parapet around still, rain-dark water.
    const top=y-13,dip=Math.round(Math.sin(t*.9)*2),sway=Math.round(Math.sin(t*1.3));
    oval(x,y-1,18,5,shade);
    oval(x,y-6,17,7,STONE[0]);box(x-17,top,35,7,STONE[0]);
    for(let row=0;row<2;row++)for(let i=-3;i<=3;i++){
      const u=x+i*5-2+(row?2:0),v=top+5+row*5-Math.round(Math.abs(i)*.8),n=1+((i*7+row*3+30)%3);
      if(Math.abs(u+2-x)>15)continue;
      box(u,v,4,4,STONE[n]);box(u,v,3,1,STONE[n+1]);
      if((i+row+9)%3===0)box(u,v+3,3,1,MOSS[2]);
    }
    oval(x,top,17,7,STONE[0]);
    for(let i=0;i<18;i++){
      const a=i*Math.PI/9,u=x+Math.round(Math.cos(a)*14),v=top+Math.round(Math.sin(a)*5),n=2+(i*5)%3;
      box(u-2,v-1,5,4,STONE[0]);box(u-2,v-1,4,3,STONE[n]);box(u-2,v-1,3,1,STONE[4]);
      if(i%4===1)box(u-2,v+1,3,1,MOSS[2]);
    }
    oval(x,top,11,4,'#141c22');oval(x,top+1,10,3,'#2c4247');
    box(x-6,top+2,8,1,'#7e9896');box(x+1,top,5,1,'#546f71');
    // Heavy yoke, iron pulley and a hanging bucket.
    beam(x-16,y-42,x-16,y-13,4);beam(x+13,y-42,x+13,y-13,4);
    beam(x-13,y-33,x-6,y-40,2);beam(x+11,y-33,x+5,y-40,2);
    beam(x-19,y-46,x+19,y-44,5);box(x-18,y-46,8,1,MOSS[2]);box(x-3,y-45,9,1,MOSS[2]);
    oval(x,y-38,4,4,'#201f22');oval(x,y-38,3,3,'#777267');oval(x,y-38,1,1,'#201f22');
    box(x+Math.round(Math.cos(t*.9)*2),y-38+Math.round(Math.sin(t*.9)*2),1,1,'#c0b69b');
    const bx=x-3+sway,b=y-29+dip;
    line(x-3,y-38,bx,b,'#ab946a');line(x+3,y-38,x+12,y-20,'#8c7752');box(x+11,y-21,6,3,'#ab946a');box(x+11,y-20,6,1,'#6f5d41');
    line(bx,b,bx-4,b+4,WOOD[3]);line(bx,b,bx+4,b+4,WOOD[3]);
    box(bx-5,b+4,11,3,WOOD[0]);box(bx-4,b+4,9,1,'#6d8584');
    for(let j=0;j<7;j++){
      const n=j<4?4:3;box(bx-n-1,b+6+j,n*2+3,1,WOOD[0]);
      for(let i=-n;i<=n;i++)box(bx+i,b+6+j,1,1,j===1||j===5?'#817d70':WOOD[i<-1?3:(i+8)%3?2:1]);
    }
  }
  function shrine(x,y,id,on){
    oval(x,y-2,14,4,shade);
    masonry(x-12,y-7,25,7);box(x-13,y-8,27,2,STONE[0]);box(x-13,y-9,26,2,STONE[4]);
    masonry(x-10,y-27,21,18);
    for(const s of [-1,1])beam(x+s*11-1,y-27,x+s*11-1,y-9);
    mossRoof(x-14,y-37,29,11,8,1,4);
    box(x-1,y-44,3,6,STONE[0]);box(x,y-43,1,5,STONE[4]);box(x-2,y-42,5,1,STONE[3]);
    banner(x,y-17,id,on);
    if(on){
      mist(x,y-15,18,'#70fff045');diamond(x,y-29,6,6,'#11475c');
      line(x-3,y-29,x-1,y-27,'#91fff7',2);line(x-1,y-27,x+2,y-31,'#91fff7',2);
    }
  }
  const DAMP=[
    ['#1e5a38','#2e7e48','#44a456','#64c668','#8ee27e','#c0f69e'],
    ['#24663c','#388e4c','#54b65c','#78d66c','#a4ec84','#d4faaa'],
    ['#6e2c64','#a8448e','#da64b4','#f88cd2','#ffb6e8','#ffe2f6'],
    ['#1a4c44','#286c58','#3c906c','#58b47e','#80d494','#b2eeac']
  ];
  function oldTree(x,y){
    x+=rnd(5)-2;y+=rnd(2)-1;
    const roll=rnd(12),k=roll<4?0:roll<7?1:roll<10?2:3,g=DAMP[k];
    oval(x+2,y-2,15,4,shade);
    if(k===3){
      // A ragged spruce, each bough drooping under rain.
      box(x-2,y-9,5,9,WOOD[0]);box(x-1,y-9,2,8,WOOD[2]);
      for(let j=0;j<40;j++){
        const tier=j%9,w=Math.max(1,Math.round((1.5+j*.32)*(.62+tier*.055)))+rnd(2),v=y-46+j;
        box(x-w-1,v,w*2+3,1,g[0]);box(x-w,v,w*2+1,1,g[1]);box(x-w,v,w+1,1,g[2]);
        for(let i=0;i<w/3;i++)box(x-w+rnd(w*2),v,2,1,g[2+rnd(tier<3?1:3)]);
        if(tier===8)for(let i=-w;i<w;i+=3)box(x+i,v+1,2,2+rnd(2),g[rnd(2)]);
      }
      return;
    }
    // Leaning trunk, exposed roots and mossy north side.
    const lean=rnd(5)-2;
    for(let j=0;j<21;j++){
      const w=j>17?6:j>14?4:3,u=x+Math.round(lean*(1-j/20));
      box(u-w,y-21+j,w*2+1,1,WOOD[0]);box(u-w+1,y-21+j,w*2-1,1,WOOD[1]);
      box(u-w+1,y-21+j,2,1,noise(x,j)<.4?MOSS[1]:WOOD[3]);box(u+1,y-21+j,1,1,WOOD[2]);
    }
    const crown=[];
    for(let i=0;i<9;i++){
      const a=i*2.4+rnd(8)*.1,q=i<2?3:9+rnd(4);
      crown.push([lean+Math.round(Math.cos(a)*q),-28+Math.round(Math.sin(a)*q*.75),6+rnd(3),4+rnd(3)]);
    }
    crown.sort((a,b)=>b[1]-a[1]);
    for(const [u,v,w,h] of crown)oval(x+u,y+v+1,w+1,h+1,g[0]);
    for(const [u,v,w,h] of crown){
      oval(x+u,y+v,w,h,g[1]);oval(x+u-1,y+v-1,w-2,h-1,g[2]);
      const light=v<-29?1:0;
      for(let j=0;j<24;j++){
        const a=rnd(63)/10,q=Math.sqrt(rnd(100)/100);
        const m=Math.round(Math.cos(a)*q*(w+1)),n=Math.round(Math.sin(a)*q*(h+1));
        const l=Math.max(1,Math.min(5,2+light+(n<0?1:0)+(m<0?1:0)-rnd(3)));
        box(x+u+m,y+v+n,2,1,g[l]);if(!rnd(3))box(x+u+m+1,y+v+n+1,2,1,g[l-1]);
      }
    }
    // Loose leaves break the silhouette.
    for(let i=0;i<18;i++){
      const a=i*.35,m=x+lean+Math.round(Math.cos(a)*(15+rnd(3))),n=y-28+Math.round(Math.sin(a)*(11+rnd(3)));
      box(m,n,2,2,g[0]);box(m,n,2,1,g[1+rnd(3)]);
    }
    if(!rnd(4))motion.push(['leaf',x,y-32,g[4],rnd(12)]);
  }
  function reeds(x,y){
    for(let i=0;i<7;i++){
      const u=x-7+rnd(15),h=5+rnd(9),n=y+rnd(5);
      box(u-1,n,4,1,'#91a39a55');line(u,n,u+rnd(3)-1,n-h,choose(['#46522f','#67703d','#7e8248']));
      if(!rnd(3)){box(u-1,n-h-3,2,4,'#573d2c');box(u-1,n-h-3,1,3,'#80603d');}
    }
  }
  const canopies = [
    ['#214959','#236550','#3c9255','#6bbb57','#a5d957','#d8ec73'],
    ['#2f3448','#336447','#65904d','#90b54c','#c3d158','#e9e982'],
    ['#282144','#632b63','#a2377c','#db509b','#ff84b4','#ffc0ca'],
    ['#303358','#393a92','#435fc5','#588de3','#6adbe7','#a1fff0'],
    ['#543541','#8c4436','#bb5830','#eb7a35','#ffb844','#ffe479'],
    ['#353947','#3b6253','#5b8847','#84ae4b','#b6cb57','#eef277'],
    ['#434a78','#546ba4','#679ece','#85cdda','#a7ebdf','#e3fde3'],
    ['#5b457a','#965994','#cc82a5','#f6a4b7','#ffced2','#ffefda']
  ];
  function tree(x,y){
    if(zone===2){oldTree(x,y);return;}
    x+=rnd(5)-2;y+=rnd(2)-1;
    const k=zone===0?rnd(2):zone===1?2+rnd(2):zone===2?(!rnd(3)?4:5):6+rnd(2);
    const colors=canopies[k],a=colors[0],h=1+rnd(6);
    oval(x,y-2,14,4,shade);oval(x+2,y,10,2,shade);
    for(const d of [-1,1]){
      line(x,y-5,x+d*6,y-2,a,3);line(x,y-12,x+d*8,y-18,a,2);
    }
    frame(x-4,y-15,9,15,a,'#7f5141',1);box(x-3,y-10,2,8,'#be7944');box(x+1,y-6,1,6,'#513741');
    // Pines and round canopies share lighting but have distinct silhouettes.
    if((k===5 || k===0 || k===6)&&rnd(4)===0){
      for(let j=0;j<3;j++){
        const z=y-10-10*j,r=16-3*j;
        oval(x,z,r,4,a);
        for(let i=0;i<r+5;i++){
          const w=Math.ceil(r*(1-i/(r+5)));
          box(x-w-1,z-i,2*w+3,1,a);
          box(x-w,z-i,w*2+1,1,colors[1+Math.floor(j/2)]);
          box(x-w,z-i,w+1,1,colors[2+Math.floor(j/2)]);
          box(x-w,z-i,Math.min(w,4),1,colors[3]);
          if(i%3===0)box(x-w+1,z-i,3+rnd(3),1,colors[4]);
          for(let t=0;t<3;t++)box(x-w+rnd(2*w),z-i,2,1,colors[1+rnd(3)]);
        }
      }
      return;
    }
    // Overlapping groups of leaves. Backlit rim plus little paired highlights.
    const clumps=[
      [0,-15,11,7,1],[-9,-17,7,6,1],[9,-18,7,6,1],
      [-9,-22,8,7,2],[8,-23,8,7,2],[0,-19,8,7,2],
      [-5,-29,8,6,3],[6,-28,7,7,3],[0,-32,7,6,3]
    ];
    for(const [u,v,w,r,level] of clumps){
      const tx=x+u,ty=y+v-h;
      oval(tx,ty,w+1,r+1,a);oval(tx,ty,w,r,colors[level]);
      oval(tx-1,ty-2,w-1,r-2,colors[level+1]);
      box(tx-w+1,ty+r-2,3,1,colors[level]);
      for(let j=0;j<7;j++){
        const mx=tx-w+2+rnd(w*2-5),ny=ty-3+rnd(r);
        const leaf=colors[Math.min(5,level+(ny<ty-1?2:1))];
        box(mx,ny,2,1,leaf);box(mx+2,ny-1,1,1,leaf);
        if(!rnd(2))box(mx-1,ny+2,3,2,colors[level]);
      }
    }
    for(let i=0;i<13;i++){
      const tx=x-10+rnd(20),ty=y-28+rnd(11)-h;
      const l=choose([colors[2],colors[3],colors[4]]);
      box(tx,ty,3,2,l);box(tx+2,ty-1,2,2,l);
    }
    if(k===2||k===4||k===7)for(let i=0;i<12;i++){
      const tx=x-11+rnd(22),ty=y-33+rnd(18)-h;
      box(tx,ty,2,2,colors[5]);box(tx+2,ty+1,1,1,cream);
    }
    if(zone===1) {
      frame(x-12,y-2,25,5,ink,'#555984');box(x-10,y,21,1,k===3?'#55f9e9':'#ff79be');
    }
    if(!rnd(4))motion.push(['leaf',x,y-32,colors[4],rnd(12)]);
  }
  function prop({x,y,type}){
    const [a,b,d,e,f]=P.bricks;
    if(type==='flowers'){
      if(zone===1) {
        frame(x-11,y-9,22,6,ink,'#637595');
        for(let i=-9;i<10;i+=3)box(x+i,y-8,2,4,choose(['#db76f1','#76faff']));
        return;
      }
      for(let i=0;i<14;i++){
        const u=x+rnd(21)-10,n=y-1-rnd(9),z=zone===2?choose(['#95768e','#c8bfa0','#7c7794','#a88c4e']):choose(['#ff8b89','#ffdf55','#fffdf0']);
        box(u,n,1,3,P.grass[5]);box(u+1,n+1,2,1,P.grass[3]);box(u-2,n,2,1,P.grass[3]);
        box(u-1,n-3,3,3,z);box(u,n-4,1,5,z);box(u,n-2,1,1,'#a55b3a');
      }
      return;
    }
    oval(x,y-1,type==='boxes'?10:7,2,shade);
    if(type==='boxes'){
      const m=x-9;
      frame(m,y-16,18,16,a,b);
      frame(m+1,y-15,16,5,e,d);
      line(m+2,y-14,m+5,y-15,f);line(m+5,y-12,m+12,y-15,e);
      frame(m+2,y-10,14,9,e,b);
      line(m+3,y-3,m+13,y-9,d,2);line(m+3,y-9,m+13,y-3,d,2);
      box(m+1,y-10,16,1,f);
      return;
    }
    if(type==='flag') {
      frame(x-2,y-29,4,29,a,e);
      frame(x-4,y-4,8,4,a,d);
      diamond(x,y-30,2,4,f);
      const flag=['#ad373d','#a22495','#443c4c','#488ccc'][zone];
      for(let i=0;i<13;i++){
        const j=Math.floor(i*.25);
        box(x+2+i,y-25+j,1,15-j*2,a);box(x+2+i,y-24+j,1,13-j*2,flag);
        box(x+2+i,y-24+j,1,1,e);
      }
      diamond(x+7,y-18,3,4,f);
      return;
    }
    if(type==='lamp') {
      const night=zone===1,sky=zone===3;
      frame(x-3,y-6,7,6,a,b);frame(x-2,y-25,5,22,a,sky?cream:d);
      box(x-1,y-23,1,18,f);box(x-4,y-8,9,3,a);box(x-3,y-7,7,1,e);
      if(sky){
        frame(x-5,y-19,11,5,a,f);frame(x-4,y-20,9,3,b,cream);
        diamond(x,y-26,5,8,a);diamond(x,y-26,4,7,'#3bbad1');diamond(x,y-26,2,5,'#b3ffea');
      }else{
        const col=night?'#61fff4':cream;
        frame(x-5,y-28,11,11,a,night?'#2176c0':brass);
        box(x-3,y-27,7,8,col);box(x-2,y-25,3,6,'#fffada');
        box(x-6,y-29,13,3,a);box(x-4,y-31,9,3,b);box(x-2,y-33,5,3,e);
        box(x-4,y-29,9,1,e);box(x,y-27,1,9,a);box(x-4,y-18,9,2,e);
      }
      if(night)mist(x,y-23,28,'#4ef5f488');
      else mist(x,y-23,15,'#ffec7166');
      motion.push(['shine',x,y-22,zone]);
    }
  }
  function banner(x,y,id,on){
    const deep=['#ab3834','#31599b','#236360'][id],
      light=on?'#76fff5':['#fd8053','#65b9f4','#74bd67'][id],
      bg=on?'#197f84':deep,edge=on?'#45e0eb':gold;
    // The seal, blades and foliage each have a distinct silhouette.
    diamond(x,y,10,12,ink);diamond(x,y,9,11,edge);diamond(x,y,8,10,bg);
    if(id===0){
      diamond(x,y-2,3,6,light);diamond(x-2,y+2,3,4,cream);diamond(x+2,y+1,2,4,cream);
      diamond(x,y+3,2,3,gold);
    }else if(id===1){
      line(x-3,y+4,x+3,y-4,cream,2);line(x-4,y-4,x+3,y+4,cream,2);
      box(x-3,y+3,7,2,light);diamond(x,y-1,2,2,edge);
    }else{
      diamond(x,y-3,2,4,cream);diamond(x-3,y,2,3,light);diamond(x+3,y,2,3,light);
      line(x-3,y,x,y+3,cream);line(x+3,y,x,y+3,cream);box(x,y+1,1,5,cream);
    }
  }
  function gym(x,y,id,on){
    if(zone===2){shrine(x,y,id,on);return;}
    const [a,b,d,e,f]=P.bricks;
    const glow=on?'#7efff4':gold;
    oval(x,y-2,14,4,shade);
    frame(x-13,y-5,27,5,a,d);box(x-11,y-4,23,1,f);
    frame(x-10,y-21,21,17,a,b);
    for(const s of [-1,1]){
      frame(x+s*10-2,y-24,5,21,a,d);
      box(x+s*10-1,y-22,1,16,e);
      frame(x+s*10-3,y-9,7,4,a,e);
      box(x+s*10-1,y-17,2,6,on?'#94fffb':f);
    }
    if(zone===1){
      frame(x-14,y-31,29,10,a,'#322351');
      box(x-13,y-29,27,2,on?'#60fff6':'#fa5ea9');
      box(x-11,y-24,23,1,on?'#60fff6':'#fa5ea9');
      mist(x,y-17,21,on?'#24fafa66':'#fb5cb55c');
    }else if(zone===0){
      roof(x,y-29,26,6,5,roofColors[0]);
      clockwork(x,y-27,6,false);
    }else{
      roof(x,y-30,26,8,10,roofColors[2]);
      diamond(x,y-32,2,4,glow);
    }
    banner(x,y-16,id,on);
    if(on) {
      mist(x,y-15,18,'#70fff045');diamond(x,y-29,6,6,'#11475c');
      line(x-3,y-29,x-1,y-27,'#91fff7',2);line(x-1,y-27,x+2,y-31,'#91fff7',2);
    }
  }
  function rune(x,y,id,on,t){
    const k=on?'#4ef6f6':'#ffc960',j=Math.round(Math.sin(t*2.7+id)*2);
    oval(x,y-3,11,4,shade);frame(x-9,y-7,19,6,ink,'#9b7890');box(x-8,y-6,17,2,cream);
    frame(x-6,y-15,13,10,ink,'#bd9b98');box(x-4,y-14,4,8,'#fff1c6');
    frame(x-9,y-17,19,5,ink,k);
    diamond(x,y-25+j,6,9,ink);diamond(x,y-25+j,5,8,k);diamond(x-1,y-26+j,2,5,cream);
    mist(x,y-25+j,17,k+'7e');
  }
  function fountain(x,y,t){
    if(zone===2){well(x,y,t);return;}
    const rim=['#9c5b42','#465799','#805353','#826699'][zone],a=y-10;
    oval(x,y-2,14,4,shade);oval(x,y-6,13,6,ink);oval(x,y-7,12,6,rim);
    oval(x,y-9,13,6,ink);oval(x,y-9,12,5,'#ffe9b2');oval(x,y-9,10,4,'#1f8aa2');oval(x,y-8,9,3,'#4de6df');
    for(let s=-1;s<=1;s+=2){
      line(x,a-8,x+s*6,a-8,'#1c8195',2);
      line(x+s*6,a-7,x+s*8,a-1,'#2fccd8',2);
      box(x+s*7,a-7+Math.floor((t*12)%6),1,3,cream);
    }
    frame(x-4,y-19,9,12,ink,rim);box(x-3,y-18,3,10,cream);
    oval(x,a-9,8,4,ink);oval(x,a-10,7,3,'#ffde98');oval(x,a-10,6,2,'#67fbec');
    const q=a-18+Math.round(Math.sin(t*3));
    diamond(x,q,8,8,ink);diamond(x,q,7,7,'#00a595');
    box(x-1,q-4,3,9,'#fffdda');box(x-4,q-1,9,3,'#fffdda');
    mist(x,q,16,'#44ffd980');
  }
  function portal(x,y,t){
    const a=zone===1?'#554378':'#95554e',b=zone===1?'#ff8ddd':'#ffe196';
    oval(x,y-2,15,4,shade);oval(x,y-14,13,15,ink);oval(x,y-14,12,14,a);
    oval(x,y-14,10,12,b);oval(x,y-14,9,11,ink);oval(x,y-14,8,10,'#4b449a');
    oval(x,y-14,6,8,'#8571e0');oval(x,y-14,4,6,'#69c8f3');
    for(let j=0;j<6;j++){
      const v=t*1.8+j*Math.PI/3;
      box(x+Math.cos(v)*7,y-14+Math.sin(v)*8,2,2,'#a5fff4');
    }
    for(const s of [-1,1]){
      frame(x+s*11-3,y-12,7,10,ink,a);box(x+s*11-2,y-11,4,2,b);
    }
    frame(x-13,y-5,27,5,ink,a);box(x-12,y-4,25,1,b);
    diamond(x,y-28,5,6,ink);diamond(x,y-28,4,5,b);diamond(x,y-28,2,3,'#8471e0');
    // Stylised four-point compass.
    diamond(x,y-14,6,2,cream);diamond(x,y-14,2,7,cream);diamond(x,y-14,1,2,'#624196');
    mist(x,y-14,22,'#ac78ff70');
  }
  function chest(x,y,opened){
    oval(x,y-1,12,3,shade);
    frame(x-10,y-12,21,12,ink,'#9e4334',2);
    box(x-8,y-6,17,3,'#d96034');box(x-8,y-4,17,1,'#78363b');
    frame(x-10,y-16,21,8,ink,opened?'#4a2d38':'#dc6932',2);
    box(x-8,y-15,17,2,opened?'#986350':gold);
    for(const s of [-1,1]){
      if(!opened)box(x+s*7-1,y-14,2,5,gold);
      box(x+s*7-1,y-7,2,5,brass);
    }
    box(x-8,y-9,17,2,gold);
    frame(x-3,y-10,7,6,ink,opened?'#8f5b50':gold);box(x,y-8,1,2,ink);
  }
  // Human sprites share a stride and a skeleton. The head, hair and equipment
  // are separately drawn to keep each of the four guides recognisable.
  function person(x,y,dir,phase,t,npc=-1){
    const hero=npc===-1,side=dir==='left'||dir==='right',back=dir==='up',sign=dir==='left'?-1:1;
    const a=ink,coat=hero?'#296581':['#a45636','#873469','#465889','#669eb2'][npc],
      hem=hero?'#62b8c0':['#edac54','#fe84d0','#967ad6','#fff5d5'][npc],
      hair=hero?'#57313a':['#713841','#302249','#754647','#ad7391'][npc],
      hi=hero?'#a55235':['#d56b45','#7165ba','#ebb561','#f7bac0'][npc],
      skin='#ffcd91',warm='#db835e';
    const beat=phase?Math.sin(phase*Math.PI*2):0;
    const step=Math.round(beat*2),bounce=phase?Math.round(Math.abs(beat)):0;
    oval(x,y-1,9,3,'#2223425c');
    c.save();c.translate(x,y);c.scale(sign,1);
    for(const s of [-1,1]){
      const foot=(side?1:3)*s+(side?step*s:0),k=s*step;
      frame(foot-2,-8,5,7,a,'#464063');
      frame(foot-3+(side?1:0),-4+Math.min(k,0),6,4,a,'#8e4d3d');
      box(foot-2+(side?2:0),-3+Math.min(k,0),3,1,gold);
    }
    c.translate(0,-bounce);
    if(hero){
      const flick=Math.round(Math.sin(t*5)*1.5);
      if(!back) {
        line(-4,-15,-11,-13+flick,a,4);line(-11,-13+flick,-15,-16+flick,a,3);
        line(-4,-14,-11,-12+flick,'#fa493b',2);line(-10,-12+flick,-14,-15+flick,'#ff8156',1);
      }
    }
    frame(-6,-15,13,11,a,coat,2);box(-5,-8,11,2,hem);
    if(!side) {
      box(-1,-14,3,7,back?coat:'#e7ece0');
      box(-5,-8,11,2,a);box(-1,-8,3,2,gold);
    }
    for(const s of [-1,1]) {
      const fx=side?(-2+step*s):6*s-2;
      if(side&&s===1)continue;
      frame(fx,-14,5,7,a,hem);frame(fx,-10+s*step,5,5,a,skin);
    }
    if(hero&&(side||back)){
      const u=back?-5:-8;
      frame(u,-15,back?11:6,10,a,'#a95737');box(u+1,-13,back?9:4,3,'#e69041');
      box(u+(back?4:2),-11,2,3,gold);
    }
    if(hero){
      box(-6,-17,13,5,a);box(-5,-16,11,3,'#f0383e');box(-4,-14,7,1,'#ff9751');
      box(side?-5:3,-14,3,4,'#a82a39');box(side?-4:4,-14,2,3,'#ff5949');
    }
    // Chibi face and swept hair.
    oval(0,-21,9,8,a);oval(0,-21,8,7,hair);
    if(!back){
      const fx=side?4:0;
      box(fx-(side?5:6),-23,side?10:13,7,a);
      box(fx-(side?5:6),-22,side?9:13,6,warm);
      box(fx-(side?4:5),-21,side?8:11,6,skin);
      if(!side)box(fx-4,-16,9,2,skin);
      for(const s of [-1,1]){
        if(side&&s===-1)continue;
        const eye=side?5:(s*3-1);
        box(eye,-21,2,4,a);box(eye,-21,1,1,'#fff9e2');box(eye-1,-17,3,1,warm);
      }
      box((side?-3:-7),-20,2,3,skin);
    }
    oval(0,-25,8,5,a);oval(0,-25,7,4,hair);
    box(-8,-25,16,3,hair);box(-7,-27,9,2,hi);box(-6,-28,6,1,hi);
    if(!back) {
      box(side?-4:-7,-24,3,4,hair);
      line(-2,-24,-4,-22,hair,2);box(1,-24,3,2,hair);box(4,-23,2,2,hair);
    }else{
      box(-7,-23,15,4,hair);box(-6,-19,10,2,hair);
      box(-5,-21,1,3,hi);box(2,-23,2,2,hi);
    }
    if(hero){
      // Pilot's goggles and a single untidy cowlick.
      line(-4,-29,0,-32,a,2);line(-3,-29,0,-31,hi);box(-7,-30,3,2,a);
      box(-8,-26,17,3,a);box(-7,-25,15,1,'#dc8143');
      if(!back)for(const d of [-1,1]){
        const v=side?d*3+4:d*4;
        frame(v-3,-28,7,5,a,brass);box(v-1,-27,3,3,'#3e94ad');box(v-1,-27,2,1,'#bffffb');
      }
    }else if(npc===0){
      frame(-7,-36,15,12,a,'#483246');
      box(-5,-35,2,8,'#835558');box(-6,-29,13,3,'#ea8f3c');
      box(-10,-26,21,3,a);box(-8,-26,17,1,'#915759');
      diamond(3,-28,3,3,gold);diamond(3,-28,1,2,'#62dbee');
      box(-4,-17,9,2,hair);box(-6,-18,3,2,hair);box(3,-18,3,2,hair);
      box(-3,-16,7,2,hi);
    }else if(npc===1){
      for(const s of [-1,1]){
        frame(s*8-2,-24,5,6,a,'#59fafa');box(s*8,-30,1,7,'#ff7ac4');
      }
      box(-5,-23,11,2,'#654794');box(-4,-23,9,1,'#8fffff');
    }else if(npc===2){
      // The alchemist's folded indigo cap.
      for(let j=0;j<10;j++){
        const w=Math.min(j,7);
        box(-w+j/2-3,-35+j,2*w+2,1,a);
        if(w>0)box(-w+j/2-2,-35+j,2*w,1,j<7?'#7256a1':'#c69759');
      }
      oval(0,-25,12,3,a);oval(0,-26,11,2,'#695292');box(-6,-26,13,1,'#bfa3d8');diamond(3,-27,2,3,gold);
    }else{
      for(const s of [-1,1])line(0,-25,s*10,-31,gold,2);
      diamond(0,-29,3,5,a);diamond(0,-29,2,4,'#62f9ee');
    }
    c.restore();
  }
  function actor(ctx,x,y,dir='down',phase=0,t=0){
    c=ctx;
    person(Math.round(x*S)+12,Math.round(y*S)+21,dir,phase,t);
  }
  // The gym glow and the NPC are independent of time. Small sprite buffers
  // avoid repainting their roof tiles, emblems and gradients every frame.
  function stamp(render){
    const sprite=document.createElement('canvas'),previous=c;
    sprite.width=52;sprite.height=55;
    c=sprite.getContext('2d');render(26,48);c=previous;
    return sprite;
  }
  function bake(map){
    seed=11777+zone*73;motion=[];
    const canvas=document.createElement('canvas'),tall=[];
    canvas.width=BW;canvas.height=BH;
    c=canvas.getContext('2d');c.imageSmoothingEnabled=false;
    backdrop();
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)ground(x,y,map.tile(x,y));
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)edge(x,y,map.tile(x,y));
    plans[zone].bridges.forEach(bridge);
    if(zone===2)millrace();
    const [x,y]=map.start;
    pavement(x*S+12,y*S+2,zone===1?46:37);
    const boss=map.objects[3];
    pavement(boss.x*S+12,boss.y*S+17,zone===3?25:29);
    if(zone!==1){
      for(const {x,y,w,type} of map.pieces){
        if(w) {
          for(let j=0;j<20;j++){
            const u=Math.floor(j*.65);
            box(x-w/2+u,y-19+j,w-2,1,'#343c5733');
          }
        }else if(type==='tree'){
          oval(x+7,y-3,16,6,'#2448602e');oval(x+11,y-6,11,5,'#2448601c');
        }
      }
    }
    for(const piece of map.pieces){
      const {x,y,w,type}=piece;
      if(!w&&type!=='tree'){prop(piece);continue;}
      if(w)oval(x,y-5,w/2+4,7,shade);
      // Each tall piece keeps its own sprite, so it can cover whoever walks behind it.
      const ow=w?130:44,oh=w?180:84,sprite=document.createElement('canvas'),ground=c;
      sprite.width=ow*2;sprite.height=oh+30;
      c=sprite.getContext('2d');c.imageSmoothingEnabled=false;c.translate(ow-Math.round(x),oh-Math.round(y));
      if(type==='tree')tree(x,y);
      else {
        if(zone===0)workshop(piece);
        else if(zone===1)district(piece);
        else if(zone===2)village(piece);
        else palace(piece);
      }
      c=ground;
      const left=Math.round(x)-ow,top=Math.round(y)-oh;
      c.drawImage(sprite,left,top);tall.push({y,left,top,sprite});
    }
    for(let j=0;j<32;j++)motion.push(['mote',rnd(BW),rnd(BH),rnd(50)]);
    const guide=stamp((x,y)=>person(x,y,'down',0,0,zone));
    const gyms=zone===3?[]:[0,1,2].map(id=>[false,true].map(on=>stamp((x,y)=>gym(x,y,id,on))));
    map.cache={canvas,motion,guide,gyms,tall};
  }
  function animate(actions,t){
    for(const [kind,x,y,v,z] of actions){
      if(kind==='wheel')waterwheel(x,y,t);
      else if(kind==='smoke'){
        const opacity=c.globalAlpha;
        for(let i=0;i<4;i++){
          const a=(t*.35+i/4+v)%1,u=x+Math.sin(a*4+v)*3+a*8,k=y-a*29,r=2+a*3;
          c.globalAlpha=opacity*(1-a)*.85;
          oval(u,k,r,r,'#c4c5c6');oval(u-1,k-1,r-1,r-1,'#fff8e6');
        }
        c.globalAlpha=opacity;
      }else if(kind==='wave'){
        const s=Math.sin(t*2+v);
        if(s<.3)continue;
        box(x+s*4,y,s*7,1,P.water[4]+'aa');box(x+s*4-4,y+1,2,1,P.water[4]+'77');
      }else if(kind==='shine'){
        if(Math.sin(x+t*2)>0.9)box(x+1,y-2,2,3,'#ffffe8');
      }else if(kind==='leaf'){
        const q=(t*.18+z)%1;
        const u=x+q*14+Math.sin(q*7)*4,m=y+q*37;
        box(u,m,3,1,v);box(u+1,m+1,1,1,v);
      }else{
        const q=(x+t*(zone===3?12:5))%BW,h=(y+Math.sin(t+v)*3+t*(zone===2?6:1))%BH;
        if(zone===1)box(q,h,1,2,'#899cff66');
        else if(zone===2)box(q,h,2,1,chooseLeaf(v));
        else if(Math.sin(t*4+v)>.55){box(q,h,3,1,cream);box(q+1,h-1,1,3,cream);}
      }
    }
  }
  const chooseLeaf=v=>v%2?'#a99a62aa':'#94643faa';
  function draw(ctx,region,t=0,state={}){
    zone=region;P=palettes[zone];
    const map=maps[zone];
    if(!map.cache)bake(map);
    c=ctx;c.drawImage(map.cache.canvas,0,0);
    c.save();
    animate(map.cache.motion,t);
    map.objects.forEach(({x,y,kind,id},index)=>{
      const u=x*S+12,v=y*S+21;
      if(kind==='boss'||kind==='wild'){
        const boss=kind==='boss';
        if(boss?state.won:state.cleared?.includes(index))return;
        oval(u,v-1,boss?19:11,boss?5:3,shade);
        window.drawBeast(c,id,u,v,boss?42:25,t+index*.17,x<map.start[0]);
      }else if(kind==='rune'){
        const on=!!state.runes?.includes(id);
        if(zone===3)rune(u,v,id,on,t);
        else c.drawImage(map.cache.gyms[id][Number(on)],u-26,v-48);
      }else if(kind==='guide')c.drawImage(map.cache.guide,u-26,v-48);
      else if(kind==='heal')fountain(u,v,t);
      else if(kind==='gate')portal(u,v,t);
      else if(kind==='chest')chest(u,v,!!state.chest);
    });
    c.restore();
  }
  function villager(ctx,x,y,variant){
    c=ctx; person(x*S+12,y*S+21,'down',0,0,variant);
  }
  // Repaints the roofs and treetops in front of someone standing at (px,py).
  function cover(ctx,region,px,py){
    const cache=maps[region].cache;if(!cache)return;
    px=Math.round(px);py=Math.round(py);
    ctx.save();ctx.beginPath();ctx.rect(px-17,py-42,34,46);ctx.clip();
    for(const t of cache.tall)if(t.y>py+2&&t.top<py&&t.left<px+17&&t.left+t.sprite.width>px-17)ctx.drawImage(t.sprite,t.left,t.top);
    ctx.restore();
  }
  window.World={maps,draw,actor,villager,cover};
})();



