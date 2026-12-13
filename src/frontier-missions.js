// Career missions on the open-world terrain. A mission wraps canyonDrive with a
// course, gates, rivals and a result. The world itself is the free-roam one.
const creditCap=.15;
// Highest safe speed at every sample of a course for a given car, including the
// run from a standstill. Target times and rivals both use it.
function coursePace(course,car,world,skill=1,kit=true){
  const {path}=course,n=path.length,top=car.speed/3.6;
  const limit=new Float32Array(n),feel=path.map(p=>surfaceFeel(car,world.surface(p.x,p.z),kit,world.ice));
  const climb=path.map((p,i)=>{
    const q=path[Math.min(n-1,i+1)],o=path[Math.max(0,i-1)];
    return (world.sample(q.x,q.z)-world.sample(o.x,o.z))/Math.max(1,q.s-o.s);
  });
  for(let i=0;i<n;i++){
    let v=top*feel[i].top;
    const bend=Math.abs(path[i].bend);
    // The grip limit rises with speed, as it does for the player.
    for(let k=0,w=v;k<4&&bend>.0005;k++){
      w=Math.min(v,Math.sqrt(.5*car.grip*feel[i].grip*tyreDownforce(car,w)*(1.24+.038*Math.min(32,w))/bend));
      if(k===3)v=w;
    }
    // Crests launch the car. Lift slightly before a sharp drop.
    const drop=climb[i]-climb[Math.min(n-1,i+2)];
    limit[i]=v*(1-pe(drop-(world.region?.04:.12),0,.3)*.7)*skill;
  }
  // Hill roads and dunes throw fast cars into the air, where they cannot steer. Hold the
  // speed down over a crest, more so when a bend follows the landing.
  if(world.region||course.free)for(let i=4;i<n-5;i++){
    const y=world.sample(path[i].x,path[i].z);
    let crest=0,turn=0;
    for(const k of [2,4]){
      const a=path[i-k],b=path[i+k],back=path[i].s-a.s,on=b.s-path[i].s;
      crest=Math.max(crest,((y-world.sample(a.x,a.z))/back-(world.sample(b.x,b.z)-y)/on)*2/(back+on));
    }
    if(crest<.0006)continue;
    // A fast car flies further, so it needs a longer straight to land on.
    for(let j=i;j<n&&path[j].s<path[i].s+Math.max(90,limit[i]*2.6);j++)turn=Math.max(turn,Math.abs(path[j].bend));
    limit[i]=Math.min(limit[i],Math.max(14,Math.sqrt(9.81*(turn>.0012?.5:1.7)/crest))*skill);
  }
  // Short bumps at junctions are steeper than the samples show. Follow the
  // flight from each one and slow down until the car stays near the road.
  if(world.region&&!course.free)for(let i=1;i<n-1;i++){
    const p=path[i],a=Math.sin(p.h)*1.4,b=-Math.cos(p.h)*1.4;
    const y=world.sample(p.x,p.z),grade=Math.max(...[-2.5,0,2.5].map(side=>{
      const x=p.x-b*side/1.4,z=p.z+a*side/1.4;return (world.sample(x+a,z+b)-world.sample(x-a,z-b))/2.8;
    }));
    for(let pass=0;pass<9&&limit[i]>20;pass++){
      const v=limit[i];let j=i,high=0;
      for(const t of [.35,.7,1.05]){
        while(j<n-1&&path[j].s<p.s+v*t)j++;
        if(path[j].s<p.s+v*t)break;
        high=Math.max(high,y+v*grade*t-4.905*t*t-world.sample(path[j].x,path[j].z));
      }
      if(high<1.1)break;
      limit[i]=v*.93;
    }
  }
  for(let i=n-2;i>=0;i--)
    limit[i]=Math.min(limit[i],Math.sqrt(limit[i+1]**2+2*8*car.brakes*feel[i].grip*(path[i+1].s-path[i].s)));
  let v=1.5,time=0;
  const tyres={};
  for(let i=0;i<n-1;i++){
    v=Math.min(v,limit[i]);limit[i]=v;
    const d=path[i+1].s-path[i].s,load=v/top,f=feel[i];
    tyreForces(tyres,car,v,1,0,0,f.grip);
    const push=car.acc*f.drive*car.traction*tyres.pull*(1+car.turbo*pe((v-16)/19))*(1-.85*load**2.4)-f.resist-.48*load*load-9.81*climb[i]*(climb[i]>0?f.climb:1);
    const next=Math.sqrt(Math.max(4,v*v+2*push*d));
    time+=d/Math.max(1.2,(v+Math.min(next,limit[i+1]))/2);v=next;
  }
  limit[n-1]=Math.min(v,limit[n-1]);
  return {limit,time};
}
// Who turns up: sports cars on asphalt, rally cars on gravel, 4x4s on open ground.
const roadField=[12,2,18,41,40],rallyField=[45,48,46,47,49],truckField=[51,53,50,52,48];
const gtField=[14,15,16,21,12],muscleField=[3,16,19,21,15],forestField=[48,53,49,46,51];
// Chapters 9 to 12 bring supercars, then hypercars, and the newest off-road cars.
const roadFields=[roadField,roadField,gtField,muscleField,[22,20,17,14,3],[4,24,34,23,20],[26,27,4,24,25],[5,29,30,31,28]];
const snowField=[64,48,49,46,47],iceField=[64,51,54,53,48],jungleField=[66,64,48,49,46],islandField=[66,64,54,51,65];
const courseField=event=>event.bay?(event.road?[28,29,30,32,33]:[66,64,48,49,54]):event.road?roadFields[event.chapter-4]||roadField:
  event.chapter>7?event.course.free?event.chapter>9?islandField:iceField:event.chapter>9?jungleField:snowField:
  event.course.free&&event.chapter>4?event.region?forestField:truckField:rallyField;
const courseSlack={rush:1.45,penalty:1.44,relay:1.84,close:1.64,radar:1.34,redline:1.38,chain:1.9,valet:1.52,trial:1.32,delivery:1.5,drift:1.9,stunt:2};
function canyonMission(event,car){
  const {course}=event,{path,gates,length}=course,world=canyonWorld(event.region||null),{region=null}=event;
  const drive=canyonDrive(car,0,!event.road,region,event.bay?event:event.traffic?course.roads.filter(id=>id&&(!region||id<region.routes.length)):[]);
  const {state,traffic}=drive,base=drive.step,warp=drive.warp;
  if(!event.traffic)traffic.cars.length=0;
  const start=gates[0];
  Object.assign(state,{mission:true,gate:1,lap:1,place:event.rivals+1,reset:0,soft:!!event.roof,cards:255,done:false,points:0,air:false,clock:-3.2,course:path});
  for(const c of traffic.cars)if(Math.hypot(c.x-start.x,c.z-start.z)<70)c.s=Tt(c.s+90,c.length);
  warp(start);
  const own=coursePace(course,car,world,1,!event.road);
  // Rivals mostly match the player's car, so a better car still helps. At 1 they
  // drive their line perfectly. A fast human with nitro gets to about 1.02.
  const {level}=event;
  const skill=event.bay?[0,.795,.93,.98][level]+.00034*event.slot+(event.finale?.023:0)-(event.road?0:.05)-(event.format==='draft'?.04:0):Math.min([0,.985,.975,1.01][level],[0,.83,.935,.98][level]+event.slot*.002+Math.max(0,event.chapter-5)*.006+(event.finale?.015:0))-(course.free?event.chapter>4?event.finale?.1:.07:.045:0);
  // A leader who only has to hold a head start needs less pace for the same fight.
  const chasing=event.format==='chase'&&level>1?1-event.headStart/length:1;
  const spread=[0,.022,.015,.01][level],give=[0,.05,.04,.025][level];
  // Laps, open ground and duels leave a fast driver more room than a sprint does.
  const room=level>1&&{circuit:.015,knockout:.015,terrain:.015,duel:.02}[event.format]*level||0;
  const ids=courseField(event),rivals=Array.from({length:event.rivals},(_,i)=>{
    const id=event.finale||event.format==='chase'||event.format==='draft'?event.driver:ids[(event.id+i*2)%5],model=Go(id);
    const mixed={...model};
    for(const key of ['speed','acc','grip','traction','brakes'])mixed[key]=nt(model[key],car[key],.72);
    if(!car.terrain&&model.terrain)mixed.terrain=null;
    const pace=coursePace(course,mixed,world,1,!event.road).limit;
    return {id,color:(event.id*5+i*4+2)%12,model,pace,skill:(skill+room-event.ease)*chasing-spread*i,
      s:event.format==='draft'?21:event.format==='chase'?event.headStart:(event.rivals-i)*9,lane:event.rivals===1?(event.finale?2.1:0):i%2?-1.9:1.9,v:0,finish:0,pitch:0,roll:0,vy:0,air:false};
  });
  const place=(r,dt=0)=>{
    const point=coursePoint(path,Math.min(length,r.s),r.lane);
    r.x=point.x;r.z=point.z;r.h=point.h;r.index=point.index;
    if(r.shunt)impactOffset(r,dt);
    const a=Math.sin(r.h),b=-Math.cos(r.h),at=world.sample;
    const axle=r.model.z[2],ground=at(r.x,r.z);
    const front=at(r.x+a*axle,r.z+b*axle),rear=at(r.x-a*axle,r.z-b*axle);
    const slope=Math.atan((front-rear)/(2*axle));
    r.rideY=ground+pe((front+rear)*.5-ground,-.15,.15);
    const roll=Math.atan((at(r.x-b,r.z+a)-at(r.x+b,r.z-a))/2);
    if(!dt){r.y=ground;r.pitch=slope;r.roll=roll;return}
    // Crests throw rivals into the air the way they throw the player.
    r.vy-=9.81*dt;r.y+=r.vy*dt;
    if(r.y<=ground+.001){r.y=ground;r.vy=r.v*Math.sin(slope);r.air=false}
    else r.air=r.y-ground>.08;
    r.pitch=r.air?nt(r.pitch,Math.atan(r.vy/Math.max(6,r.v)),dt*14):slope;
    r.roll=r.air?nt(r.roll,0,dt*13):roll;
  };
  rivals.forEach(r=>place(r));
  const time=event.timeScale*(courseSlack[event.format]||1)*(region&&event.format==='drift'?1.2:1);
  const rules=event.bay?bayRules(event,state,rivals,world):null;
  const extra=event.bay?((event.stops||0)*6+(event.format==='relay'?9:0)+(event.roof?9:0)+event.flow*1.5):0;
  let limit=isTimed(event)?own.time*time+extra:0;
  const splits=limit?gates.slice(1).map(g=>limit*g.s/length):[];
  // Allocate the rush clock by predicted driving time, including braking
  // before tight turns. The player keeps unused seconds from earlier gates.
  if(event.bay&&event.format==='rush'){
    let at=0,elapsed=0;
    for(const [i,g] of gates.slice(1).entries()){
      while(at<g.index){
        elapsed+=(path[at+1].s-path[at].s)/Math.max(1.2,(own.limit[at+1]+own.limit[at])*.5);at++;
      }
      splits[i]=Math.min(limit,elapsed*time+7);
    }
    splits[splits.length-1]=limit;
    limit=splits[0];
  }
  let done=false,reason='',notice='',until=0,slide=0,jump=0,still=0;
  const vehicles=traffic.cars.concat(rivals);
  const cap=Math.round(event.baseReward*creditCap),credit=creditRate(event.chapter),passed=new Map();
  function award(label,points,money){
    const pay=Math.min(Math.round(money*credit),cap-state.skills.total);
    if(pay>0)state.skills.total+=pay;
    state.skills.label=label+(points?' '+points:'')+(pay>0?' +'+pay+' CR':'');state.skills.timer=1.65;
  }
  drive.reset=()=>{
    const gate=gates[state.gate-1],{clock,count,nitro}=state;
    warp(gate);state.reset++;slide=jump=0;rules?.reset();
    Object.assign(state,{clock,count,nitro});
  };
  function score(dt){
    state.skills.timer=Math.max(0,state.skills.timer-dt);
    const sliding=state.drift>.2&&state.v>8&&!state.air;
    if(sliding){slide+=2*dt*state.v*state.drift;still=0;state.meters+=dt*state.v}
    else if(slide&&(still+=dt)>.35){
      const points=Math.round(slide);slide=0;state.meters=0;
      if(points>=8){rules?.slide(points);state.points+=event.format==='drift'?points:0;award('DRIFT',points,points*.9)}
    }
    // A hard landing still counts. Being knocked into a roll in flight does not.
    if(state.air&&!state.tumbling)jump+=dt*state.v;
    else if(state.tumbling&&state.flight>0)jump=0;
    else if(jump){
      const far=Math.round(jump);jump=0;
      if(far>=6){rules?.land(far);if(!rules&&event.format==='stunt')state.points+=far;award('JUMP '+far+' M',0,far*1.5)}
    }
    for(const c of vehicles){
      if(c.out)continue;
      const dx=c.x-state.x,dz=c.z-state.z;
      if(dx*dx+dz*dz>200){passed.delete(c);continue}
      const along=dx*Math.sin(state.h)-dz*Math.cos(state.h),side=Math.abs(dx*Math.cos(state.h)+dz*Math.sin(state.h));
      const before=passed.get(c);
      if(before>0&&along<=0&&side<3.3&&side>1.7&&state.v-c.v*Math.cos(state.h-c.h)>7&&state.smack<.1&&(!rules||Math.abs(state.y-c.y)<2)){rules?.near(c);award('NEAR MISS',0,120)}
      passed.set(c,along);
    }
  }
  drive.step=(dt,input)=>{
    if(done)return;
    if(state.clock<0){
      state.clock+=dt;state.skills.timer=0;traffic.tick(dt,state);
      if(state.clock<0)return;
    }
    const edge=state.edgeTime;
    base(dt,input);
    if(state.edgeTime>edge)drive.reset();
    const gate=gates[state.gate],away=Math.hypot(state.x-gate.x,state.z-gate.z);
    const from=gates[state.gate-1].s,progress=pe(gate.s-away,from,gate.s);
    for(const r of rivals){
      if(r.out)continue;
      if(r.s<length){
        // A little give keeps the field in sight without deciding the race.
        const help=1+pe((progress-r.s)/900,-give,.06);
        const want=r.pace[r.index||0]*r.skill*help;
        if(!r.air)r.v+=pe(want-r.v,-14*dt,9*dt);
        r.s+=r.v*dt;
        if(r.s>=length)r.finish=state.clock;
      }else r.v=0;
      place(r,dt);
      if(r.s<length&&Math.abs(r.y-state.y)<1.8)drive.strike(r,true);
    }
    score(dt);
    if(rules)reason=rules.tick(dt)||'';
    state.place=1+rivals.filter(r=>!r.out&&(r.finish||r.s>progress)).length;
    if(away<(course.free?25:region&&event.road?16:12)&&(!rules||rules.gate())){
      state.gate++;
      if(state.gate===gates.length)done=true;
      else{
        state.lap=1+Math.floor((state.gate-1)*course.laps/(gates.length-1));
        if(rules&&event.format==='rush'){
          const next=splits[state.gate-1];notice='Gate +'+(next-limit).toFixed(1)+' s';limit=next;until=state.clock+1;
        }else if(!rules&&limit){notice=splits[state.gate-2]>state.clock?'Ahead of target':'Behind target';until=state.clock+1.5}
      }
    }
    if(done){
      if(slide>=8)rules?.slide(Math.round(slide));
      if(slide>=8&&event.format==='drift')state.points+=Math.round(slide);
      if(!rules&&jump>=6&&event.format==='stunt')state.points+=Math.round(jump);
    }
    if(done&&rules&&!reason)reason=rules.failure();
    if(limit&&state.clock+(event.format==='penalty'?(state.count+state.reset)*5:0)>limit)reason='Out of time';
    else if(event.format==='delivery'&&(state.count||state.reset))reason='Delivery damaged';
    else if(done&&event.goalPoints&&state.points<event.goalPoints)reason=event.format==='drift'?'Drift target missed':'Jump target missed';
    else if(!reason&&done&&event.rivals&&state.place>1)reason=event.finale?event.boss+' won':'Finished P'+state.place;
    done=done||!!reason;state.done=done;
  };
  return Object.assign(drive,{mission:event,opponents:rivals,night:!!event.night,splits,pace:own,event:null,
    result:()=>({done,reason,won:done&&!reason}),
    status:s=>({left:limit-Math.max(0,s.clock)-(event.format==='penalty'?(s.count+s.reset)*5:0),
      objective:rules?.hud(),notice:s.clock<until?notice:'',field:1+rivals.filter(r=>!r.out).length})});
}
function missionHUD(drive,speed){
  const s=drive.state,event=drive.mission,{gates,laps}=event.course,timed=isTimed(event);
  const {left,notice,field,objective}=drive.status(s),gate=gates[Math.min(s.gate,gates.length-1)];
  St('gear',s.reverse?'R':Math.min(6,1+Math.floor(5.65*speed)));
  St('speed',String(Math.round(s.v*3.6)));
  St('rank',timed?s.gate-1+' / '+(gates.length-1):s.place+' / '+field);
  St('lap',objective||(event.goalPoints?(event.format==='drift'?'Drift ':'Air ')+s.points+' / '+event.goalPoints+(event.format==='stunt'?' m':''):
    timed?yh[event.format]:laps>1?'Lap '+Math.min(laps,s.lap)+' / '+laps:'Gate '+Math.min(s.gate,gates.length-1)+' / '+(gates.length-1)));
  St('clock',Xi(Math.max(0,timed?left:s.clock)));
  wt('clock').style.color=timed&&left<8?'#ff754c':'';
  const rival=event.rivals===1&&drive.opponents[0];
  const gap=rival?Math.round(rival.s-Math.max(gates[s.gate-1]?.s||0,gate.s-Math.hypot(gate.x-s.x,gate.z-s.z))):0;
  St('region',rival?(gap>0?event.boss+' ahead ':event.boss+' behind ')+Math.abs(gap)+' m':event.name);
  St('condition',s.count||s.reset?'Impacts '+s.count+' · Resets '+s.reset:'Clean run');
  const cue=s.clock<0?Math.ceil(-s.clock):s.clock<.8?'GO':'';
  if(cue!==hl){if(cue)Us(cue==='GO'?960:540,.2);hl=cue;St('cue',String(cue))}
  if(s.gate!==drive.heard){if(drive.heard)Us(980,.09);drive.heard=s.gate}
  const d=Math.hypot(gate.x-s.x,gate.z-s.z),a=Math.atan2(gate.x-s.x,s.z-gate.z)-s.h;
  const arrow=['↑','↗','→','↘','↓','↙','←','↖'][Tt(Math.round(a*4/tt),8)];
  const stop=event.bay&&bayStop(event,s.gate);
  const action=stop?(event.format==='relay'&&objective!=='Stop at amber'?objective:'STOP')+' · ':notice?notice+' · ':'';
  St('message',s.clock<0?(objective||missionGoal(event)):action+arrow+' '+Math.round(d)+' m'+(s.gate===gates.length-1?' · Finish':''));
  if(!drive.mapTime||Math.abs(s.clock-drive.mapTime)>.055){
    drive.mapTime=s.clock;canyonChart(wt('map'),drive.world,s,null,false,drive);
  }
}
function missionGoal(event){
  if(event.bay)return yh[event.format];
  return {drift:'Bank '+event.goalPoints+' drift points',stunt:'Fly '+event.goalPoints+' m in total',delivery:'No impacts or resets',
    trial:'Beat the clock',terrain:'Finish first. Pick your own line between the gates',chase:'Catch '+event.boss,duel:'Beat '+event.boss}[event.format]||'Finish first';
}
function missionMap(drive){
  Ei=true;tr(null);rr();
  ci(drive.mission.name,'<canvas id="fullmap" width="848" height="848"></canvas><p>'+(drive.mission.bay?bayBrief(drive.mission):missionGoal(drive.mission)+'.')+' The line shows the way to the finish.</p>'+ke('resume','Resume','action'),'map');
  canyonChart(wt('fullmap'),drive.world,drive.state,null,true,drive);
}
// Two arches at a time: the next gate and the one after it.
function missionArches(gate,drive){
  const second=gate.clone(),{sample}=drive.world,{gates}=drive.mission.course;
  gate.parent.add(second);
  second.traverse(o=>{if(o.isMesh)o.material=o.material.clone(),o.material.color?.multiplyScalar(.55)});
  return ()=>[gate,second].forEach((arch,i)=>{
    const g=gates[drive.state.gate+i];
    arch.visible=!!g;
    if(g&&drive.mission.bay){
      const stop=bayStop(drive.mission,drive.state.gate+i);
      const color=stop?0xff9226:g===gates.at(-1)?0xffffff:0xc6ff27;
      if(color!==arch.userData.tint){
        arch.userData.tint=color;
        for(const part of arch.children)if(part.position.y>4||part.geometry.parameters?.height>4)
          part.material.color.set(color).multiplyScalar(i?.55:1.6);
      }
    }
    if(g){arch.position.set(g.x,sample(g.x,g.z)-.2,g.z);arch.rotation.y=-g.h}
  });
}
