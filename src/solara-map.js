// Bake relief, district borders and the actual route network once. The
// rotating minimap uses the same atlas with a wider crop at highway speeds.
function solaraAtlas(w){
  if(canyonRelief?.world===w)return canyonRelief.atlas;
  const atlas=document.createElement('canvas'),side=2048;
  atlas.width=atlas.height=side;
  const c=atlas.getContext('2d'),im=c.createImageData(side,side);
  const palette=[[52,81,96],[78,111,107],[49,108,109],[83,74,105],[76,94,109],[56,83,99],
    [68,91,105],[51,98,87],[32,91,83],[73,107,78],[56,114,108],[60,95,87]];
  for(let j=0,t=0;j<side;j++)for(let i=0;i<side;i++){
    const x=(i/side-.5)*w.span,z=(j/side-.5)*w.span;
    const h=w.ground(x,z)-w.lakeLevel(x,z),d=w.district(x,z);
    const line=w.district(x+10,z)!==d||w.district(x,z+10)!==d;
    const relief=pe(1+.043*(w.ground(x+9,z+9)-h)+h*.001,.51,1.71);
    const col=h<0?h> -4?[20,85,107]:[10,44,68]:line?[121,165,159]:h<1.5?[140,178,167]:palette[d];
    const light=h<0?1:relief*(h>45&&h%25<1.8?.77:1);
    for(const value of col)im.data[t++]=value*light;
    im.data[t++]=255;
  }
  c.putImageData(im,0,0);
  c.translate(side/2,side/2);c.scale(side/w.span,side/w.span);
  parkLinks(c,w,true);
  c.lineJoin='round';c.lineCap='round';
  for(const kind of ['trail','street','avenue','ramp','motorway','taxi','runway']){
    const width={trail:14,street:18,avenue:24,ramp:17,motorway:34,taxi:20,runway:52}[kind];
    c.beginPath();
    for(const r of w.roads)if(r.kind===kind&&!r.hidden){
      c.moveTo(r.path[0].x,r.path[0].z);
      for(const p of r.path)c.lineTo(p.x,p.z);
    }
    c.strokeStyle='#182f3e';c.lineWidth=width+9;c.stroke();
    if(kind==='trail')c.setLineDash([28,18]);
    c.strokeStyle=kind==='runway'?'#a5dcff':kind==='taxi'?'#d5b882':kind==='motorway'?'#ffb647':kind==='trail'?'#ffd49a':'#e3ede6';
    c.lineWidth=width;c.stroke();c.setLineDash([]);
  }
  c.strokeStyle='#314b5e';c.lineWidth=9;c.setLineDash([36,24]);
  c.beginPath();c.moveTo(-3840,-3900);c.lineTo(-2400,-3900);c.stroke();
  c.strokeStyle='#42e9d7';c.lineWidth=13;c.setLineDash([]);
  c.beginPath();
  for(const p of w.paths[w.coast])if(p.reef)c.lineTo(p.x,p.z);else c.moveTo(p.x,p.z);
  c.stroke();
  c.beginPath();
  for(const id of [w.through,w.under])for(const p of w.paths[id]){
    if(p.arcade||id===w.through&&Math.abs(p.x-3350)<310)c.lineTo(p.x,p.z);
    else c.moveTo(p.x,p.z);
  }
  c.stroke();
  canyonRelief={world:w,atlas};return atlas;
}
function solaraChart(canvas,w,s,selection,full,race){
  const ctx=canvas.getContext('2d'),size=canvas.width,span=full?w.span:710+s.v*3.5;
  ctx.save();ctx.fillStyle='#0a2c44';ctx.fillRect(0,0,size,size);
  ctx.translate(size/2,size/2);ctx.scale(size/span,size/span);
  if(!full){ctx.rotate(-s.h);ctx.translate(-s.x,-s.z)}
  ctx.imageSmoothingQuality=full?'high':'low';
  ctx.drawImage(solaraAtlas(w),-w.edge,-w.edge,w.span,w.span);
  if(!full)for(const g of w.garages){
    ctx.fillStyle='#ffb72e';ctx.strokeStyle='#432f20';ctx.lineWidth=4;
    for(const u of [45,99,153,207]){
      ctx.beginPath();ctx.moveTo(g.x+u-15,g.z-17);ctx.lineTo(g.x+u+15,g.z);
      ctx.lineTo(g.x+u-15,g.z+17);ctx.closePath();ctx.fill();ctx.stroke();
    }
    ctx.strokeStyle='#58f2ea';ctx.lineWidth=8;ctx.setLineDash([15,12]);
    ctx.beginPath();ctx.moveTo(g.x+28,g.tunnelZ);ctx.lineTo(g.exit-28,g.tunnelZ);ctx.stroke();ctx.setLineDash([]);
  }
  const dest=w.stops[selection];
  if(dest&&s){
    ctx.beginPath();ctx.moveTo(s.x,s.z);ctx.lineTo(dest.x,dest.z);
    ctx.setLineDash(full?[74,51]:[19,12]);ctx.strokeStyle='#d7ff47';ctx.lineWidth=full?23:6;ctx.stroke();ctx.setLineDash([]);
  }
  if(race){
    const {gates,path}=race.mission.course;
    const index=Math.min(s.gate,gates.length-1),next=gates[index],last=gates[index-1];
    const dot=(p,r,color)=>{
      ctx.beginPath();ctx.arc(p.x,p.z,r,0,zn);ctx.fillStyle=color;ctx.fill();
      ctx.strokeStyle='#152030';ctx.lineWidth=full?13:3;ctx.stroke();
    };
    ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(last.x,last.z);
    for(let i=last.index;i<path.length&&(full||path[i].s<next.s+870);i++)ctx.lineTo(path[i].x,path[i].z);
    ctx.lineWidth=full?74:13;ctx.strokeStyle='#12202d';ctx.stroke();
    ctx.lineWidth=full?40:7;ctx.strokeStyle='#d2ff29';ctx.stroke();
    dot(gates.at(-1),full?85:18,'white');
    if(full)for(let j=index;j<gates.length;j++)if(bayStop(race.mission,j))dot(gates[j],75,'#ffa437');
    for(const r of race.opponents)if(!r.out)dot(r,full?64:10,'#ff5549');
    dot(next,full?95:15,bayStop(race.mission,index)?'#ffa437':'#d2ff29');
  }else raceMarkers(ctx,w,s,full,full?105:22);
  if(!race&&full){
    ctx.font='bold 222px C,sans-serif';ctx.fillStyle='#eff7ed';
    ctx.fillText('▲ N',5180,-5350);
    ctx.fillRect(-5630,5480,1000,28);ctx.fillText('1 km',-5350,5370);
    ctx.textAlign='center';
    for(const [i,p] of w.stops.entries()){
      const active=i===selection;
      ctx.beginPath();ctx.arc(p.x,p.z,178,0,zn);ctx.fillStyle=active?'#cdff38':'#0e2435';ctx.fill();
      ctx.lineWidth=22;ctx.strokeStyle=active?'#152833':'#fdffef';ctx.stroke();
      ctx.font='italic 800 240px C,sans-serif';ctx.fillStyle=ctx.strokeStyle;ctx.fillText(i+1,p.x,p.z+85);
      const name=['DOWNTOWN','PALM BEACH','MILLIONAIRE IS.','NEON','ARTS','PORT','AIRPORT','LAUREL','CYPRESS','ESTATES','KEYS','ROCKRIDGE'][i];
      const y=p.z+(i===10?-254:411);
      ctx.font='italic 800 204px C,sans-serif';ctx.lineWidth=55;ctx.lineJoin='round';ctx.strokeStyle='#0e2435';ctx.strokeText(name,p.x,y);
      ctx.fillStyle=active?'#d5ff41':'white';ctx.fillText(name,p.x,y);
    }
  }
  if(s){
    ctx.translate(s.x,s.z);ctx.rotate(s.h);const k=full?6:span/540;ctx.scale(k,k);
    ctx.beginPath();ctx.moveTo(0,-25);ctx.lineTo(15,17);ctx.lineTo(0,10);ctx.lineTo(-15,17);ctx.closePath();
    ctx.lineWidth=5;ctx.strokeStyle='#132639';ctx.stroke();ctx.fillStyle='#d4ff33';ctx.fill();
  }
  ctx.restore();
}
