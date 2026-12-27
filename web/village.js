// The first slice repurposes the locked routes as village encounters.
(() => {
  const town=World.maps[2], people=town.objects;
  const roles=['elvira','heal','proclamation','tower','chest','academy','llull','herbalist'];
  roles.forEach((role,i)=>people[i].role=role);
  for (const index of [0,2,3,6,7]) people[index].kind='neighbor';
  people[5].role='academy';
  people.push({x:16,y:9,kind:'neighbor',role:'nuño'});
  people.push({x:19,y:13,kind:'neighbor',role:'ibn'});
  people.push({x:3,y:7,kind:'neighbor',role:'teresa'});
  // Una criatura distinta en cada claro del pueblo.
  people.filter(o=>o.kind==='wild').forEach((o,i)=>o.id=[1,5,2,3,4,7][i]);
  const passable=town.walk;
  town.walk=(x,y)=>passable(x,y)&&!people.some(o=>o.x===x&&o.y===y);
  people.push({x:10,y:18,kind:'door',role:'judge'});
  people.push({x:21,y:18,kind:'door',role:'workshop'});
  people.push({x:5,y:6,kind:'door',role:'house'});
  const lamps=town.pieces.filter(o=>o.type==='lamp').map(o=>[o.x,o.y-23]);
  const houses=town.pieces.filter(o=>o.type==='castle'||o.type==='house');
  const residents=['elvira','herbalist','llull','ibn','nuño','teresa'];
  const gold='#f5c365',ink='#211b2c';
  function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),w,h)}
  function halo(c,x,y,r,color,strength){
    const glow=c.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,color);glow.addColorStop(1,color.slice(0,7)+'00');
    c.save();c.globalAlpha=strength;c.fillStyle=glow;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
  }
  function extra(c,t,state,hero){
    const cast=people.filter(o=>residents.includes(o.role)).map(o=>({y:o.y*24+21,paint(){Figures.draw(c,o.role,o.x*24+12,this.y)}}));
    for(const o of people)if(o.role==='proclamation'){
      const x=o.x*24+12,y=o.y*24+21;
      rect(c,x-2,y-19,4,19,ink);rect(c,x-12,y-27,24,17,ink);rect(c,x-10,y-25,20,13,'#995334');
      rect(c,x-7,y-24,13,11,'#ffd891');for(let i=0;i<3;i++)rect(c,x-5,y-22+i*3,8-i,1,'#533a3d');
    }
    if(hero)cast.push({y:hero.y*24+21,paint(){
      Village.person?Village.person(c):World.actor(c,hero.x,hero.y,hero.dir,hero.phase,t);World.cover(c,2,hero.x*24+12,this.y);
    }});
    cast.sort((a,b)=>a.y-b.y).forEach(o=>o.paint());
  }
  // Drawn over the night so that unread people and objects can be found in the dark.
  function hints(c,t,fresh){
    if(!fresh)return;
    for(const o of people)if(fresh(o)){
      const x=o.x*24+12,tall=residents.includes(o.role)?39:o.kind==='door'?18:31,y=o.y*24+21-tall-Math.round(1+Math.sin(t*4+o.x));
      rect(c,x-3,y-7,6,9,ink);rect(c,x-2,y-6,4,7,gold);rect(c,x-1,y-5,2,3,ink);rect(c,x-1,y-1,2,1,ink);
    }
  }
  let shade;
  function makeShade(){
    shade=document.createElement('canvas');shade.width=864;shade.height=624;
    const c=shade.getContext('2d');
    const g=c.createLinearGradient(0,0,100,624);
    g.addColorStop(0,'#444879');g.addColorStop(.48,'#62608b');g.addColorStop(1,'#384568');
    c.fillStyle=g;c.fillRect(0,0,864,624);c.globalCompositeOperation='screen';
    for(const [x,y] of lamps)halo(c,x,y+11,55,'#ffb05a',.74);
    for(const {x,y} of houses)halo(c,x,y-10,52,'#ff9b52',.8);
    for(const {x,y} of people)halo(c,x*24+12,y*24+8,31,'#dfb975',.45);
    halo(c,708,60,37,'#ff924b',1);
  }
  function night(c,t){
    if(!shade)makeShade();
    c.save();c.globalCompositeOperation='multiply';c.drawImage(shade,0,0);
    c.globalCompositeOperation='screen';
    rect(c,0,0,864,624,'#08132a80');
    for(const [x,y] of lamps){
      const a=.83+.1*Math.sin(t*7+x)+.06*Math.sin(t*9+y);
      halo(c,x,y,28,'#ff9430',a*.7);halo(c,x,y,9,'#ff7b13',a);
      rect(c,x-2,y-2,2,5,'#ffdb85');rect(c,x+1,y-2,2,5,'#ffc569');
    }
    for(const {x,y,type} of houses){
      const w=type==='castle'?30:19;
      for(const wx of [x-w,x+w])halo(c,wx,y-15,17,'#ff9c36',.48);
    }
    halo(c,708,60,19,'#ff8b22',.85);halo(c,324,293,27,'#b3d3de',.32);
    halo(c,156,196,29,'#ffad49',.55);
    for(let i=0;i<65;i++){
      const a=Math.sin(t*1.1+i*3.4);if(a<.14)continue;
      const x=(i*167+Math.sin(i+t*.45)*9)%850,y=(i*73+Math.cos(i+t*.83)*8)%605;
      halo(c,x,y,5,'#ffd047',a*.75);c.globalAlpha=a;rect(c,x,y,1,1,'#fff9a7');c.globalAlpha=1;
    }
    c.restore();
  }
  function draw(c,t,state,hero){
    World.draw(c,2,t,{runes:state.seals?[0]:[],chest:state.chest,cleared:state.cleared});
    Creatures.draw(c,1,236,328+Math.round(Math.sin(t*1.2)),92,0);
    // Pokémon de ambiente en el pueblo (como en Pokémon Añil: Hoothoot en tejados y Butterfree volando sobre los árboles)
    if(window.Dex&&Dex.drawn(163)){
      Creatures.draw(c,1163,384,150+Math.round(Math.sin(t*2.4)),26,t,false,false);
      Creatures.draw(c,1198,696,88+Math.round(Math.sin(t*2.1+1)),26,t,true,false);
    }
    if(window.Dex&&Dex.drawn(12)){
      const bx=492+Math.round(Math.sin(t*1.4)*8),by=252+Math.round(Math.cos(t*2.6)*4);
      Creatures.draw(c,1012,bx,by,26,t,Math.cos(t*1.4)>0,false);
    }
    // De noche se encienden los faroles.
    const dark=state.night;extra(c,t,state,hero);
    if(dark){night(c,t);c.save();c.globalAlpha=.42;extra(c,t,state,hero);c.restore();if(hero)halo(c,hero.x*24+12,hero.y*24+8,40,'#ffd9a0',.16)}
    hints(c,t,state.fresh);
  }
  window.Village={town,draw,halo};
})();
