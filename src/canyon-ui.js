let frontierChoice=null;
function frontierBook(w){
  if(!w.region)return he;
  he.frontier??={};
  return he.frontier[w.region.name]??={};
}
function markerPosition(w,p,i){
  if(!w.region||w.isle||i!==0&&i!==7)return p;
  return {x:p.x,z:p.z+(i?67:-67)};
}
function openWorlds(){
  const places=[
    ['West Coast','Metropolitan streets','Free drive · Street races','Road'],
    ['Red Canyon','Dust Junction','Dunes · Canyons · Gravel','Off-road'],
    ['Emerald Hills','Kingsbridge','Lake roads · Forest rally','Trail'],
    ['Black Ice','Frosthaven','Glaciers · Ice circuit','Winter'],
    ['Paradise Island','Ocean City','Beaches · Volcano · Runway','Trail'],
    ['Solara Bay','Phase 9','12 districts · 144 km²','Road']
  ];
  ci('Open Worlds','<div class="worldShelf">'+places.map(([name,place,desc,tires],i)=>{
    const book=i===1?he:he.frontier?.[name];
    const count=(book?.dustCards||0).toString(2).split('1').length-1;
    return ke('world'+i,`<span class="worldArt art${i}"><small>0${i+1} &nbsp; / &nbsp; ${place}</small>
      <strong>${name}</strong></span><span class="worldText">${desc}<small>${tires} tires · ${i===5?'Free drive':i?count+' / '+[0,8,30,30,40][i]+' discoveries':'City map'} &nbsp; →</small></span>`,'worldCard');
  }).join('')+'</div>','worlds');
}
let solaraNight=false,canyonLaunch=null,canyonStart=0,canyonKit=true,canyonRelief;
function canyonAtlas(w){
  if(canyonRelief?.world===w)return canyonRelief.atlas;
  const tile=document.createElement('canvas');
  tile.width=tile.height=w.size;
  const pen=tile.getContext('2d'),image=pen.createImageData(w.size,w.size);
  for(let j=0;j<w.size;j++)for(let i=0;i<w.size;i++){
    const k=j*w.stride+i,H=w.height[k],x=i*w.step-w.edge,z=j*w.step-w.edge;
    const east=w.height[k+1]-H,south=w.height[k+w.stride]-H;
    const shade=pe(.92+.13*(east+south),.44,1.55);
    const line=H%12<Math.min(2.2,.36+Math.abs(east)+Math.abs(south))?.77:1;
    const l=shade*line,d=w.dune(x,z),r=w.region?ff((H-(w.isle?200:w.ice?490:285))/105):w.stone(x,z),h=pe((H-30)/190);
    if(w.region){
      const base=H<=0?[23,109,156]:w.ice?[129-77*d,168+12*d,194+27*d]:w.isle?[42+145*d+91*r,120+53*d-49*r,90+16*d-36*r]:[76+72*r,126-36*r,74+36*r];
      const k0=4*(j*w.size+i);
      for(let c=0;c<3;c++)image.data[k0+c]=base[c]*l;
      image.data[k0+3]=255;
      continue;
    }
    image.data.set([l*(116+64*h+84*d+12*r),l*(57+54*h+82*d+22*r),l*(46+40*h+34*d+13*r),255],4*(j*w.size+i));
  }
  pen.putImageData(image,0,0);
  const atlas=document.createElement('canvas');
  atlas.width=atlas.height=1536;
  const ctx=atlas.getContext('2d');
  ctx.drawImage(tile,0,0,1536,1536);
  ctx.translate(768,768);ctx.scale(1536/w.span,1536/w.span);
  ctx.strokeStyle='#ffe2af2d';ctx.lineWidth=1;
  for(let i=-1280;i<=1280;i+=256){
    ctx.beginPath();ctx.moveTo(i,-1536);ctx.lineTo(i,1536);
    ctx.moveTo(-1536,i);ctx.lineTo(1536,i);ctx.stroke();
  }
  ctx.lineJoin='round';ctx.lineCap='round';
  for(const [id,path] of [...w.paths.entries()].reverse()){
    const i=w.region?!w.paved(id):id;
    ctx.beginPath();
    for(const p of path)ctx.lineTo(p.x,p.z);
    ctx.lineWidth=i?17:28;ctx.strokeStyle=i?'#713a27':'#35292e';ctx.stroke();
    ctx.lineWidth=i?10:15;ctx.strokeStyle=i?'#ffb460':'#fff2cc';ctx.stroke();
    if(i){
      ctx.lineWidth=4;ctx.setLineDash([12,12]);ctx.strokeStyle='#99502d';ctx.stroke();ctx.setLineDash([]);
    }
  }
  for(const [x,z,a,b] of w.region?[]:dustGrid){
    ctx.beginPath();ctx.moveTo(x,z);ctx.lineTo(a,b);
    ctx.lineWidth=22;ctx.strokeStyle='#3b2e2a';ctx.stroke();
    ctx.lineWidth=12;ctx.strokeStyle='#fff0be';ctx.stroke();
  }
  canyonRelief={world:w,atlas};
  return atlas;
}
function canyonChart(canvas,w,s,selection,full,race=null){
  if(w.solara)return solaraChart(canvas,w,s,selection,full,race);
  const ctx=canvas.getContext('2d'),size=canvas.width;
  ctx.save();ctx.fillStyle='#331f1c';ctx.fillRect(0,0,size,size);
  const scale=size/(full?w.span:540);
  ctx.translate(size/2,size/2);ctx.scale(scale,scale);
  if(!full){ctx.rotate(-s.h);ctx.translate(-s.x,-s.z)}
  ctx.drawImage(canyonAtlas(w),-w.edge,-w.edge,w.span,w.span);
  for(const {x,z} of w.garages||[]){
    const r=full?58:14;
    ctx.fillStyle='#18649b';ctx.fillRect(x-r,z-r,r*2,r*2);
    ctx.fillStyle='white';ctx.font='bold '+r*1.54+'px sans-serif';ctx.textAlign='center';ctx.fillText('G',x,z+r*.56);
  }
  (w.cards||dustCards).forEach(([x,z],i)=>{
    if(Math.floor((s?.cards??frontierBook(w).dustCards??0)/2**i)%2)return;
    const r=full?(w.region?43:29):11;
    ctx.fillStyle='#ffca37';ctx.strokeStyle='#482011';ctx.lineWidth=full?7:3;
    ctx.beginPath();ctx.moveTo(x,z-r);ctx.lineTo(x+r,z);ctx.lineTo(x,z+r);ctx.lineTo(x-r,z);ctx.closePath();ctx.fill();ctx.stroke();
  });
  if(s?.trial){
    const route=(w.trial||dustTrial).slice(s.trial.gate);
    ctx.beginPath();ctx.moveTo(s.x,s.z);
    for(const [j,p] of route.entries()){
      const bend=(w.bends||dustBends)[j+s.trial.gate];
      if(bend&&(j>0||Math.hypot(s.x-p[0],s.z-p[1])>Math.hypot(bend[0]-p[0],bend[1]-p[1])))ctx.lineTo(...bend);
      ctx.lineTo(...p);
    }
    ctx.lineWidth=full?12:5;ctx.strokeStyle='#bbff19';ctx.stroke();
    ctx.fillStyle='#ccff18';ctx.beginPath();ctx.arc(...route[0],full?30:13,0,zn);ctx.fill();
  }
  if(race){
    const {path,gates}=race.mission.course,next=gates[Math.min(s.gate,gates.length-1)];
    ctx.beginPath();ctx.moveTo(s.x,s.z);ctx.lineTo(next.x,next.z);
    for(const p of path)if(p.s>next.s&&p.s<next.s+(full?1e5:500))ctx.lineTo(p.x,p.z);
    ctx.lineWidth=full?14:6;ctx.strokeStyle='#bbff19';ctx.stroke();
    ctx.fillStyle='#ccff18';ctx.beginPath();ctx.arc(next.x,next.z,full?30:13,0,zn);ctx.fill();
    const end=gates.at(-1);
    if(full){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(end.x,end.z,34,0,zn);ctx.fill()}
    for(const r of race.opponents){
      ctx.fillStyle='#ff5a3c';ctx.strokeStyle='#24150f';ctx.lineWidth=full?8:3;
      ctx.beginPath();ctx.arc(r.x,r.z,full?26:9,0,zn);ctx.fill();ctx.stroke();
    }
  }
  // Race starts outside the career.
  if(!w.region&&!race)for(const {course:{gates:[g]}} of desertRaces){
    const r=full?44:15;
    ctx.save();ctx.translate(g.x,g.z);if(!full)ctx.rotate(s.h);
    ctx.beginPath();ctx.arc(0,0,r,0,zn);ctx.fillStyle='#0e6f70';ctx.fill();ctx.lineWidth=full?8:3;ctx.strokeStyle='#eafffa';ctx.stroke();
    ctx.fillStyle='#fff';ctx.font='bold '+r*1.3+'px sans-serif';ctx.textAlign='center';ctx.fillText('R',0,r*.46);ctx.restore();
  }
  const dest=w.stops[selection];
  if(s&&dest){
    ctx.strokeStyle='#deff46';ctx.setLineDash(full?[22,18]:[12,7]);ctx.lineWidth=full?9:4;
    ctx.beginPath();ctx.moveTo(s.x,s.z);ctx.lineTo(dest.x,dest.z);ctx.stroke();ctx.setLineDash([]);
  }
  if(full){
    ctx.textAlign='center';ctx.font='italic 800 82px C, sans-serif';ctx.fillStyle='#fff3d6de';
    if(w.region){
      ctx.save();ctx.scale(w.span/3072,w.span/3072);
      ctx.fillText('▲ N',1360,-1330);
      ctx.restore();
      ctx.fillRect(130-w.edge,w.edge-120,500,12);
      ctx.fillText('500 m',380-w.edge,w.edge-151);
    }else{
    ctx.fillText('RIM HIGHWAY',-725,-1287);ctx.fillText('SALT BASIN',674,906);
    ctx.fillText('THE NARROWS',-825,-94);ctx.fillText('CINDER WASH',282,310);
    ctx.fillStyle='#ffedce';ctx.font='bold 57px sans-serif';
    ctx.fillText('▲ N',1360,-1330);
    ctx.fillRect(-1340,1330,500,9);ctx.fillText('500 m',-1090,1303);
    }
    w.stops.forEach((p,i)=>{
      const pos=markerPosition(w,p,i),x=0,z=0;
      ctx.save();ctx.translate(pos.x,pos.z);
      const k=w.region?1.39:1;ctx.scale(k,k);
      ctx.font='bold 57px sans-serif';
      ctx.fillStyle='#231c23';ctx.beginPath();ctx.arc(x,z,74,0,zn);ctx.fill();
      ctx.lineWidth=10;ctx.strokeStyle=i===selection?'#d2ff29':'#ffdec0';ctx.stroke();
      ctx.fillStyle=ctx.strokeStyle;ctx.font='italic 800 89px C, sans-serif';ctx.fillText(i+1,x,z+31);ctx.restore();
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
  const drive=me?.canyon?me:null,w=drive?.world||canyonWorld(frontierChoice);
  const region=w.region,book=frontierBook(w),name=region?.name||'Red Canyon';
  if(drive){Ei=true;tr(null);rr()}
  const stop=w.stops[canyonStart];
  const places=w.stops.map((p,i)=>ke('outpost'+i,
    '<b>'+(i+1)+'</b><span>'+p.name+'</span><small>'+Math.round(p.y)+' m</small>',
    'outpost','aria-pressed="'+(i===canyonStart)+'"')).join('');
  const rally=!!je[he.id].terrain;
  const kit=drive?'':rally?'<div class="sub">'+je[he.id].name+' runs its own rally suspension and tires.</div>':`<div class="kit">${ke('kit0','Road','', 'aria-pressed="'+!canyonKit+'"')}${ke('kit1',region?.tires||'Off-road','', 'aria-pressed="'+canyonKit+'"')}</div>
    <div class="sub">${canyonKit?(w.ice?'Studded tires. More grip on ice and snow.':'Raised suspension and all-terrain tires. More grip on loose ground.'):'Standard ride height and tires. Best for paved roads.'}</div>`;
  const lighting=w.solara?'<div class="kit">'+['Day','Night'].map((title,i)=>ke('bayLight'+i,title,'','aria-pressed="'+(solaraNight===!!i)+'"')).join('')+'</div>':'';
  const activity=drive&&!w.solara?(drive.state.trial?ke('endTrial','End time trial','secondary'):
    ke('dustRun',region?region.trial+' · Night sprint →':'Main Street time trial →','secondary')):'';
  const progress=(book.dustCards||0).toString(2).split('1').length-1;
  const actions=drive?ke('navigate','Set waypoint','action')+ke('travel','Travel here','secondary')+
    (drive.target!=null?ke('clearNav','Clear waypoint','secondary'):''):ke('explore','Enter '+name+' →','action');
  ci(name,`<div class="expedition${w.solara?' solara':''}"><div class="atlas"><canvas id="canyonChart" width="1024" height="1024"></canvas>
    <div class="legend"><i></i>Paved<i></i>Trail<span>${w.solara?'Gold · Expressway · 12 × 12 km':region?region.size/1000+' km × '+region.size/1000+' km · G Tires':'Contours · 12 m'}</span></div></div>
    <section><div class="caption">${w.solara?'Solara Bay':'The Frontier'} &nbsp; / &nbsp; ${drive?'Waypoints':'Start location'}</div>
    <div class="outposts">${places}</div><div class="heading">${stop.name}</div>
    <div class="sub">${stop.desc} · ${Math.round(stop.y)} m</div>${kit}${lighting}${actions}${region?'':ke('desert','Races · 8 events →','secondary')}${activity}
    ${w.solara?'<div class="sub">9 test drives in Garage → Solara</div>':`<div class="sub"><span style="color:#ffca37">◆</span> ${progress}/${w.cards?.length||8} postcards · ${book.dustBest?'Best '+book.dustBest.toFixed(2)+' s':drive?'Find gold diamonds':region?'Night sprint via the in-game map':'Time trial via the in-game map'}</div>`}</section></div>`,drive?'map':'canyon');
  const canvas=wt('canyonChart');
  canyonChart(canvas,w,drive?.state,canyonStart,true);
  canvas.onclick=e=>{
    const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*w.span-w.edge,z=(e.clientY-b.top)/b.height*w.span-w.edge;
    let best=Infinity;
    w.stops.forEach((p,i)=>{const pos=markerPosition(w,p,i),d=Math.hypot(pos.x-x,pos.z-z);if(d<best){best=d;canyonStart=i}});
    canyonMenu();
  };
}
function canyonAction(action){
  if(desertAction(action))return true;
  if(action==='worlds'&&!me){openWorlds();return true}
  if($t==='canyon'&&action==='close'&&!me){openWorlds();return true}
  if(!me&&/^world[0-5]$/.test(action)){
    const i=+action.at(-1);
    if(!i){kt=true;ht=false;jn=-1;cd=null;fd();return true}
    frontierChoice=i===5?solaraRegion:frontierRegions[i-2]||null;canyonStart=0;canyonKit=i!==5;canyonRelief=null;
    canyonMenu();return true;
  }
  if($t==='canyon'||($t==='map'&&me?.canyon)){
    if(/^outpost\d+$/.test(action)&&+action.slice(7)<canyonWorld(frontierChoice).stops.length){canyonStart=+action.slice(7);canyonMenu();return true}
    if((action==='bayLight0'||action==='bayLight1')&&frontierChoice===solaraRegion){
      solaraNight=action==='bayLight1';
      if(me?.world?.solara)me.night=solaraNight;
      canyonMenu();return true;
    }
    if(action==='kit1'||action==='kit0'){canyonKit=action==='kit1';canyonMenu();return true}
    if(action==='explore'&&!me){
      canyonLaunch={kt,ht,jn};
      kt=true;ht=false;jn=-1;fd();return true;
    }
    if(me?.canyon&&!me.world.solara&&action==='dustRun'){
      me.warp(me.world.start||me.world.stops[0]);me.target=null;canyonStart=0;
      me.state.trial={gate:0,start:me.state.clock};
      me.mapTime=0;fg(0);ol();return true;
    }
    if(me?.canyon&&action==='endTrial'){me.state.trial=null;ol();return true}
    if(me?.canyon&&['travel','navigate','clearNav'].includes(action)){
      if(action==='navigate')me.state.trial=null;
      me.target=action==='navigate'?canyonStart:null;
      if(action==='travel'){me.warp(me.world.stops[canyonStart]);me.mapTime=0;fg(0)}
      ol();return true;
    }
  }
  if(!me?.canyon)return false;
  if(me.mission){
    if(action==='map'||action==='events'){missionMap(me);return true}
    if(action==='reset'){me.reset();me.mapTime=0;fg(0);if(Ei)ol();Kn('Back at the last gate');return true}
    return action==='street';
  }
  if(action==='street'&&(me.world.service||dustService)(me.state)){
    me.switchKit();canyonKit=me.kit;Kn(canyonKit?(me.world.region?.tires||'Off-road')+' setup fitted':'Road setup fitted');return true;
  }
  if(['map','events','street'].includes(action)){canyonMenu();return true}
  if(action==='reset'){me.reset();me.mapTime=0;fg(0);if(Ei)ol();Kn('Back on the trail');return true}
  return false;
}
function canyonHUD(drive,speed){
  if(drive.mission)return missionHUD(drive,speed);
  const s=drive.state,w=drive.world,goal=w.stops[drive.target],book=frontierBook(w),cards=w.cards||dustCards,trial=w.trial||dustTrial;
  const place=w.solara?w.stops[w.district(s.x,s.z)].name:w.region?.name||(dustTown(s.x,s.z)?'Dust Junction':'Red Canyon');
  St('gear',s.reverse?'R':Math.min(6,1+Math.floor(5.65*speed)));
  St('speed',String(Math.round(s.v*3.6)));
  St('rank',(w.region?.ground||canyonSurfaces)[s.terrain]);St('lap',drive.car.terrain?'Rally setup':drive.kit?(w.region?.tires||'Off-road'):'Road tires');
  St('clock',Math.round(s.y)+' m');St('region',Math.round(s.grade*100)+'% grade');
  St('condition',Dn(s.distance)+' · '+place);
  St('cue','');
  let hint=s.clock<5?(w.solara?'Solara Bay · Map for district travel':w.region?place+' · Map for night sprint':dustTown(s.x,s.z)?'Dust Junction · Main Street':'Explore Red Canyon'):'';
  if(w.solara&&s.clock>=5)hint=w.locate(s.x,s.z,s.y)?.road.name||'';
  if(s.pickup!=null){
    book.dustCards=s.cards;Hi();
    Kn('Postcard · '+cards[s.pickup][2]+' · '+(s.cards.toString(2).split('1').length-1)+'/'+cards.length);s.pickup=null;
  }
  if(s.finish!=null){
    const best=!book.dustBest||book.dustBest>s.finish;
    if(best){book.dustBest=s.finish;Hi()}
    Kn((best?'Personal best · ':'Finished · ')+s.finish.toFixed(2)+' s');s.finish=null;
  }
  if(s.trial){
    const [x,z]=trial[s.trial.gate];
    const a=Math.atan2(x-s.x,s.z-z)-s.h;
    const arrow=['↑','↗','→','↘','↓','↙','←','↖'][Tt(Math.round(a*4/tt),8)];
    hint=arrow+' '+Math.round(Math.hypot(x-s.x,z-s.z))+' m · '+(s.trial.gate+1)+'/'+trial.length+' · '+(s.clock-s.trial.start).toFixed(1)+' s';
  }
  if(goal){
    const d=Math.hypot(goal.x-s.x,goal.z-s.z);
    if(d<18){drive.target=null;Kn('Arrived · '+goal.name)}
    else{
      const angle=Math.atan2(goal.x-s.x,s.z-goal.z)-s.h;
      const arrow=['↑','↗','→','↘','↓','↙','←','↖'][Tt(Math.round(angle*4/tt),8)];
      hint=arrow+'  '+goal.name+' · '+Dn(d);
    }
  }
  if(!w.region){
    const near=desertNear(s),button=Gn.querySelector('[data-do=desert]'),text=near<0?'Races':'Start race';
    if(button.textContent!==text)button.textContent=text;
    if(near>=0&&!s.trial&&!goal){const race=desertRaces[near];hint=race.name+' · '+race.kind+' · '+Dn(race.length)}
  }
  const service=!drive.car.terrain&&(w.service||dustService)(s);
  wt('pitService').hidden=!service;
  if(service&&!s.trial)hint='Garage · E or Tires to switch setup';
  St('message',s.overturned?'Overturned · Recovering…':s.edgeTime>s.clock?'Returned to road':hint);
  if(!drive.mapTime||Math.abs(s.clock-drive.mapTime)>.055){
    drive.mapTime=s.clock;canyonChart(wt('map'),drive.world,s,drive.target,false);
  }
}
