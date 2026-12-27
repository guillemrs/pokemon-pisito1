// Temporary elemental markers. Species and final art are independent of the save format.
(() => {
  const tones = [
    ['#8c2443','#f4492e','#ff9623','#ffed74'],['#19367a','#266af0','#2fcafc','#c7fff9'],
    ['#125051','#199c59','#84db41','#e0ff82'],['#874316','#f58926','#ffce21','#fffc92'],
    ['#632165','#b741aa','#ff86cd','#fff1ff'],['#231841','#503274','#9257ba','#cca4ff'],
    ['#43417c','#6181cc','#c2eeff','#fffefa'],['#683921','#a85c2a','#edaf52','#ffe1a3']
  ];
  const marks = [
    'M12 2h3v3h2v4h2V8h1v3h2v7h-2v3h-3v2H8v-2H5v-3H3v-6h2V9h2v4h2V8h2V5h1z',
    'M11 2h3v3h2v3h2v3h2v3h1v5h-2v2h-3v2H9v-2H6v-2H4v-5h1v-3h2V8h2V5h2z',
    'M18 3h4v11h-2v3h-3v2h-5v1H8v-1H6v-2H4v-6h2V8h3V6h5V5h4zM4 19h2v2H4z',
    'M11 2h9l-7 9h7L6 24l4-10H4z',
    'M2 12l5-6 6-2 6 2 5 6-5 6-6 2-6-2z',
    'M17 3h-5v6h2v3h3v2h6v4h-3v2h-2v2H7v-2H4v-3H2V9h2V6h4V4h3V2h6z',
    'M2 5l9 5 2 4 2-4 9-5-3 8-3 1-4 7h-2L7 14l-3-1z',
    'M1 19l9-15 5 9 3-5 7 11H1z'
  ];
  const gems=[];
  window.TypeNames=['Fuego','Agua','Planta','Rayo','Psíquico','Siniestro','Cielo','Tierra'];
  function emblem(i){
    const c=document.createElement('canvas');c.width=c.height=32;
    const g=c.getContext('2d'),[dark,mid,light,hi]=tones[i];
    const rect=(x,y,w,h,t)=>{g.fillStyle=t;g.fillRect(x,y,w,h)};
    for(const [d,color] of [[15,'#151931'],[14,'#f9dfa1'],[13,dark],[12,mid]]){
      for(let y=-d;y<d;y++) {
        const half=Math.round(Math.sqrt(d*d-(y+.5)*(y+.5)));
        rect(16-half,16+y,half*2,1,color);
      }
    }
    g.translate(3,3);
    const m=new Path2D(marks[i]);
    g.lineWidth=2;g.strokeStyle=dark;g.stroke(m);g.fillStyle=light;g.fill(m);
    g.save();g.clip(m);rect(0,0,26,8,hi);g.restore();
    g.fillStyle=hi;
    if(i===0)g.fill(new Path2D('M8 20l5-9 5 9-3 3h-5z'));
    if(i===1){rect(7,13,2,5,hi);rect(9,18,4,2,hi)}
    if(i===2){for(let j=0;j<12;j++)rect(4+j,19-j,2,2,dark)}
    if(i===4){rect(9,9,8,7,dark);rect(10,9,3,3,hi)}
    if(i===5){rect(17,5,2,6,hi);rect(15,7,6,2,hi)}
    rect(2,3,3,1,'#fff');rect(3,2,1,3,'#fff');
    return c;
  }
  window.drawType=(ctx,type,x,y,size,t=0)=>{
    if(!tones[type])return;
    if(!gems[type])gems[type]=emblem(type);
    ctx.save();ctx.imageSmoothingEnabled=false;
    ctx.drawImage(gems[type],Math.round(x-size/2),Math.round(y-size/2),size,size);
    ctx.restore();
  };
  const slotTypes=[0,1,2,3,0,0,1,3,3,0,2,2,6,5,4];
  window.slotType=id=>slotTypes[id];
  window.drawBeast=(ctx,id,x,y,size,t,flip)=>Creatures.draw(ctx,id%15,x,y-size*.55,Math.round(size*1.4),t,!flip);
})();
