let canyonLaunch=null,canyonStart=0,canyonKit=true,canyonRelief;
function canyonAtlas(w){
  if(canyonRelief)return canyonRelief;
  const tile=document.createElement('canvas');
  tile.width=tile.height=w.size;
  const pen=tile.getContext('2d'),image=pen.createImageData(w.size,w.size);
  for(let j=0;j<w.size;j++)for(let i=0;i<w.size;i++){
    const k=j*w.stride+i,H=w.height[k],x=i*w.step-w.edge,z=j*w.step-w.edge;
    const east=w.height[k+1]-H,south=w.height[k+w.stride]-H;
    const shade=pe(.92+.13*(east+south),.44,1.55);
    const line=H%12<Math.min(2.2,.36+Math.abs(east)+Math.abs(south))?.77:1;
    const l=shade*line,d=w.dune(x,z),r=w.stone(x,z),h=pe((H-30)/190);
    image.data.set([l*(116+64*h+84*d+12*r),l*(57+54*h+82*d+22*r),l*(46+40*h+34*d+13*r),255],4*(j*w.size+i));
  }
  pen.putImageData(image,0,0);
  const atlas=document.createElement('canvas');
  atlas.width=atlas.height=1536;
  const ctx=atlas.getContext('2d');
  ctx.drawImage(tile,0,0,1536,1536);
  ctx.translate(768,768);ctx.scale(.5,.5);
  ctx.strokeStyle='#ffe2af2d';ctx.lineWidth=1;
  for(let i=-1280;i<=1280;i+=256){
    ctx.beginPath();ctx.moveTo(i,-1536);ctx.lineTo(i,1536);
    ctx.moveTo(-1536,i);ctx.lineTo(1536,i);ctx.stroke();
  }
  ctx.lineJoin='round';ctx.lineCap='round';
  for(const [i,path] of [...w.paths.entries()].reverse()){
    ctx.beginPath();
    for(const p of path)ctx.lineTo(p.x,p.z);
    ctx.lineWidth=i?17:28;ctx.strokeStyle=i?'#713a27':'#35292e';ctx.stroke();
    ctx.lineWidth=i?10:15;ctx.strokeStyle=i?'#ffb460':'#fff2cc';ctx.stroke();
    if(i){
      ctx.lineWidth=4;ctx.setLineDash([12,12]);ctx.strokeStyle='#99502d';ctx.stroke();ctx.setLineDash([]);
    }
  }
  canyonRelief=atlas;
  return atlas;
}
function canyonChart(canvas,w,s,selection,full){
  const ctx=canvas.getContext('2d'),size=canvas.width;
  ctx.save();ctx.fillStyle='#331f1c';ctx.fillRect(0,0,size,size);
  const scale=size/(full?w.span:540);
  ctx.translate(size/2,size/2);ctx.scale(scale,scale);
  if(!full){ctx.rotate(-s.h);ctx.translate(-s.x,-s.z)}
  ctx.drawImage(canyonAtlas(w),-w.edge,-w.edge,w.span,w.span);
  const dest=w.stops[selection];
  if(s&&dest){
    ctx.strokeStyle='#deff46';ctx.setLineDash(full?[22,18]:[12,7]);ctx.lineWidth=full?9:4;
    ctx.beginPath();ctx.moveTo(s.x,s.z);ctx.lineTo(dest.x,dest.z);ctx.stroke();ctx.setLineDash([]);
  }
  if(full){
    ctx.textAlign='center';ctx.font='italic 800 82px C, sans-serif';ctx.fillStyle='#fff3d6de';
    ctx.fillText('RIM HIGHWAY',-725,-1287);ctx.fillText('SALT BASIN',674,906);
    ctx.fillText('THE NARROWS',-825,-94);ctx.fillText('CINDER WASH',282,310);
    ctx.fillStyle='#ffedce';ctx.font='bold 57px sans-serif';
    ctx.fillText('▲ N',1360,-1330);
    ctx.fillRect(-1340,1330,500,9);ctx.fillText('500 m',-1090,1303);
    w.stops.forEach(({x,z},i)=>{
      ctx.fillStyle='#231c23';ctx.beginPath();ctx.arc(x,z,74,0,zn);ctx.fill();
      ctx.lineWidth=10;ctx.strokeStyle=i===selection?'#d2ff29':'#ffdec0';ctx.stroke();
      ctx.fillStyle=ctx.strokeStyle;ctx.font='italic 800 89px C, sans-serif';ctx.fillText(i+1,x,z+31);
    });
  }
  if(s){
    ctx.translate(s.x,s.z);ctx.rotate(s.h);ctx.scale(full?3:1,full?3:1);
    ctx.beginPath();ctx.moveTo(0,-24);ctx.lineTo(15,16);ctx.lineTo(0,10);ctx.lineTo(-15,16);ctx.closePath();
    ctx.lineWidth=5;ctx.strokeStyle='#24292f';ctx.stroke();ctx.fillStyle='#ccff37';ctx.fill();
  }
  ctx.restore();
}
function canyonMenu(){
  const drive=me?.canyon?me:null,w=canyonWorld();
  if(drive){Ei=true;tr(null);rr()}
  const stop=w.stops[canyonStart];
  const places=w.stops.map((p,i)=>ke('outpost'+i,
    '<b>'+(i+1)+'</b><span>'+p.name+'</span><small>'+Math.round(p.y)+' m</small>',
    'outpost','aria-pressed="'+(i===canyonStart)+'"')).join('');
  const kit=drive?'':`<div class="kit">${ke('kit0','Road','', 'aria-pressed="'+!canyonKit+'"')}${ke('kit1','Off-road','', 'aria-pressed="'+canyonKit+'"')}</div>
    <div class="sub">${canyonKit?'Raised suspension and all-terrain tires. More grip on loose ground.':'Standard ride height and tires. Best for the paved rim highway.'}</div>`;
  const actions=drive?ke('navigate','Set waypoint','action')+ke('travel','Travel here','secondary')+
    (drive.target?ke('clearNav','Clear waypoint','secondary'):''):ke('explore','Enter Red Canyon →','action');
  ci('Red Canyon',`<div class="expedition"><div class="atlas"><canvas id="canyonChart" width="1024" height="1024"></canvas>
    <div class="legend"><i></i>Highway<i></i>Gravel<span>Contours · 12 m</span></div></div>
    <section><div class="caption">The Frontier &nbsp; / &nbsp; ${drive?'Waypoints':'Start location'}</div>
    <div class="outposts">${places}</div><div class="heading">${stop.name}</div>
    <div class="sub">${stop.desc} · ${Math.round(stop.y)} m</div>${kit}${actions}</section></div>`,drive?'map':'canyon');
  const canvas=wt('canyonChart');
  canyonChart(canvas,w,drive?.state,canyonStart,true);
  canvas.onclick=e=>{
    const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*w.span-w.edge,z=(e.clientY-b.top)/b.height*w.span-w.edge;
    let best=Infinity;
    w.stops.forEach((p,i)=>{const d=Math.hypot(p.x-x,p.z-z);if(d<best){best=d;canyonStart=i}});
    canyonMenu();
  };
}
function canyonAction(action){
  if(action==='canyon'&&!me){canyonMenu();return true}
  if($t==='canyon'||($t==='map'&&me?.canyon)){
    if(/^outpost[0-7]$/.test(action)){canyonStart=+action.at(-1);canyonMenu();return true}
    if(action==='kit1'||action==='kit0'){canyonKit=action==='kit1';canyonMenu();return true}
    if(action==='explore'&&!me){
      canyonLaunch={kt,ht,jn};
      kt=true;ht=false;jn=-1;fd();return true;
    }
    if(me?.canyon&&['travel','navigate','clearNav'].includes(action)){
      me.target=action==='navigate'?canyonStart:null;
      if(action==='travel'){me.warp(me.world.stops[canyonStart]);me.mapTime=0;fg(0)}
      ol();return true;
    }
  }
  if(!me?.canyon)return false;
  if(['map','events','street'].includes(action)){canyonMenu();return true}
  if(action==='reset'){me.reset();me.mapTime=0;fg(0);if(Ei)ol();Kn('Back on the trail');return true}
  return false;
}
function canyonHUD(drive,speed){
  const s=drive.state,goal=drive.world.stops[drive.target];
  St('gear',s.reverse?'R':Math.min(6,1+Math.floor(5.65*speed)));
  St('speed',String(Math.round(s.v*3.6)));
  St('rank',canyonSurfaces[s.terrain]);St('lap',drive.kit?'Off-road':'Road tires');
  St('clock',Math.round(s.y)+' m');St('region',Math.round(s.grade*100)+'% grade');
  St('condition',Dn(s.distance)+' · Red Canyon');
  St('cue','');
  let hint=s.clock<5?'Explore Red Canyon':'';
  if(goal){
    const d=Math.hypot(goal.x-s.x,goal.z-s.z);
    if(d<18){drive.target=null;Kn('Arrived · '+goal.name)}
    else{
      const angle=Math.atan2(goal.x-s.x,s.z-goal.z)-s.h;
      const arrow=['↑','↗','→','↘','↓','↙','←','↖'][Tt(Math.round(angle*4/tt),8)];
      hint=arrow+'  '+goal.name+' · '+Dn(d);
    }
  }
  St('message',s.edgeTime>s.clock?'Canyon boundary · Returned to road':hint);
  if(!drive.mapTime||Math.abs(s.clock-drive.mapTime)>.055){
    drive.mapTime=s.clock;canyonChart(wt('map'),drive.world,s,drive.target,false);
  }
}
