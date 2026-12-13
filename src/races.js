// Menu, start lines and results for the races in src/race-list.js. They run on
// canyonMission and keep their own bests and difficulty, apart from the career.
const raceShare=[0,1,.4,.2,0];
function raceBook(){
  const book=he.desert??={};
  if(!difficulties[book.level])book.level=1;
  const best=book.best??={};
  // Red Canyon's first eight bests were saved by number.
  for(const key of Object.keys(best))if(/^\d+$/.test(key)){
    best[mapRaces(raceMaps[0])[key].name]=best[key];delete best[key];
  }
  return book;
}
const raceNear=(map,s)=>mapRaces(map).findIndex(({course:{gates:[g]}})=>(g.x-s.x)**2+(g.z-s.z)**2<22**2);
const raceBest=(event,best)=>event.goalPoints?qi(best)+' points':Xi(best);
function raceMenu(map){
  const book=raceBook(),open=racesOpen(map),races=mapRaces(map);
  if(me){Ei=true;tr(null);rr()}
  races.forEach(event=>configureMission(event,book.level));
  const tint=Nr[map.chapter][6],won=races.filter(event=>book.best[event.name]).length;
  const tiers=difficulties.map((name,i)=>name&&ke('tier'+i,name+' <span>'+rewardPercent[i]+'%</span>','tier','aria-pressed="'+(book.level===i)+'"')).join('');
  const card=(event,i)=>{
    const best=book.best[event.name];
    const detail=event.rivals?event.rivals===1?'1 rival':event.rivals+' rivals':event.goalPoints?event.goalPoints+' points':'Against the clock';
    return (event.group?'<div class="caption raceGroup">'+event.group+'</div>':'')+
      ke('rally'+i,'<div class="info"><div class="small">'+event.kind+(event.laps>1?' · '+event.laps+' laps':'')+'</div><div class="heading">'+event.name+'</div><div class="sub">'+
      Dn(event.length)+' · '+detail+(best?' · Best '+raceBest(event,best):'')+'</div></div><b class="'+(open?'good':'')+'">'+(open?qi(event.reward)+' CR':'Locked')+'</b>','card',open?'':'disabled');
  };
  ci(map.name+' races','<p>'+(open?won+' of '+races.length+' won. Second place pays 40% and third 20% against three rivals.':'Locked. '+racesNeed(map)+', to open these '+races.length+' races.')+'</p>'+
    (open?'<div class="tiers" style="--tint:'+tint+'">'+tiers+'</div>':'')+'<div class="rally">'+races.map(card).join('')+'</div>','events races');
}
function raceRun(race){
  if(!me)canyonLaunch={kt,ht,jn};
  Object.assign(canyonLaunch,{race,at:null});
  configureMission(race,raceBook().level);
  kt=true;ht=false;jn=-1;fd();
}
// Free roam continues from the place where the race ended.
function raceLeave(){
  const {x,z,h}=me.state;
  canyonLaunch.race=null;canyonLaunch.at={x,z,h};fd();
}
function expedition(car){
  const {race,at}=canyonLaunch;
  if(race)return canyonMission(race,car);
  const drive=canyonDrive(car,canyonStart,canyonKit,frontierChoice);
  if(drive.world.solara)drive.night=solaraNight;
  if(at)drive.warp(at);
  return drive;
}
function raceAction(action){
  if(me&&(!me.canyon||me.mission&&!me.mission.sideRace))return false;
  const map=me?raceMap(me.world):raceMaps.find(item=>item.region===frontierChoice);
  if($t==='events races'){
    if(/^rally\d+$/.test(action)){
      const race=mapRaces(map)[+action.slice(5)];
      if(race&&racesOpen(map))raceRun(race);
      return true;
    }
    if(/^tier[1-3]$/.test(action)){
      const scroll=ll.querySelector('.dialog').scrollTop;
      raceBook().level=+action.at(-1);Hi();raceMenu(map);
      ll.querySelector('.dialog').scrollTop=scroll;return true;
    }
    if(action==='close'){if(me)ol();else canyonMenu();return true}
  }
  if(me?.mission){
    if(action==='roam'||action==='close'&&$t==='results'){raceLeave();return true}
    return false;
  }
  if(action==='races'||action==='street'&&me&&!$t){
    const near=me&&!$t?raceNear(map,me.state):-1;
    if(action==='street'&&near<0)return false;
    if(near<0||!racesOpen(map))raceMenu(map);else raceRun(mapRaces(map)[near]);
    return true;
  }
  return false;
}
function racePause(){
  const event=me.mission;
  ci(event.name,'<p>'+el(event,me.car)+'</p>'+ke('resume','Resume','action')+ke('map','Map','secondary')+ke('reset','Reset car','secondary')+
    ke('retry','Restart race','secondary')+ke('roam','Leave race & free roam','secondary')+ke('options','Settings','secondary')+ke('exit','Back to menu','secondary'),'pause');
}
function raceResult(){
  const s=me.state,event=me.mission,{won,reason}=me.result(),{best}=raceBook(),objective=me.status(s).objective,last=event.course.gates.length-1;
  // Second and third only count against a full field.
  const share=won?1:event.rivals===3&&!event.knock&&s.place>1&&s.gate>last?raceShare[s.place]||0:0;
  const prize=Math.round(event.reward*share),score=event.goalPoints?s.points:s.clock,old=best[event.name];
  const record=won&&(!old||(event.goalPoints?score>old:score<old));
  if(record)best[event.name]=score;
  he.total+=s.distance;he.money+=prize;Hi();
  ci(won?record&&old?'New best':'Victory':reason,'<p>'+event.name+' · '+me.car.name+' · '+difficulties[event.level]+'</p>'+
    (objective?At(yh[event.format],objective):event.goalPoints?At('Drift points',s.points+' / '+event.goalPoints):
      event.rivals?At('Position','P'+s.place+' / '+(event.rivals+1)):At('Gates',Math.min(s.gate-1,last)+' / '+last))+
    At('Time',Xi(s.clock))+(best[event.name]?At('Best',raceBest(event,best[event.name])):'')+
    (s.skills.total?At('Slides and near misses',ls(s.skills.total)):'')+
    At('Credits earned',ls(prize))+At('Balance',ls(he.money))+
    ke('roam',Ko('Keep exploring'),'action')+ke('retry','Race again','secondary')+ke('exit','Back to menu','secondary'),'results');
  Us(won?870:290,.28);
}
// A named arch stands over every start line during free roam. All arches share
// four draw calls and one sheet of lettering. Locked races are grey.
function raceArches(scene,w){
  const map=raceMap(w),races=mapRaces(map),open=racesOpen(map),n=races.length,rows=Math.ceil(n/2),spot=new vs();
  const light=open?un(0x2cd6c8,1.5):new Kt({color:0x77828c}),dark=new Kt({color:0x151628});
  const posts=new on(new Ct(.34,5.6,.34),light,n*2),bands=new on(new Ct(.4,.42,.4),dark,n*8),beams=new on(new Ct(1,.2,.24),dark,n);
  const sheet=document.createElement('canvas');sheet.width=1536;sheet.height=rows*96;
  const ctx=sheet.getContext('2d'),points=[],uv=[],order=[],tint=open?'#2cd6c8':'#8d98a2';
  ctx.scale(.75,.75);ctx.textAlign='center';ctx.textBaseline='middle';
  races.forEach((event,i)=>{
    const [g]=event.course.gates,y=w.sample(g.x,g.z)-.2,a=Math.cos(g.h),b=Math.sin(g.h);
    const side=w.solara?pe((w.locate(g.x,g.z)?.road.width||5.4)+1.3,6.7,14):6.7;
    const put=(mesh,k,u,up,wide=1)=>{
      spot.position.set(g.x+a*u,y+up,g.z+b*u);spot.rotation.y=-g.h;spot.scale.set(wide,1,1);
      spot.updateMatrix();mesh.setMatrixAt(k,spot.matrix);
    };
    for(const j of [0,1]){
      put(posts,i*2+j,(j*2-1)*side,2.8);
      for(let k=0;k<4;k++)put(bands,i*8+j*4+k,(j*2-1)*side,.6+k*.9);
    }
    put(beams,i,0,5.5,side*2);
    const left=i%2*1024,top=(i>>1)*128;
    ctx.fillStyle='#10222c';ctx.fillRect(left,top,1024,128);
    ctx.fillStyle=tint;ctx.fillRect(left,top,1024,9);ctx.fillRect(left,top+119,1024,9);
    for(const x of [0,960])for(let k=0;k<8;k++){
      ctx.fillStyle=(k+(k>>2))%2?'#fff':'#10222c';ctx.fillRect(left+x+(k%4)*16,top+32+(k>>2)*32,16,32);
    }
    ctx.fillStyle='#fff';ctx.font='italic 800 84px C, sans-serif';ctx.fillText(event.name.toUpperCase(),left+512,top+68,860);
    for(const face of [1,-1]){
      const base=points.length/3;
      for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
        const across=face*(u*2-1)*6.7;
        points.push(g.x+a*across-b*face*.17,y+4.65+v*1.7,g.z+b*across+a*face*.17);
        uv.push((i%2+u)/2,1-((i>>1)+1-v)/rows);
      }
      order.push(base,base+1,base+2,base,base+2,base+3);
    }
  });
  const board=new bt();
  board.setAttribute('position',new Ke(points,3));board.setAttribute('uv',new Ke(uv,2));board.setIndex(order);board.computeVertexNormals();
  const texture=new _s(sheet);texture.colorSpace=en;texture.anisotropy=4;
  for(const mesh of [posts,bands,beams,new Lt(board,new Kt({map:texture}))]){mesh.frustumCulled=false;scene.add(mesh)}
}
// Race starts on the map. Grey while the map's races are locked.
function raceMarkers(ctx,w,s,full,r){
  const map=raceMap(w),open=racesOpen(map);
  for(const {course:{gates:[g]}} of mapRaces(map)){
    if(!full&&s&&(g.x-s.x)**2+(g.z-s.z)**2>1200**2)continue;
    ctx.save();ctx.translate(g.x,g.z);if(!full&&s)ctx.rotate(s.h);
    ctx.beginPath();ctx.arc(0,0,r,0,zn);ctx.fillStyle=open?'#0e6f70':'#4c545c';ctx.fill();
    ctx.lineWidth=r*.19;ctx.strokeStyle=open?'#eafffa':'#aab3ba';ctx.stroke();
    ctx.fillStyle=open?'#fff':'#c4cbd0';ctx.font='bold '+r*1.3+'px sans-serif';ctx.textAlign='center';ctx.fillText('R',0,r*.46);ctx.restore();
  }
}
