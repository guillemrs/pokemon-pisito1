/* Etalonaje estilo 5.ª generación / Pokémon Añil: color limpio, saturación viva y atmósfera de día/ocaso/noche sin tramado de 8 bits. */
(() => {
  'use strict';
  const GRADES={
    town:    {s:1.18,c:1.05,l:1.02,r:0.99,g:1.02,b:1.04},
    noche:   {s:1.15,c:1.08,l:1.06,r:0.86,g:0.93,b:1.16},
    fungi:   {s:1.22,c:1.08,l:1.05,r:0.94,g:1.00,b:1.10},
    sala:    {s:1.12,c:1.05,l:1.02,r:0.98,g:1.00,b:1.05},
    bronce:  {s:1.14,c:1.05,l:1.02,r:1.03,g:1.00,b:0.98},
    prisma:  {s:1.20,c:1.08,l:1.03,r:0.98,g:1.00,b:1.07},
    desierto:{s:1.14,c:1.04,l:1.02,r:1.03,g:1.01,b:0.96},
    bosque:  {s:1.18,c:1.06,l:1.03,r:0.96,g:1.03,b:1.02},
    cielo:   {s:1.14,c:1.04,l:1.02,r:0.98,g:1.01,b:1.05}
  };
  const cache={};
  function lut(id,tint){
    const key=id+(tint?tint.join(','):'');
    if(cache[key])return cache[key];
    const G=GRADES[id]||GRADES.town;
    const tr=tint?tint[0]:1,tg=tint?tint[1]:1,tb=tint?tint[2]:1;
    const cl=v=>v<0?0:v>255?255:v|0;
    const ch=(v,m)=>cl((((v/255-0.5)*G.c+0.5)*G.l*m)*255);
    const rL=new Uint8Array(256),gL=new Uint8Array(256),bL=new Uint8Array(256);
    for(let i=0;i<256;i++){rL[i]=ch(i,G.r*tr);gL[i]=ch(i,G.g*tg);bL[i]=ch(i,G.b*tb)}
    return cache[key]={rL,gL,bL,s:G.s};
  }
  function apply(c,w,h,id,tint){
    const {rL,gL,bL,s}=lut(id,tint);
    const img=c.getImageData(0,0,w,h),d=img.data,k=s-1;
    for(let i=0,n=d.length;i<n;i+=4){
      let r=rL[d[i]],g=gL[d[i+1]],b=bL[d[i+2]];
      const m=(r*77+g*150+b*29)>>8;
      r=r+(r-m)*k;g=g+(g-m)*k;b=b+(b-m)*k;
      d[i]=r<0?0:r>255?255:r;
      d[i+1]=g<0?0:g>255?255:g;
      d[i+2]=b<0?0:b>255?255:b;
    }
    c.putImageData(img,0,0);
  }
  window.Retro={apply};
})();
